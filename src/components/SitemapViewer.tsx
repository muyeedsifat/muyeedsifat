'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { SitemapItemData } from '@/lib/sitemap-data';

const categoryLabels: Record<string, string> = {
  primary: 'Core Pages',
  pillar: 'Service Pillars',
  project: 'Portfolio Case Studies',
  location: 'Service Locations',
  post: 'Blog Publications'
};

export function SitemapViewer({ items }: { items: SitemapItemData[] }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('Just now');

  const handleRefresh = () => {
    setRefreshing(true);
    router.refresh();
    setTimeout(() => {
      setRefreshing(false);
      setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 500);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.path.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, SitemapItemData[]>();
    for (const item of filtered) {
      const list = map.get(item.category) || [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {/* RankMath / Yoast Style Header Bar */}
      <div
        className="card"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          padding: '18px 22px',
          background: '#f8fafc'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, flex: '1 1 280px' }}>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sitemap URLs or titles..."
            aria-label="Filter sitemap"
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              border: '1px solid rgba(0,0,0,0.14)',
              background: '#ffffff',
              minWidth: 240,
              maxWidth: 380,
              width: '100%',
              fontSize: '0.95rem'
            }}
          />
          <span style={{ fontSize: '0.88rem', opacity: 0.75 }}>
            {filtered.length} of {items.length} URLs • Updated {lastUpdated}
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            onClick={handleRefresh}
            className="btn btnSecondary"
            style={{ cursor: 'pointer' }}
          >
            {refreshing ? 'Updating...' : '↻ Update Sitemap'}
          </button>
          <a
            href="/sitemap.xml"
            download="sitemap.xml"
            className="btn btnPrimary"
          >
            ↓ Download XML
          </a>
        </div>
      </div>

      {/* Categorized Yoast/RankMath-Style Tables */}
      <div style={{ display: 'grid', gap: 24 }}>
        {grouped.map(([category, list]) => (
          <section
            key={category}
            className="card"
            style={{ padding: 0, overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '14px 20px',
                background: '#0f172a',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <h2 style={{ margin: 0, fontSize: '1.05rem', color: '#ffffff' }}>
                {categoryLabels[category] || category}
              </h2>
              <span
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  padding: '3px 10px',
                  borderRadius: 999,
                  fontSize: '0.8rem',
                  fontWeight: 600
                }}
              >
                {list.length} URLs
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #e2e8f0' }}>
                    <th style={{ padding: '10px 18px', fontWeight: 600 }}>Page Title</th>
                    <th style={{ padding: '10px 18px', fontWeight: 600 }}>URL Path</th>
                    <th style={{ padding: '10px 18px', fontWeight: 600 }}>Priority</th>
                    <th style={{ padding: '10px 18px', fontWeight: 600 }}>Change Freq</th>
                    <th style={{ padding: '10px 18px', fontWeight: 600 }}>Last Modified</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((item, idx) => (
                    <tr
                      key={item.path}
                      style={{
                        backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f8fafc',
                        borderBottom: '1px solid #e2e8f0'
                      }}
                    >
                      <td style={{ padding: '11px 18px', fontWeight: 500 }}>
                        <Link href={item.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                          {item.title}
                        </Link>
                      </td>
                      <td style={{ padding: '11px 18px', opacity: 0.75, fontFamily: 'monospace', fontSize: '0.84rem' }}>
                        <Link href={item.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                          {item.path}
                        </Link>
                      </td>
                      <td style={{ padding: '11px 18px' }}>
                        <span className="tag">{item.priority || '0.8'}</span>
                      </td>
                      <td style={{ padding: '11px 18px', opacity: 0.8, textTransform: 'capitalize' }}>
                        {item.changefreq || 'monthly'}
                      </td>
                      <td style={{ padding: '11px 18px', opacity: 0.75 }}>
                        {item.formattedDate || '2026-12-16'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
