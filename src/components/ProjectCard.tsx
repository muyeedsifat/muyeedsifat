'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { projects as staticProjects } from '@/data/projects';

function clampAlt(text?: string, fallback = 'Case study performance proof'): string {
  const clean = (text || fallback).replace(/\s+/g, ' ').trim();
  return clean.length <= 120 ? clean : clean.slice(0, 117).trimEnd() + '...';
}

export function ProjectCard({
  category,
  title,
  slug,
  description = '',
  result,
  client,
  timeline,
  metrics,
  featuredImage,
  featuredAlt,
  screenshots,
  proofCount,
  tags,
}: {
  category: string;
  title: string;
  slug?: string;
  description?: string;
  result?: string;
  client?: string;
  timeline?: string;
  metrics?: readonly { label?: string; value?: string }[] | { label?: string; value?: string }[];
  featuredImage?: string;
  featuredAlt?: string;
  screenshots?: readonly { url: string; caption: string }[] | { url: string; caption: string }[];
  proofCount?: number;
  tags?: readonly string[] | string[];
  index?: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allScreenshots = React.useMemo(() => {
    if (screenshots && screenshots.length > 0) return screenshots;
    if (isOpen) {
      const matched = staticProjects.find((p) => (slug && p.slug === slug) || p.title === title);
      if (matched?.screenshots && matched.screenshots.length > 0) return matched.screenshots;
    }
    if (featuredImage && !featuredImage.endsWith('.svg')) {
      return [{ url: featuredImage, caption: featuredAlt || `${title} Verified Performance Proof` }];
    }
    return [];
  }, [screenshots, isOpen, slug, title, featuredImage, featuredAlt]);

  const displayProofCount = screenshots && screenshots.length > 0
    ? screenshots.length
    : (typeof proofCount === 'number' && proofCount > 0 ? proofCount : allScreenshots.length);

  const totalSlides = allScreenshots.length;
  const viewerRef = useRef<HTMLDivElement | null>(null);
  const filmstripRef = useRef<HTMLDivElement | null>(null);
  const lastWheelRef = useRef<number>(0);

  const handlePrevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleNextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  // Smoothly scroll active thumbnail into view inside the hidden-scrollbar filmstrip
  useEffect(() => {
    if (!isOpen || !filmstripRef.current) return;
    const activeEl = filmstripRef.current.children[activeSlide] as HTMLElement | undefined;
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeSlide, isOpen]);

  // Native non-passive wheel listeners:
  // - Large image: changes active proof slide 1-by-1
  // - Thumbnail strip: scrolls ONLY the thumbnail strip horizontally
  useEffect(() => {
    if (!isOpen || totalSlides <= 1) return;
    const viewerEl = viewerRef.current;
    const stripEl = filmstripRef.current;

    const onViewerWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 3) return;
      e.preventDefault();
      e.stopPropagation();
      const now = Date.now();
      if (now - lastWheelRef.current < 160) return;
      lastWheelRef.current = now;
      if (delta > 0) handleNextSlide();
      else handlePrevSlide();
    };

    const onStripWheel = (e: WheelEvent) => {
      if (!stripEl) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 2) return;
      e.preventDefault();
      e.stopPropagation();
      stripEl.scrollLeft += delta;
    };

    if (viewerEl) viewerEl.addEventListener('wheel', onViewerWheel, { passive: false });
    if (stripEl) stripEl.addEventListener('wheel', onStripWheel, { passive: false });
    return () => {
      if (viewerEl) viewerEl.removeEventListener('wheel', onViewerWheel);
      if (stripEl) stripEl.removeEventListener('wheel', onStripWheel);
    };
  }, [isOpen, totalSlides, handleNextSlide, handlePrevSlide]);

  const handlePrevLightbox = useCallback(() => {
    if (totalSlides <= 1) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + totalSlides) % totalSlides));
  }, [totalSlides]);

  const handleNextLightbox = useCallback(() => {
    if (totalSlides <= 1) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % totalSlides));
  }, [totalSlides]);

  // Keyboard navigation for carousel & lightbox
  useEffect(() => {
    if (isOpen || lightboxIndex !== null) {
      const originalBody = window.getComputedStyle(document.body).overflow;
      const originalHtml = window.getComputedStyle(document.documentElement).overflow;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          if (lightboxIndex !== null) {
            setLightboxIndex(null);
          } else {
            setIsOpen(false);
          }
        } else if (e.key === 'ArrowLeft') {
          if (lightboxIndex !== null) {
            handlePrevLightbox();
          } else {
            handlePrevSlide();
          }
        } else if (e.key === 'ArrowRight') {
          if (lightboxIndex !== null) {
            handleNextLightbox();
          } else {
            handleNextSlide();
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => {
        document.body.style.overflow = originalBody;
        document.documentElement.style.overflow = originalHtml;
        window.removeEventListener('keydown', onKeyDown);
      };
    }
  }, [isOpen, lightboxIndex, handlePrevSlide, handleNextSlide, handlePrevLightbox, handleNextLightbox]);

  const handleOpenCaseStudy = () => {
    setActiveSlide(0);
    setIsOpen(true);
    if (typeof window !== 'undefined') {
      const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: 'view_case_study',
        projectName: title,
        projectCategory: category
      });
    }
  };

  const currentScreenshot = allScreenshots[activeSlide] || allScreenshots[0];
  const lightboxScreenshot = lightboxIndex !== null ? allScreenshots[lightboxIndex] : null;

  return (
    <>
      <article
        className="card projectCard"
        onClick={handleOpenCaseStudy}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenCaseStudy();
          }
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          padding: '0',
          borderRadius: '16px',
          border: '1px solid var(--line, #e5e7eb)',
          background: 'var(--surface, #ffffff)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
          outline: 'none',
          height: '100%',
          overflow: 'hidden'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-3px)';
          e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 0, 0, 0.08)';
          e.currentTarget.style.borderColor = 'var(--orange, #f97316)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '';
          e.currentTarget.style.borderColor = 'var(--line, #e5e7eb)';
        }}
      >
        {/* Card Thumbnail / Featured Proof */}
        {featuredImage && (
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '185px',
              backgroundColor: '#fff5ea',
              borderBottom: '1px solid #e9e9e9',
              overflow: 'hidden'
            }}
          >
            <Image
              src={featuredImage}
              alt={clampAlt(featuredAlt, `${title} verified SEO and marketing case study`)}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: 'cover', objectPosition: 'top center' }}
            />
            {displayProofCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  backdropFilter: 'blur(4px)',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                  fontWeight: 650,
                  padding: '4px 10px',
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
                {displayProofCount} {displayProofCount === 1 ? 'Proof' : 'Proofs'}
              </span>
            )}
          </div>
        )}

        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {/* Top Meta: Category + Client */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', gap: '8px' }}>
            <span
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--orange-dark, #F97316)',
                background: 'var(--orange-soft, #fff5ea)',
                padding: '4px 9px',
                borderRadius: '6px'
              }}
            >
              {category}
            </span>
            {client && (
              <span style={{ fontSize: '0.78rem', color: '#6b7280', fontWeight: 600 }}>
                {client}
              </span>
            )}
          </div>

          {/* Clean, Prominent Title */}
          <h3 style={{ margin: '0 0 14px', fontSize: '1.18rem', lineHeight: 1.35, fontWeight: 750, color: 'var(--ink, #111827)' }}>
            {title}
          </h3>

          {/* Concise Bullet Points */}
          <div style={{ margin: '0 0 18px', flexGrow: 1 }}>
            <ul
              style={{
                margin: 0,
                paddingLeft: '18px',
                color: 'var(--muted, #626262)',
                fontSize: '0.86rem',
                lineHeight: 1.6,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
            >
              {metrics && metrics.length > 0 ? (
                metrics.slice(0, 3).map((m, i) => (
                  <li key={i}>
                    <strong style={{ color: 'var(--ink, #171717)' }}>{m.value}</strong> {m.label}
                  </li>
                ))
              ) : result ? (
                <li>{result}</li>
              ) : (
                <li>Click to view sequential case study and verified proof gallery</li>
              )}
            </ul>
          </div>

          {/* Footer Link with Proof Count */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.84rem',
              fontWeight: 650,
              color: 'var(--orange-dark, #F97316)',
              paddingTop: '12px',
              borderTop: '1px solid var(--line, #f3f4f6)'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>View case study &amp; proof</span>
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {slug && (
                <Link
                  href={`/projects/${slug}`}
                  onClick={(e) => e.stopPropagation()}
                  style={{ fontSize: '0.78rem', color: 'var(--ink, #171717)', textDecoration: 'underline', fontWeight: 600 }}
                >
                  Full Page
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Case Study Details Modal with Interactive Carousel */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="projectModalOverlay"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="projectModalContainer"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="modalCloseBtn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="projectModalBookSpread modalBookMotionEnter">
              {/* Left Page: Case Study Overview, Metrics & CTA */}
              <div className="projectModalBookLeft">
                {/* Unique Animated Growth Graphic Accent */}
                <div className="modalUniqueGraphic" aria-hidden="true">
                  <svg viewBox="0 0 360 54" width="100%" height="54" fill="none" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={`grad-${slug || 'proj'}`} x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#F97316" stopOpacity="0.15" />
                        <stop offset="60%" stopColor="#F97316" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#F97316" stopOpacity="0.95" />
                      </linearGradient>
                    </defs>
                    <path d="M4 44 C 58 42, 92 31, 148 33 C 204 35, 244 16, 356 8" stroke={`url(#grad-${slug || 'proj'})`} strokeWidth="2.4" strokeLinecap="round" className="modalGraphLine" />
                    <circle cx="92" cy="35" r="3.5" fill="#F97316" className="modalGraphNode modalNode1" />
                    <circle cx="204" cy="31" r="4" fill="#F97316" className="modalGraphNode modalNode2" />
                    <circle cx="356" cy="8" r="4.5" fill="#F97316" className="modalGraphNode modalNode3" />
                  </svg>
                  <span className="modalGraphicBadge">{category} • Verified Growth Trajectory</span>
                </div>

                <div className="modalMetaRow">
                  <span className="modalCategoryPill">
                    {category}
                  </span>
                  {client && (
                    <span className="modalClientText">
                      Client: {client}
                    </span>
                  )}
                  {timeline && (
                    <span className="modalTimelineText">
                      • {timeline}
                    </span>
                  )}
                </div>

                <h2 id="project-modal-title" className="modalTitleText">
                  {title}
                </h2>

                {metrics && metrics.length > 0 && (
                  <div className="modalBentoBar">
                    {metrics.map((m, i) => (
                      <div key={i} className="modalBentoCell">
                        <div className="modalMetricValue">
                          {m.value}
                        </div>
                        <div className="modalMetricLabel">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="modalStrategySection">
                  <h4 className="modalStrategyHeading">
                    {/<[a-z][\s\S]*>/i.test(description)
                      ? 'Comprehensive Case Study & Technical Methodology'
                      : 'Project Overview & Strategy'}
                  </h4>
                  {slug && (
                    <div style={{ marginTop: 12 }}>
                      <Link href={`/projects/${slug}`} className="btn btnPrimary" onClick={() => setIsOpen(false)}>
                        Read Full Case Study
                      </Link>
                    </div>
                  )}
                </div>

                {/* Category & Topic Tags */}
                {tags && tags.length > 0 && (
                  <div className="modalTagPillList" style={{ marginTop: 14 }}>
                    {tags.map((tag, i) => (
                      <span key={i} className="modalTagPill">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer Actions Inside Left Page */}
                <div className="modalFooterActions" style={{ marginTop: 'auto', paddingTop: 14 }}>
                  <Link
                    href="/contact"
                    className="modalPrimaryBtn"
                    onClick={() => setIsOpen(false)}
                  >
                    <span>Discuss a similar project</span>
                  </Link>
                  <button
                    type="button"
                    className="modalSecondaryBtn"
                    onClick={() => setIsOpen(false)}
                  >
                    Close
                  </button>
                </div>

              </div>

              <div className="openBookCenterSpine" aria-hidden="true" />

              {/* Right Page: Interactive Proof Gallery */}
              <div className="projectModalBookRight">
                {allScreenshots.length > 0 && (
                  <div className="modalProofSection">
                    <div className="modalProofHeader">
                      <h4 className="modalProofHeading">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--orange, #f97316)" strokeWidth="2.5">
                          <polyline points="9 11 12 14 22 4" />
                          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                        </svg>
                        Verified Performance &amp; Proof Gallery
                      </h4>
                      <span className="modalProofHint">Scroll or click to browse</span>
                    </div>

                    <div ref={viewerRef} className="modalCarouselViewer">
                  {/* Sequence Counter Pill */}
                  <div className="carouselCounterPill">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span>Proof {activeSlide + 1} of {totalSlides}</span>
                  </div>

                  {/* Previous Button (Before) */}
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

                  {/* Main Slide Image */}
                  <div
                    key={activeSlide}
                    className="carouselSlideBox modalSlideMotion"
                    onClick={() => setLightboxIndex(activeSlide)}
                    title="Click to view full size"
                  >
                    <Image
                      src={currentScreenshot.url}
                      alt={clampAlt(currentScreenshot.caption, `${title} proof`)}
                      fill
                      sizes="(max-width: 768px) 100vw, 860px"
                      priority={activeSlide === 0}
                      style={{ objectFit: 'contain' }}
                    />
                  </div>

                  {/* Next Button (After) */}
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

                  {/* Expand Lightbox Button */}
                  <button
                    type="button"
                    className="carouselExpandBtn"
                    onClick={() => setLightboxIndex(activeSlide)}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="15 3 21 3 21 9" />
                      <polyline points="9 21 3 21 3 15" />
                      <line x1="21" y1="3" x2="14" y2="10" />
                      <line x1="3" y1="21" x2="10" y2="14" />
                    </svg>
                    <span>Full Screen</span>
                  </button>
                </div>

                {/* Formatted Caption Bar */}
                <div className="carouselCaptionBar">
                  <span>{currentScreenshot.caption}</span>
                  {totalSlides > 1 && (
                    <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        style={{
                          background: 'var(--surface, #ffffff)',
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
                          border: '1px solid var(--orange, #f97316)',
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

                {/* Interactive Thumbnail Filmstrip (Hidden Scrollbar + Wheel Support) */}
                {totalSlides > 1 && (
                  <div
                    ref={filmstripRef}
                    className="carouselFilmstrip"
                  >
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
                          alt={clampAlt(item.caption, `${title} thumbnail`)}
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
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox with Before/After (Previous/Next) Navigation */}
      {lightboxScreenshot && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="lightboxOverlay"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Bar: Counter + Close */}
          <div className="lightboxTopBar" onClick={(e) => e.stopPropagation()}>
            <div className="lightboxCounter">
              Proof {lightboxIndex + 1} of {totalSlides}
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 650, color: '#e9e9e9', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{title}</span>
            </div>
            <button
              onClick={() => setLightboxIndex(null)}
              aria-label="Close preview"
              className="lightboxCloseBtn"
            >
              <span>✕ Close Preview (Esc)</span>
            </button>
          </div>

          {/* Main Display Area with Before & After Arrows */}
          <div className="lightboxMainArea" onClick={(e) => e.stopPropagation()}>
            {/* Previous Arrow */}
            {totalSlides > 1 && (
              <button
                type="button"
                aria-label="Previous image (ArrowLeft)"
                className="lightboxNavBtn lightboxNavPrev"
                onClick={handlePrevLightbox}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}

            {/* Central High-Res Image */}
            <div className="lightboxImgBox">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxScreenshot.url}
                alt={clampAlt(lightboxScreenshot.caption, `${title} full proof`)}
                style={{
                  maxWidth: '88vw',
                  maxHeight: '70vh',
                  objectFit: 'contain',
                  borderRadius: '10px',
                  boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
                  border: '1px solid rgba(255, 255, 255, 0.12)'
                }}
              />
            </div>

            {/* Next Arrow */}
            {totalSlides > 1 && (
              <button
                type="button"
                aria-label="Next image (ArrowRight)"
                className="lightboxNavBtn lightboxNavNext"
                onClick={handleNextLightbox}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            )}
          </div>

          {/* Bottom Bar: Caption + Filmstrip */}
          <div className="lightboxBottomBar" onClick={(e) => e.stopPropagation()}>
            <p className="lightboxCaptionText">
              {lightboxScreenshot.caption}
            </p>

            {totalSlides > 1 && (
              <div className="lightboxFilmstrip">
                {allScreenshots.map((item, idx) => (
                  <div
                    key={idx}
                    className={`lightboxThumb ${lightboxIndex === idx ? 'active' : ''}`}
                    onClick={() => setLightboxIndex(idx)}
                    title={`Go to proof ${idx + 1}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.url}
                      alt={clampAlt(item.caption, `${title} thumbnail`)}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
