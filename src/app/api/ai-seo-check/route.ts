import { NextRequest, NextResponse } from 'next/server';

function isBlockedHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (
    h === 'localhost' ||
    h === '0.0.0.0' ||
    h.endsWith('.local') ||
    h.endsWith('.internal') ||
    h === '[::1]'
  ) {
    return true;
  }
  const ipv4 = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (ipv4) {
    const [, a, b] = ipv4.map(Number);
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) {
      return true;
    }
  }
  return false;
}

async function fetchSafe(url: string, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'MuyeedAiSeoChecker/1.0 (+https://muyeedsifat.vercel.app/tools/ai-seo-checker)' },
      redirect: 'follow',
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text };
  } catch {
    return { ok: false, status: 0, text: '' };
  } finally {
    clearTimeout(id);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    let rawUrl = String(body?.url || '').trim();
    if (!rawUrl) {
      return NextResponse.json({ error: 'Please enter a valid website URL.' }, { status: 400 });
    }
    if (!/^https?:\/\//i.test(rawUrl)) {
      rawUrl = `https://${rawUrl}`;
    }

    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return NextResponse.json({ error: 'Invalid URL format. Example: https://example.com' }, { status: 400 });
    }

    if (!['http:', 'https:'].includes(parsed.protocol) || isBlockedHost(parsed.hostname)) {
      return NextResponse.json({ error: 'Please enter a public http/https website URL.' }, { status: 400 });
    }

    const origin = parsed.origin;
    const [pageRes, llmsRes, robotsRes] = await Promise.all([
      fetchSafe(parsed.toString()),
      fetchSafe(`${origin}/llms.txt`, 5000),
      fetchSafe(`${origin}/robots.txt`, 5000),
    ]);

    if (!pageRes.ok && pageRes.status === 0) {
      return NextResponse.json({ error: 'Could not reach that URL within 8 seconds. Check the domain and try again.' }, { status: 502 });
    }

    const html = pageRes.text || '';
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '';

    const descMatch =
      html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["'][^>]*>/i) ||
      html.match(/<meta[^>]*content=["']([\s\S]*?)["'][^>]*name=["']description["'][^>]*>/i);
    const description = descMatch ? descMatch[1].replace(/\s+/g, ' ').trim() : '';

    const h1Matches = Array.from(html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi));
    const h1Text = h1Matches[0]?.[1]?.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() || '';

    const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
    const canonical = canonicalMatch ? canonicalMatch[1].trim() : '';

    const jsonLdMatches = Array.from(html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi));
    const schemaTypes: string[] = [];
    for (const m of jsonLdMatches) {
      try {
        const obj = JSON.parse(m[1]);
        const collect = (node: unknown) => {
          if (!node || typeof node !== 'object') return;
          if (Array.isArray(node)) {
            node.forEach(collect);
            return;
          }
          const rec = node as Record<string, unknown>;
          if (typeof rec['@type'] === 'string') schemaTypes.push(rec['@type']);
          else if (Array.isArray(rec['@type'])) rec['@type'].forEach((t) => typeof t === 'string' && schemaTypes.push(t));
          if (Array.isArray(rec['@graph'])) collect(rec['@graph']);
        };
        collect(obj);
      } catch {
        // Ignore malformed schema block
      }
    }

    const hasLlmsTxt = llmsRes.ok && llmsRes.text.trim().length > 20 && !/^<!doctype html/i.test(llmsRes.text.trim());
    const robotsLower = (robotsRes.text || '').toLowerCase();
    const aiBots = ['oai-searchbot', 'gptbot', 'perplexitybot', 'google-extended', 'claudebot'];
    const blockedBots: string[] = [];
    for (const bot of aiBots) {
      const idx = robotsLower.indexOf(`user-agent: ${bot}`);
      if (idx !== -1) {
        const slice = robotsLower.slice(idx, idx + 180);
        if (/disallow:\s*\/\s*($|\n|\r)/.test(slice)) {
          blockedBots.push(bot);
        }
      }
    }

    let score = 0;
    if (pageRes.ok) score += 15;
    if (title.length >= 30 && title.length <= 135) score += 15;
    else if (title.length > 0) score += 8;
    if (description.length >= 70 && description.length <= 170) score += 15;
    else if (description.length > 0) score += 8;
    if (h1Matches.length === 1) score += 10;
    else if (h1Matches.length > 1) score += 5;
    if (canonical) score += 10;
    if (schemaTypes.length > 0) score += 15;
    if (hasLlmsTxt) score += 10;
    if (blockedBots.length === 0) score += 10;

    return NextResponse.json({
      url: parsed.toString(),
      httpStatus: pageRes.status,
      score,
      title: { text: title, length: title.length },
      description: { text: description, length: description.length },
      h1: { count: h1Matches.length, text: h1Text },
      canonical,
      schemaTypes: Array.from(new Set(schemaTypes)),
      hasLlmsTxt,
      robotsFound: robotsRes.ok,
      blockedAiBots: blockedBots,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to complete AI SEO check.' }, { status: 500 });
  }
}
