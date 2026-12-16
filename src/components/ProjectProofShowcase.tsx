'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Screenshot {
  url: string;
  caption: string;
}

export function ProjectProofShowcase({
  title,
  screenshots
}: {
  title: string;
  screenshots: readonly Screenshot[] | Screenshot[];
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || screenshots.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % screenshots.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, screenshots.length]);

  if (!screenshots || screenshots.length === 0) return null;

  const current = screenshots[active];
  const coreProofs = screenshots.slice(0, 4);

  return (
    <div style={{ display: 'grid', gap: 36 }}>
      {/* Auto-Sliding Proof Carousel */}
      <div
        className="card"
        style={{ padding: 0, overflow: 'hidden' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          style={{
            padding: '14px 20px',
            background: '#0f172a',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10
          }}
        >
          <strong style={{ fontSize: '1rem' }}>
            Live Performance &amp; Proof Slider ({active + 1} / {screenshots.length})
          </strong>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + screenshots.length) % screenshots.length)}
              style={{
                padding: '5px 12px',
                borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.25)',
                background: 'transparent',
                color: '#ffffff',
                cursor: 'pointer'
              }}
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % screenshots.length)}
              style={{
                padding: '5px 12px',
                borderRadius: 8,
                border: 'none',
                background: '#ff6b00',
                color: '#ffffff',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Next →
            </button>
          </div>
        </div>

        <div style={{ background: '#f8fafc', padding: 16, textAlign: 'center' }}>
          <Image
            src={current.url}
            alt={current.caption || `${title} proof ${active + 1}`}
            width={1200}
            height={700}
            style={{
              width: '100%',
              maxHeight: 520,
              objectFit: 'contain',
              borderRadius: 10,
              margin: '0 auto',
              display: 'block'
            }}
          />
        </div>

        <div
          style={{
            padding: '14px 20px',
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12
          }}
        >
          <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 500 }}>{current.caption}</p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {screenshots.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View proof ${idx + 1}`}
                onClick={() => setActive(idx)}
                style={{
                  width: idx === active ? 22 : 8,
                  height: 8,
                  borderRadius: 999,
                  border: 'none',
                  background: idx === active ? '#ff6b00' : '#cbd5e1',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Core Proof Highlights with Contextual Analysis */}
      <div style={{ display: 'grid', gap: 20 }}>
        <div>
          <span className="eyebrow">Core Performance Evidence</span>
          <h2 style={{ marginTop: 6, marginBottom: 4, fontSize: '1.35rem' }}>
            Key Analytics &amp; Ranking Milestones
          </h2>
        </div>
        {coreProofs.map((shot, idx) => (
          <div
            key={shot.url}
            className="card"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 24,
              alignItems: 'center',
              background: idx % 2 === 0 ? '#ffffff' : '#f8fafc'
            }}
          >
            <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid #e2e8f0', background: '#ffffff' }}>
              <Image
                src={shot.url}
                alt={shot.caption || `${title} highlight ${idx + 1}`}
                width={800}
                height={480}
                style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
              />
            </div>
            <div>
              <span className="tag" style={{ marginBottom: 10 }}>Milestone 0{idx + 1}</span>
              <h3 style={{ marginTop: 8, marginBottom: 8, fontSize: '1.1rem' }}>
                {shot.caption.split(':')[0] || `Verified Result #${idx + 1}`}
              </h3>
              <p style={{ margin: 0, fontSize: '0.94rem', lineHeight: 1.6, opacity: 0.85 }}>
                {shot.caption}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
