'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface IndustryCardProps {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  focusKeyword: string;
  projects: { title: string; slug: string }[];
  proofs: { url: string; caption: string }[];
}

export function IndustryCard({
  slug,
  name,
  tag,
  summary,
  focusKeyword,
  projects,
  proofs
}: IndustryCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
      if (e.key === 'ArrowLeft' && proofs.length > 1) {
        setActiveSlide((prev) => (prev - 1 + proofs.length) % proofs.length);
      }
      if (e.key === 'ArrowRight' && proofs.length > 1) {
        setActiveSlide((prev) => (prev + 1) % proofs.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, proofs.length]);

  const currentProof = proofs[activeSlide];

  return (
    <>
      <article
        className="card"
        onClick={() => setIsOpen(true)}
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
          overflow: 'hidden',
          wordBreak: 'break-word',
          minWidth: 0,
          cursor: 'pointer'
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <span className="tag" style={{ marginBottom: 0 }}>{tag}</span>
            {proofs.length > 0 && (
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#626262' }}>
                {proofs.length} Proofs
              </span>
            )}
          </div>
          <h2 style={{ marginTop: 14, marginBottom: 10, fontSize: '1.3rem', lineHeight: 1.3 }}>
            {name}
          </h2>
          <p style={{ marginBottom: 16, fontSize: '0.95rem', lineHeight: 1.55 }}>{summary}</p>
          <div style={{ border: '1px solid #e9e9e9', borderRadius: 10, overflow: 'hidden' }}>
            {projects.slice(0, 2).map((project, idx) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                onClick={(e) => e.stopPropagation()}
                style={{
                  display: 'block',
                  padding: '10px 12px',
                  backgroundColor: idx % 2 === 0 ? '#fafafa' : '#ffffff',
                  textDecoration: 'none',
                  color: 'inherit',
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  lineHeight: 1.35,
                  borderTop: idx === 0 ? 'none' : '1px solid #e9e9e9'
                }}
              >
                {project.title}
              </Link>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingTop: 12, borderTop: '1px solid #e9e9e9' }}>
          <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#e86e00' }}>
            Preview Proof Gallery
          </span>
          <Link
            href={`/industries/${slug}`}
            onClick={(e) => e.stopPropagation()}
            style={{ fontSize: '0.82rem', fontWeight: 600, color: '#171717', textDecoration: 'underline' }}
          >
            Full Page
          </Link>
        </div>
      </article>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="projectModalOverlay"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="projectModalContainer"
            onClick={(e) => e.stopPropagation()}
            style={{ background: '#ffffff', borderRadius: 20, padding: 28, maxWidth: 820, width: '92%', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 18 }}>
              <div>
                <span className="tag">{tag}</span>
                <h2 style={{ margin: '6px 0 4px', fontSize: '1.5rem' }}>{name}</h2>
                <p style={{ margin: 0, fontSize: '0.92rem', color: '#626262' }}>
                  Verified {focusKeyword} results &amp; analytics proof
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setIsOpen(false)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: '1px solid #e9e9e9',
                  background: '#ffffff',
                  color: '#171717',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  flexShrink: 0
                }}
              >
                ×
              </button>
            </div>

            {currentProof && (
              <div style={{ border: '1px solid #e9e9e9', borderRadius: 14, overflow: 'hidden', marginBottom: 20 }}>
                <div style={{ background: '#fafafa', padding: 14, height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Image
                    src={currentProof.url}
                    alt={currentProof.caption || `${name} proof`}
                    width={1000}
                    height={560}
                    style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto', objectFit: 'contain' }}
                  />
                </div>
                <div style={{ padding: '12px 16px', borderTop: '1px solid #e9e9e9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 500, flex: '1 1 260px' }}>
                    {currentProof.caption}
                  </span>
                  {proofs.length > 1 && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        onClick={() => setActiveSlide((prev) => (prev - 1 + proofs.length) % proofs.length)}
                        className="btn btnSecondary"
                        style={{ minHeight: 36, padding: '0 12px', fontSize: '0.84rem' }}
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSlide((prev) => (prev + 1) % proofs.length)}
                        className="btn btnPrimary"
                        style={{ minHeight: 36, padding: '0 12px', fontSize: '0.84rem' }}
                      >
                        Next
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
              <Link
                href={`/industries/${slug}`}
                className="btn btnPrimary"
                onClick={() => setIsOpen(false)}
              >
                Explore Full {name} Strategy
              </Link>
              <button
                type="button"
                className="btn btnSecondary"
                onClick={() => setIsOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
