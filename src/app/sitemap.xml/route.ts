import { getSitemapData } from '@/lib/sitemap-data';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function GET(request: Request) {
  const { items } = await getSitemapData();

  const urlObj = new URL(request.url);
  const forceXml = urlObj.searchParams.get('format') === 'xml' || urlObj.searchParams.get('xml') === '1';
  const accept = (request.headers.get('accept') || '').toLowerCase();
  const userAgent = (request.headers.get('user-agent') || '').toLowerCase();

  const isBot = [
    'googlebot', 'google-sitemaps', 'bingbot', 'slurp', 'duckduckbot',
    'baiduspider', 'yandex', 'screaming frog', 'semrushbot', 'ahrefsbot',
    'curl', 'wget', 'python', 'bot', 'crawler', 'spider'
  ].some((k) => userAgent.includes(k));

  if (!forceXml && !isBot && accept.includes('text/html')) {
    const categoryLabels: Record<string, string> = {
      primary: 'Core Pages',
      pillar: 'Service Pillars',
      project: 'Portfolio Case Studies',
      location: 'Service Locations',
      post: 'Blog Publications'
    };

    const grouped = new Map<string, typeof items>();
    for (const item of items) {
      const list = grouped.get(item.category) || [];
      list.push(item);
      grouped.set(item.category, list);
    }

    const sectionsHtml = Array.from(grouped.entries())
      .map(([cat, list]) => {
        const rows = list
          .map(
            (item, idx) => `
            <tr style="background:${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};border-bottom:1px solid #e2e8f0;">
              <td style="padding:11px 18px;font-weight:500;"><a href="${escapeHtml(item.path)}" style="color:#0f172a;text-decoration:none;">${escapeHtml(item.title)}</a></td>
              <td style="padding:11px 18px;font-size:0.88rem;color:#475569;"><a href="${escapeHtml(item.path)}" style="color:inherit;text-decoration:none;">${escapeHtml(item.path)}</a></td>
              <td style="padding:11px 18px;"><span style="background:#fff7ed;color:#c2410c;border:1px solid #fed7aa;padding:2px 8px;border-radius:6px;font-size:0.8rem;font-weight:600;">${escapeHtml(String(item.priority || '0.8'))}</span></td>
              <td style="padding:11px 18px;color:#475569;text-transform:capitalize;">${escapeHtml(item.changefreq || 'monthly')}</td>
              <td style="padding:11px 18px;color:#64748b;">${escapeHtml(item.formattedDate || '')}</td>
            </tr>`
          )
          .join('');

        return `
        <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;">
          <div style="background:#0f172a;color:#ffffff;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;">
            <strong style="font-size:1.05rem;">${escapeHtml(categoryLabels[cat] || cat)}</strong>
            <span style="background:rgba(255,255,255,0.15);padding:3px 10px;border-radius:999px;font-size:0.8rem;font-weight:600;">${list.length} URLs</span>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;table-layout:fixed;border-collapse:collapse;text-align:left;font-size:0.9rem;">
              <thead>
                <tr style="background:#f1f5f9;border-bottom:1px solid #e2e8f0;">
                  <th style="width:42%;padding:10px 18px;font-weight:600;">Page Title</th>
                  <th style="width:26%;padding:10px 18px;font-weight:600;">URL Path</th>
                  <th style="width:10%;padding:10px 18px;font-weight:600;">Priority</th>
                  <th style="width:11%;padding:10px 18px;font-weight:600;">Change Freq</th>
                  <th style="width:11%;padding:10px 18px;font-weight:600;">Last Modified</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>`;
      })
      .join('');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>XML Sitemap | Muyeed Sifat</title>
  <meta name="robots" content="noindex, follow" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
</head>
<body style="font-family:'Plus Jakarta Sans','Inter',system-ui,sans-serif;background:#f8fafc;color:#0f172a;margin:0;padding:32px 16px;">
  <div style="max-width:1120px;margin:0 auto;display:grid;gap:20px;">
    <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:18px 22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
      <div>
        <h1 style="margin:0;font-size:1.35rem;">XML Sitemap - Muyeed Sifat</h1>
        <p style="margin:4px 0 0;font-size:0.9rem;color:#64748b;">${items.length} URLs • Sitemaps.org 0.9 Protocol</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button onclick="location.reload()" style="padding:9px 16px;border-radius:10px;border:1px solid #cbd5e1;background:#ffffff;font-weight:600;cursor:pointer;">&#8635; Update Sitemap</button>
        <a href="/sitemap.xml?format=xml" download="sitemap.xml" style="padding:9px 16px;border-radius:10px;background:#ff6b00;color:#ffffff;text-decoration:none;font-weight:600;">&#8595; Download XML</a>
      </div>
    </div>
    ${sectionsHtml}
  </div>
</body>
</html>`;

    return new Response(html, {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' }
    });
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...items.map((item) => {
      const lastmod = item.lastmod ? `\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>` : '';
      const changefreq = item.changefreq ? `\n    <changefreq>${escapeXml(item.changefreq)}</changefreq>` : '';
      const priority = item.priority !== undefined ? `\n    <priority>${item.priority}</priority>` : '';
      return `  <url>\n    <loc>${escapeXml(item.url)}</loc>${lastmod}${changefreq}${priority}\n  </url>`;
    }),
    '</urlset>'
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' }
  });
}
