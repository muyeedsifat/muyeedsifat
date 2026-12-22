'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { projects as staticProjects } from '@/data/projects';
import type { Project } from '@/types/content';

function clampAlt(text?: string, fallback = 'Case study proof'): string {
  const clean = (text || fallback).replace(/\s+/g, ' ').trim();
  return clean.length <= 120 ? clean : clean.slice(0, 117).trimEnd() + '...';
}

interface IndustryCardProps {
  slug: string;
  name: string;
  tag: string;
  summary: string;
  projects: Project[];
  basePath?: string;
}

export function IndustryCard({
  slug,
  name,
  tag,
  summary,
  projects,
  basePath = '/industries'
}: IndustryCardProps) {
  const router = useRouter();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const allScreenshots = selectedProject
    ? (() => {
        const matched = staticProjects.find((p) => p.slug === selectedProject.slug || p.title === selectedProject.title);
        const shots = selectedProject.screenshots && selectedProject.screenshots.length > 0
          ? selectedProject.screenshots
          : matched?.screenshots;
        if (shots && shots.length > 0) return shots;
        if (selectedProject.featuredImage && !selectedProject.featuredImage.endsWith('.svg')) {
          return [{ url: selectedProject.featuredImage, caption: selectedProject.featuredAlt || `${selectedProject.title} Verified Performance Proof` }];
        }
        return [];
      })()
    : [];

  const totalSlides = allScreenshots.length;

  const handlePrevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleNextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!selectedProject) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowLeft') handlePrevSlide();
      if (e.key === 'ArrowRight') handleNextSlide();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, handlePrevSlide, handleNextSlide]);

  const currentScreenshot = allScreenshots[activeSlide];

  return (
    <>
      <article
        className="card"
        onClick={() => router.push(`${basePath}/${slug}`)}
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
              href={`${basePath}/${slug}`}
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
            href={`${basePath}/${slug}`}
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
          aria-labelledby="industry-project-modal-title"
          className="projectModalOverlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="projectModalContainer"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="modalCloseBtn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="modalMetaRow">
              <span className="modalCategoryPill">{selectedProject.category}</span>
              {selectedProject.client && (
                <span className="modalClientText">Client: {selectedProject.client}</span>
              )}
              {selectedProject.timeline && (
                <span className="modalTimelineText">• {selectedProject.timeline}</span>
              )}
            </div>

            <h2 id="industry-project-modal-title" className="modalTitleText">
              {selectedProject.title}
            </h2>

            {selectedProject.metrics && selectedProject.metrics.length > 0 && (
              <div className="modalBentoBar">
                {selectedProject.metrics.map((m, i) => (
                  <div key={i} className="modalBentoCell">
                    <div className="modalMetricValue">{m.value}</div>
                    <div className="modalMetricLabel">{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            {allScreenshots.length > 0 && currentScreenshot && (
              <div className="modalProofSection">
                <div className="modalProofHeader">
                  <h4 className="modalProofHeading">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange, #F97316)" strokeWidth="2.5">
                      <polyline points="9 11 12 14 22 4" />
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                    Verified Performance &amp; Proof Gallery
                  </h4>
                </div>

                <div className="modalCarouselViewer">
                  <div className="carouselCounterPill">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span>Proof {activeSlide + 1} of {totalSlides}</span>
                  </div>

                  {totalSlides > 1 && (
                    <button
                      type="button"
                      aria-label="Previous proof image"
                      className="carouselNavBtn carouselNavPrev"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevSlide();
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                  )}

                  <div className="carouselSlideBox">
                    <Image
                      src={currentScreenshot.url}
                      alt={clampAlt(currentScreenshot.caption, `${selectedProject.title} proof`)}
                      fill
                      sizes="(max-width: 768px) 100vw, 860px"
                      priority={activeSlide === 0}
                      style={{ objectFit: 'contain' }}
                    />
                  </div>

                  {totalSlides > 1 && (
                    <button
                      type="button"
                      aria-label="Next proof image"
                      className="carouselNavBtn carouselNavNext"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNextSlide();
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  )}
                </div>

                <div className="carouselCaptionBar">
                  <span>{currentScreenshot.caption}</span>
                  {totalSlides > 1 && (
                    <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        style={{
                          background: '#ffffff',
                          border: '1px solid #d9d9d9',
                          borderRadius: '6px',
                          padding: '4px 10px',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          color: '#626262'
                        }}
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        style={{
                          background: 'var(--orange-soft, #fff5ea)',
                          border: '1px solid var(--orange, #F97316)',
                          borderRadius: '6px',
                          padding: '4px 10px',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          color: 'var(--orange-dark, #F97316)'
                        }}
                      >
                        Next
                      </button>
                    </div>
                  )}
                </div>

                {totalSlides > 1 && (
                  <div className="carouselFilmstrip">
                    {allScreenshots.map((item, idx) => (
                      <div
                        key={idx}
                        className={`carouselThumbItem ${activeSlide === idx ? 'active' : ''}`}
                        onClick={() => setActiveSlide(idx)}
                        title={`Jump to Proof ${idx + 1}`}
                      >
                        <span className="carouselThumbNumber">{idx + 1}</span>
                        <Image
                          src={item.url}
                          alt={clampAlt(item.caption, `${selectedProject.title} thumbnail`)}
                          fill
                          sizes="96px"
                          style={{ objectFit: 'cover', objectPosition: 'top' }}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="modalStrategySection">
              <h4 className="modalStrategyHeading">
                Comprehensive Case Study &amp; Technical Methodology
              </h4>
              <div style={{ marginTop: 16 }}>
                <Link
                  href={`/projects/${selectedProject.slug}`}
                  className="btn btnPrimary"
                  onClick={() => setSelectedProject(null)}
                >
                  Read Full Case Study
                </Link>
              </div>
            </div>

            {selectedProject.result && (
              <div className="modalResultBox">
                <div className="modalResultIcon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{selectedProject.result}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
