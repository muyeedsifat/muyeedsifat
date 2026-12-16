'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { SitemapItemData } from '@/lib/sitemap-data';

const categoryLabels: Record<string, string> = {
  primary: 'Core Pages',
  pillar: 'Services',
  project: 'Portfolio Projects',
  location: 'Locations',
  post: 'Blog Articles'
};

export function SitemapViewer({ items }: { items: SitemapItemData[] }) {
  const [query, setQuery] = useState('');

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
    <div style={{ display: 'grid', gap: 28 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter pages by title or URL..."
          aria-label="Filter sitemap"
          style={{
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid rgba(0,0,0,0.14)',
            minWidth: 260,
            maxWidth: 420,
            width: '100%',
            fontSize: '0.95rem'
          }}
        />
        <span style={{ fontSize: '0.9rem', opacity: 0.75 }}>
          Showing {filtered.length} of {items.length} URLs
        </span>
      </div>

      <div className="grid2" style={{ alignItems: 'start', gap: 24 }}>
        {grouped.map(([category, list]) => (
          <section
            key={category}
            className="card"
            style={{ padding: 0, overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '14px 18px',
                borderBottom: '1px solid rgba(0,0,0,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <h2 style={{ margin: 0, fontSize: '1.1rem' }}>
                {categoryLabels[category] || category}
              </h2>
              <span className="tag">{list.length}</span>
            </div>
            <div>
              {list.map((item, idx) => (
                <Link
                  key={item.path}
                  href={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '11px 18px',
                    backgroundColor: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                    textDecoration: 'none',
                    color: 'inherit',
                    fontSize: '0.92rem',
                    borderTop: idx === 0 ? 'none' : '1px solid rgba(0,0,0,0.05)'
                  }}
                >
                  <span style={{ fontWeight: 500, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.title}
                  </span>
                  <span style={{ fontSize: '0.8rem', opacity: 0.6, flexShrink: 0 }}>
                    {item.path}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
