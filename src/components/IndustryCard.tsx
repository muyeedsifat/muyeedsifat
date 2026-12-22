'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { Project } from '@/types/content';

interface IndustryCardProps {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  projects: Project[];
}

export function IndustryCard({
  slug,
  name,
  tag,
  summary,
  projects
}: IndustryCardProps) {
  const router = useRouter();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const screenshots = selectedProject
    ? selectedProject.screenshots && selectedProject.screenshots.length > 0
      ? selectedProject.screenshots
      : selectedProject.featuredImage
        ? [{ url: selectedProject.featuredImage, caption: selectedProject.featuredAlt || selectedProject.title }]
        : []
    : [];

  useEffect(() => {
    if (!selectedProject) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowLeft' && screenshots.length > 1) {
        setActiveSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
      }
      if (e.key === 'ArrowRight' && screenshots.length > 1) {
        setActiveSlide((prev) => (prev + 1) % screenshots.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, screenshots.length]);

  const currentShot = screenshots[activeSlide];

  return (
    <>
      <article
        className="card"
        onClick={() => router.push(`/industries/${slug}`)}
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
          <span className="tag">{tag}</span>
          <h2 style={{ marginTop: 14, marginBottom: 10, fontSize: '1.3rem', lineHeight: 1.3 }}>
            <Link
              href={`/industries/${slug}`}
              onClick={(e) => e.stopPropagation()}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              {name}
            </Link>
          </h2>
          <p style={{ marginBottom: 16, fontSize: '0.95rem', lineHeight: 1.55 }}>{summary}</p>
          <div style={{ border: '1px solid #e9e9e9', borderRadius: 10, overflow: 'hidden' }}>
            {projects.slice(0, 2).map((project, idx) => (
              <button
                key={project.slug}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSlide(0);
                  setSelectedProject(project);
                }}
                style={{
                  display: 'flex',
                  width: '100%',
                  textAlign: 'left',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '10px 12px',
                  backgroundColor: idx % 2 === 0 ? '#fafafa' : '#ffffff',
                  border: 'none',
                  borderTop: idx === 0 ? 'none' : '1px solid #e9e9e9',
                  color: 'inherit',
                  fontSize: '0.88rem',
                  fontWeight: 500,
                  lineHeight: 1.35,
                  cursor: 'pointer'
                }}
              >
                <span style={{ minWidth: 0 }}>{project.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ paddingTop: 12, borderTop: '1px solid #e9e9e9' }}>
          <Link
            href={`/industries/${slug}`}
            onClick={(e) => e.stopPropagation()}
            className="btn btnSecondary"
            style={{ width: '100%' }}
          >
            Explore {name}
          </Link>
        </div>
      </article>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="projectModalOverlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="projectModalContainer"
            onClick={(e) => e.stopPropagation()}
            style={{ background: '#ffffff', borderRadius: 20, padding: 28, maxWidth: 840, width: '92%', maxHeight: '90vh', overflowY: 'auto' }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 18 }}>
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 6 }}>
                  <span className="tag" style={{ marginBottom: 0 }}>{selectedProject.category}</span>
                  <span style={{ fontSize: '0.85rem', color: '#626262' }}>
                    Client: <strong>{selectedProject.client}</strong> • {selectedProject.timeline}
                  </span>
                </div>
                <h2 style={{ margin: '6px 0 0', fontSize: '1.45rem', lineHeight: 1.25 }}>
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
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

            {selectedProject.metrics && selectedProject.metrics.length > 0 && (
              <div className="grid4" style={{ gap: 12, marginBottom: 20 }}>
                {selectedProject.metrics.slice(0, 4).map((m, idx) => (
                  <div
                    key={m.label || idx}
                    style={{
                      background: '#fafafa',
                      border: '1px solid #e9e9e9',
                      borderRadius: 12,
                      padding: '12px 10px',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ff7d00' }}>{m.value}</div>
                    <div style={{ fontSize: '0.75rem', color: '#626262', marginTop: 2 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            {currentShot && (
              <div style={{ border: '1px solid #e9e9e9', borderRadius: 14, overflow: 'hidden', marginBottom: 20 }}>
                <div style={{ background: '#fafafa', padding: 14, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Image
                    src={currentShot.url}
                    alt={currentShot.caption || selectedProject.title}
                    width={1000}
                    height={560}
                    style={{ maxWidth: '100%', maxHeight: '100%', width: 'auto', height: 'auto', objectFit: 'contain' }}
                  />
                </div>
                <div style={{ padding: '12px 16px', borderTop: '1px solid #e9e9e9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 500, flex: '1 1 260px' }}>
                    {currentShot.caption}
                  </span>
                  {screenshots.length > 1 && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        onClick={() => setActiveSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length)}
                        className="btn btnSecondary"
                        style={{ minHeight: 36, padding: '0 12px', fontSize: '0.84rem' }}
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSlide((prev) => (prev + 1) % screenshots.length)}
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
                href={`/projects/${selectedProject.slug}`}
                className="btn btnPrimary"
                onClick={() => setSelectedProject(null)}
              >
                Read Full Case Study
              </Link>
              <button
                type="button"
                className="btn btnSecondary"
                onClick={() => setSelectedProject(null)}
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
