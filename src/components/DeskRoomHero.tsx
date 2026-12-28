'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface OrbitItem {
  id: string;
  label: string;
  kind: 'Project' | 'Service' | 'Contact';
  headline: string;
  metric: string;
  cta: string;
  href: string;
  angle: number;
}

const ORBIT_ITEMS: OrbitItem[] = [
  {
    id: 'project',
    label: 'Project',
    kind: 'Project',
    headline: '21 Verified Case Studies',
    metric: '+570% Organic Clicks & $91.2K Sales',
    cta: 'View Projects',
    href: '/projects',
    angle: 0,
  },
  {
    id: 'seo',
    label: 'SEO',
    kind: 'Service',
    headline: 'AI SEO, AEO & GEO',
    metric: 'Rank in Google, AI Overviews & ChatGPT',
    cta: 'Explore SEO',
    href: '/services/ai-seo',
    angle: 60,
  },
  {
    id: 'ppc',
    label: 'PPC',
    kind: 'Service',
    headline: 'Google, Meta & TikTok Ads',
    metric: 'High-Intent Search & ROAS Funnels',
    cta: 'Explore PPC',
    href: '/services/ppc-marketing',
    angle: 120,
  },
  {
    id: 'web-dev',
    label: 'Web Dev',
    kind: 'Service',
    headline: 'WordPress & Speed Engineering',
    metric: 'Core Web Vitals & High-Conversion UX',
    cta: 'View Web Dev',
    href: '/services/wordpress-development',
    angle: 180,
  },
  {
    id: 'social',
    label: 'Social Media',
    kind: 'Service',
    headline: 'Organic Social & Community',
    metric: 'LinkedIn, Reddit, Meta & YouTube',
    cta: 'See Social Media',
    href: '/services/social-media-management',
    angle: 240,
  },
  {
    id: 'contact',
    label: 'Free Audit',
    kind: 'Contact',
    headline: 'Book a Free Strategy Call',
    metric: 'Get a Custom 2026 Growth Roadmap',
    cta: 'Contact Muyeed',
    href: '/contact',
    angle: 300,
  },
];

export function DeskRoomHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ORBIT_ITEMS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused]);

  const activeItem = ORBIT_ITEMS[activeIdx];

  return (
    <section className="hero blendedHeroSection">
      <div className="container blendedHeroGrid">
        {/* Left 40%: Clean Editorial Copy */}
        <div className="blendedHeroCopy deskReveal is-revealed">
          <span className="eyebrow">Dhaka Studio • AI SEO • Paid Media • WordPress</span>
          <h1 className="blendedHeroTitle">
            <span className="heroLine1">Muyeed Sifat</span>
            <span className="heroLine2">Digital Marketer &amp; Web Developer</span>
          </h1>
          <p className="lead blendedHeroLead">
            I help businesses grow through AI SEO, Google Ads, and Meta Ads. When your site or landing page needs faster speed and higher conversion, I build the WordPress side too.
          </p>
          <div className="btnRow">
            <Link className="btn btnPrimary" href="/contact">
              Let&apos;s Talk
            </Link>
            <Link className="btn btnSecondary" href="/projects">
              View Projects
            </Link>
          </div>
        </div>

        {/* Right 60%: Blended Room Stage with Transparent Portrait & True Circular Rotating Ring */}
        <div
          className="blendedOrbitStage deskReveal is-revealed"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-label="Interactive showcase of Muyeed Sifat services and projects"
        >
          {/* Ambient Blended Typography Behind Portrait */}
          <div className="blendedBgWordmark" aria-hidden="true">
            <span>GROWTH</span>
            <span>SYSTEMS</span>
          </div>

          {/* True Square-Aspect Rotating Circular Orbit */}
          <div className="orbitCircleArena">
            <div className="orbitRingTrack" aria-hidden="true" />

            {/* Rotating Orbit Nodes */}
            <div className="orbitNodesRotor">
              {ORBIT_ITEMS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const rad = ((item.angle - 90) * Math.PI) / 180;
                const xPct = 50 + 46 * Math.cos(rad);
                const yPct = 50 + 46 * Math.sin(rad);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    className={`orbitCircleNode ${isActive ? 'isOrbitActive' : ''} ${item.kind === 'Contact' ? 'isContactNode' : ''}`}
                    style={{ left: `${xPct}%`, top: `${yPct}%` }}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Transparent Cutout Portrait at Center (No Background Color) */}
            <div className="blendedPortraitCenter">
              <Image
                src="/images/hero-muyeed.webp"
                alt="Muyeed Sifat, Digital Marketer and Web Developer"
                width={500}
                height={625}
                priority
                className="blendedPortraitCutout"
              />
            </div>
          </div>

          {/* Auto-Cycling Spotlight Popup Card Positioned Cleanly Below Orbit */}
          <div className="orbitSpotlightPopup" key={activeItem.id} role="region" aria-live="polite">
            <span className="orbitPopupBadge">{activeItem.kind}</span>
            <strong className="orbitPopupTitle">{activeItem.headline}</strong>
            <span className="orbitPopupMetric">{activeItem.metric}</span>
            <Link href={activeItem.href} className="orbitPopupCta">
              {activeItem.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
