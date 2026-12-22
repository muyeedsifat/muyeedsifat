import { getSitemapData } from '@/lib/sitemap-data';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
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
            <tr data-search="${escapeHtml((item.title + ' ' + item.path).toLowerCase())}" style="background:${idx % 2 === 0 ? '#ffffff' : '#fafafa'};border-bottom:1px solid #e9e9e9;">
              <td style="padding:11px 18px;font-weight:500;"><a href="${escapeHtml(item.path)}" style="color:#171717;text-decoration:none;">${escapeHtml(item.title)}</a></td>
              <td style="padding:11px 18px;font-size:0.88rem;color:#626262;word-break:break-all;"><a href="${escapeHtml(item.path)}" style="color:inherit;text-decoration:none;">${escapeHtml(item.path)}</a></td>
              <td style="padding:11px 18px;"><span style="background:#fff5ea;color:#e86e00;border-radius:999px;padding:4px 10px;font-size:0.76rem;font-weight:800;">${escapeHtml(String(item.priority || '0.8'))}</span></td>
              <td style="padding:11px 18px;color:#626262;text-transform:capitalize;">${escapeHtml(item.changefreq || 'monthly')}</td>
              <td style="padding:11px 18px;color:#626262;">${escapeHtml(item.formattedDate || '')}</td>
            </tr>`
          )
          .join('');

        return `
        <section style="background:#ffffff;border:1px solid #e9e9e9;border-radius:20px;overflow:hidden;">
          <div style="background:#171717;color:#ffffff;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;">
            <strong style="font-size:1.05rem;">${escapeHtml(categoryLabels[cat] || cat)}</strong>
            <span style="background:rgba(255,255,255,0.15);padding:3px 10px;border-radius:999px;font-size:0.8rem;font-weight:600;">${list.length} URLs</span>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;table-layout:fixed;border-collapse:collapse;text-align:left;font-size:0.9rem;">
              <thead>
                <tr style="background:#fff5ea;border-bottom:1px solid #e9e9e9;">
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
        </section>`;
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
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
</head>
<body style="font-family:Poppins,Arial,sans-serif;background:#ffffff;color:#171717;margin:0;padding:32px 16px;">
  <div style="max-width:1180px;margin:0 auto;display:grid;gap:24px;">
    <div>
      <span style="display:inline-block;color:#ff7d00;font-size:0.78rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:8px;">Real-Time XML Directory</span>
      <h1 style="margin:0 0 8px;font-size:clamp(1.85rem,3vw,2.45rem);line-height:1.2;">XML Sitemap | Muyeed Sifat</h1>
      <p style="margin:0;color:#626262;font-size:1rem;">Synchronized with Sitemaps.org 0.9 protocol. Search crawlers receive pure XML automatically.</p>
    </div>

    <div style="background:#fafafa;border:1px solid #e9e9e9;border-radius:20px;padding:18px 22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;flex:1 1 280px;">
        <input id="xmlFilter" type="search" placeholder="Search sitemap URLs or titles..." style="padding:10px 14px;border-radius:10px;border:1px solid #d9d9d9;background:#ffffff;min-width:240px;max-width:380px;width:100%;font-size:0.95rem;font-family:inherit;" />
        <span id="xmlCount" style="font-size:0.88rem;color:#626262;">${items.length} of ${items.length} URLs</span>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button onclick="window.location.href='/sitemap.xml?updated='+Date.now()" style="padding:12px 20px;border-radius:12px;border:1px solid #d9d9d9;background:#ffffff;color:#171717;font-weight:700;cursor:pointer;font-family:inherit;">Update Sitemap</button>
        <a href="/sitemap.xml?format=xml" download="sitemap.xml" style="padding:12px 20px;border-radius:12px;background:#ff7d00;color:#ffffff;text-decoration:none;font-weight:700;display:inline-flex;align-items:center;">Download XML</a>
      </div>
    </div>

    ${sectionsHtml}
  </div>
  <script>
    const input = document.getElementById('xmlFilter');
    const count = document.getElementById('xmlCount');
    const rows = Array.from(document.querySelectorAll('tbody tr'));
    if (input) {
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        let visible = 0;
        rows.forEach((tr) => {
          const match = !q || (tr.getAttribute('data-search') || '').includes(q);
          tr.style.display = match ? '' : 'none';
          if (match) visible++;
        });
        if (count) count.textContent = visible + ' of ' + rows.length + ' URLs';
      });
    }
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
      }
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
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
    }
  });
}
