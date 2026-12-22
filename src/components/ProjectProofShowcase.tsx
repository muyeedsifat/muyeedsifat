'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Screenshot {
  url: string;
  caption: string;
}

export function ProjectProofShowcase({
  title,
  screenshots,
  description = ''
}: {
  title: string;
  screenshots: readonly Screenshot[] | Screenshot[];
  description?: string;
}) {
  const [active, setActive] = useState(0);

  if (!screenshots || screenshots.length === 0) return null;

  const current = screenshots[active];
  const coreProofs = screenshots.slice(0, 4);

  // Split HTML description by <h4> sections so each milestone image is followed by in-depth analysis
  const htmlSections = description
    ? description
        .split(/(?=<h4>)/i)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return (
    <div style={{ display: 'grid', gap: 36 }}>
      {/* Manual Clickable Proof Slider */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div
          style={{
            padding: '14px 20px',
            background: '#171717',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10
          }}
        >
          <strong style={{ fontSize: '1rem' }}>
            Performance &amp; Proof Gallery ({active + 1} / {screenshots.length})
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
              Prev
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % screenshots.length)}
              style={{
                padding: '5px 12px',
                borderRadius: 8,
                border: 'none',
                background: '#F97316',
                color: '#ffffff',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Next
            </button>
          </div>
        </div>

        <div
          style={{
            background: '#fafafa',
            padding: 16,
            height: 460,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Image
            src={current.url}
            alt={(current.caption || `${title} proof ${active + 1}`).slice(0, 120)}
            width={1200}
            height={700}
            priority
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: 10,
              display: 'block'
            }}
          />
        </div>

        <div
          style={{
            padding: '14px 20px',
            borderTop: '1px solid #e9e9e9',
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
                  background: idx === active ? '#F97316' : '#d9d9d9',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Core Proof Highlights: Image followed by contextual text */}
      <div style={{ display: 'grid', gap: 24 }}>
        <div>
          <span className="eyebrow">Core Performance Evidence</span>
          <h2 style={{ marginTop: 6, marginBottom: 4, fontSize: '1.35rem' }}>
            Key Analytics &amp; Ranking Milestones
          </h2>
        </div>
        {coreProofs.map((shot, idx) => (
          <article
            key={shot.url}
            className="card"
            style={{
              padding: 0,
              overflow: 'hidden',
              background: idx % 2 === 0 ? '#ffffff' : '#fafafa'
            }}
          >
            <div style={{ background: '#ffffff', borderBottom: '1px solid #e9e9e9', padding: '24px 28px' }}>
              <Image
                src={shot.url}
                alt={(shot.caption || `${title} highlight ${idx + 1}`).slice(0, 120)}
                width={1000}
                height={560}
                style={{ width: '100%', maxHeight: 440, objectFit: 'contain', display: 'block', margin: '0 auto', borderRadius: 8 }}
              />
            </div>
            <div style={{ padding: '24px 28px', display: 'grid', gap: 12 }}>
              <div>
                <span className="tag">Milestone 0{idx + 1}</span>
              </div>
              <h3 style={{ margin: 0, fontSize: '1.2rem', lineHeight: 1.35 }}>
                {shot.caption.split(':')[0] || `Verified Result #${idx + 1}`}
              </h3>
              <p style={{ margin: 0, fontSize: '0.96rem', fontWeight: 500, lineHeight: 1.65, opacity: 0.85 }}>
                {shot.caption}
              </p>
              {htmlSections[idx] && (
                <div
                  className="articleBody"
                  style={{
                    borderTop: '1px solid #e9e9e9',
                    paddingTop: 18,
                    marginTop: 4,
                    fontSize: '0.97rem',
                    lineHeight: 1.75,
                    display: 'grid',
                    gap: 14
                  }}
                  dangerouslySetInnerHTML={{ __html: htmlSections[idx] }}
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
