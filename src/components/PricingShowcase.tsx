'use client';

import { useState } from 'react';
import Link from 'next/link';

interface PricingTier {
  badge: string;
  title: string;
  usd: string;
  bdt: string;
  billing: string;
  summary: string;
  features: string[];
  featured?: boolean;
  href: string;
  cta: string;
}

const TIERS: PricingTier[] = [
  {
    badge: 'Entry / Quick Start',
    title: 'Starter SEO, Ads or Speed Audit',
    usd: '$50',
    bdt: '৳5,000',
    billing: 'One-time',
    summary: 'Ideal if you want a full diagnostic, keyword/competitor gap map, or quick technical fix before a monthly retainer.',
    features: [
      'Full GSC, Screaming Frog & Core Web Vitals check',
      'AI SEO / GEO & llms.txt readiness review',
      'Prioritized 30-day action checklist + Loom walkthrough',
      '48-hour delivery with Q&A follow-up',
    ],
    href: '/contact?service=AI%20SEO',
    cta: 'Get Started ($50 / ৳5,000)',
  },
  {
    badge: 'Most Popular • Organic & AI',
    title: 'AI SEO, AEO & GEO Growth',
    usd: '$150',
    bdt: '৳15,000',
    billing: 'per month (starting)',
    summary: 'Full-stack organic growth across Google Search, AI Overviews, ChatGPT, and Perplexity.',
    features: [
      'GSC, GA4, GTM, Bing & Clarity tracking setup',
      'Technical SEO, JSON-LD schema graph & llms.txt',
      'Commercial & informational AEO/GEO content optimization',
      'High-authority link building & monthly revenue reporting',
    ],
    featured: true,
    href: '/contact?service=AI%20SEO',
    cta: 'Start AI SEO Plan',
  },
  {
    badge: 'Local Maps & Leads',
    title: 'Local SEO & Google Maps Growth',
    usd: '$100',
    bdt: '৳10,000',
    billing: 'per month (starting)',
    summary: 'Built for Dhaka and multi-location service businesses competing for Google Maps calls and direction requests.',
    features: [
      'Full Google Business Profile optimization',
      'Weekly profile updates, geo-tagged photos & review strategy',
      'Location landing pages & LocalBusiness schema',
      'NAP consistency & map citation building',
    ],
    href: '/services/local-seo',
    cta: 'Grow Local Leads',
  },
  {
    badge: 'Paid Acquisition',
    title: 'Google, Meta & TikTok Ads',
    usd: '$200',
    bdt: '৳20,000',
    billing: 'per month (starting)',
    summary: 'High-intent search, shopping, and paid social funnels engineered for qualified leads and ROAS.',
    features: [
      'Server-side / Pixel & conversion tracking setup',
      'Keyword, audience & creative split-testing',
      'Negative keyword & wasted spend elimination',
      'Bi-weekly bid, landing page & ROAS optimization',
    ],
    href: '/services/ppc-marketing',
    cta: 'Explore PPC Marketing',
  },
  {
    badge: 'Web & Conversion',
    title: 'WordPress Build & Speed Engineering',
    usd: '$50',
    bdt: '৳5,000',
    billing: 'One-time (starting)',
    summary: 'Fast, mobile-first business websites and high-converting landing pages built for SEO and paid traffic.',
    features: [
      'Custom responsive WordPress / Elementor / Block build',
      'Green Core Web Vitals & clean heading/schema structure',
      'Lead forms, WhatsApp & analytics tracking ready',
      'Staging-first testing with zero downtime',
    ],
    href: '/services/wordpress-development',
    cta: 'Explore WordPress Dev',
  },
  {
    badge: 'Organic Brand Presence',
    title: 'Social Media Management',
    usd: '$50',
    bdt: '৳5,000',
    billing: 'per month (starting)',
    summary: 'Consistent organic authority across Meta, LinkedIn, TikTok, YouTube, Reddit, and Quora.',
    features: [
      'Cross-platform content calendar & copywriting',
      'LinkedIn, Reddit & Quora community positioning',
      'Short-form video / Reels / YouTube SEO alignment',
      'Monthly engagement & referral traffic tracking',
    ],
    href: '/services/social-media-management',
    cta: 'Explore Social Media',
  },
];

export function PricingShowcase() {
  const [currency, setCurrency] = useState<'USD' | 'BDT'>('USD');

  return (
    <div>
      <div className="pricingToggleBar">
        <span className="pricingToggleLabel">Display Currency:</span>
        <div className="postModePills" role="group" aria-label="Currency toggle">
          <button
            type="button"
            onClick={() => setCurrency('USD')}
            className={`postModeBtn ${currency === 'USD' ? 'isActiveMode' : ''}`}
          >
            USD ($)
          </button>
          <button
            type="button"
            onClick={() => setCurrency('BDT')}
            className={`postModeBtn ${currency === 'BDT' ? 'isActiveMode' : ''}`}
          >
            BDT (৳)
          </button>
        </div>
      </div>

      <div className="grid3 pricingGrid">
        {TIERS.map((tier) => (
          <article key={tier.title} className={`card pricingCard ${tier.featured ? 'isFeaturedPricing' : ''}`}>
            <span className="tag">{tier.badge}</span>
            <h2 className="pricingTitle">{tier.title}</h2>
            <div className="pricingAmountRow">
              <strong className="pricingAmount">{currency === 'USD' ? tier.usd : tier.bdt}</strong>
              <span className="pricingBilling">{tier.billing}</span>
            </div>
            <p className="pricingSummary">{tier.summary}</p>
            <ul className="pricingFeatureList">
              {tier.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <Link href={tier.href} className={`btn ${tier.featured ? 'btnPrimary' : 'btnSecondary'}`} style={{ width: '100%' }}>
              {tier.cta}
            </Link>
          </article>
        ))}
      </div>

      <div className="card pricingPaymentNote">
        <strong>Accepted Payment Methods (Global &amp; Bangladesh):</strong>
        <span>
          Direct Invoice (USD/GBP/EUR), Upwork, Fiverr, Payoneer, Wise, Bank Transfer (BD), bKash &amp; Nagad.
        </span>
      </div>
    </div>
  );
}
