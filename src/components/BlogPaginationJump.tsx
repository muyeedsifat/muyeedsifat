'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface BlogPaginationJumpProps {
  page: number;
  totalPages: number;
  category?: string;
  query?: string;
}

export function BlogPaginationJump({ page, totalPages, category, query }: BlogPaginationJumpProps) {
  const router = useRouter();
  const [inputVal, setInputVal] = useState(String(page));
  const [open, setOpen] = useState(false);

  const buildUrl = (n: number) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (query) params.set('q', query);
    if (n > 1) params.set('page', String(n));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : '/blog';
  };

  const goTo = (n: number) => {
    const clamped = Math.max(1, Math.min(totalPages, n));
    setOpen(false);
    setInputVal(String(clamped));
    router.push(buildUrl(clamped));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(inputVal, 10);
    if (!Number.isNaN(parsed)) {
      goTo(parsed);
    }
  };

  return (
    <div className="paginationWrap" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
      {page > 1 ? (
        <Link href={buildUrl(page - 1)} className="paginationArrow">
          Prev
        </Link>
      ) : (
        <span className="paginationArrow disabled" aria-disabled="true">
          Prev
        </span>
      )}

      <span style={{ fontSize: '0.9rem', color: '#475569' }}>
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
      </span>

      <form onSubmit={handleSubmit} style={{ position: 'relative', display: 'inline-block' }}>
        <input
          type="number"
          min={1}
          max={totalPages}
          value={inputVal}
          aria-label="Go to page number"
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onChange={(e) => setInputVal(e.target.value)}
          style={{
            width: '64px',
            height: '36px',
            padding: '0 8px',
            borderRadius: '8px',
            border: '1px solid #cbd5e1',
            textAlign: 'center',
            fontSize: '0.9rem',
            background: '#ffffff',
          }}
        />
        {open && (
          <div
            role="listbox"
            aria-label="Select page"
            style={{
              position: 'absolute',
              top: '40px',
              left: 0,
              width: '64px',
              maxHeight: '108px',
              overflowY: 'auto',
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              boxShadow: '0 8px 20px rgba(15, 23, 42, 0.12)',
              zIndex: 30,
            }}
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  goTo(n);
                }}
                style={{
                  display: 'block',
                  width: '100%',
                  height: '36px',
                  border: 'none',
                  background: n === page ? '#fff7ed' : '#ffffff',
                  color: n === page ? '#ea580c' : '#0f172a',
                  fontWeight: n === page ? 700 : 500,
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                }}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </form>

      {page < totalPages ? (
        <Link href={buildUrl(page + 1)} className="paginationArrow">
          Next
        </Link>
      ) : (
        <span className="paginationArrow disabled" aria-disabled="true">
          Next
        </span>
      )}
    </div>
  );
}
