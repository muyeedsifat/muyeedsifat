<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:html="http://www.w3.org/TR/REC-html40"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml" lang="en">
      <head>
        <title>XML Sitemap | Muyeed Sifat</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <style type="text/css">
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 32px 16px; }
          .wrap { max-width: 1080px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05); }
          .header { background: #0f172a; color: #ffffff; padding: 24px 28px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
          .header h1 { margin: 0; font-size: 1.35rem; }
          .header p { margin: 6px 0 0; font-size: 0.9rem; color: #cbd5e1; }
          .badge { background: #ff6b00; color: #ffffff; padding: 6px 14px; border-radius: 999px; font-size: 0.85rem; font-weight: 600; }
          table { width: 100%; border-collapse: collapse; font-size: 0.9rem; text-align: left; }
          th { background: #f1f5f9; padding: 12px 18px; font-weight: 600; border-bottom: 1px solid #e2e8f0; color: #334155; }
          td { padding: 11px 18px; border-bottom: 1px solid #e2e8f0; }
          tr:nth-child(even) td { background: #f8fafc; }
          a { color: #0f172a; text-decoration: none; font-weight: 500; }
          a:hover { color: #ff6b00; }
          .prio { display: inline-block; background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa; padding: 2px 8px; border-radius: 6px; font-size: 0.8rem; font-weight: 600; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="header">
            <div>
              <h1>XML Sitemap — Muyeed Sifat</h1>
              <p>Generated following Sitemaps.org 0.9 protocol for search engines and AI crawlers.</p>
            </div>
            <span class="badge"><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/> URLs</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>URL</th>
                <th>Priority</th>
                <th>Change Freq</th>
                <th>Last Modified</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td>
                    <a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a>
                  </td>
                  <td><span class="prio"><xsl:value-of select="sitemap:priority"/></span></td>
                  <td style="text-transform:capitalize;"><xsl:value-of select="sitemap:changefreq"/></td>
                  <td><xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
