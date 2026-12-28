'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

export interface KeywordRankingItem {
  domain: string;
  name: string;
  industry: string;
  category: 'Local SEO' | 'E-Commerce' | 'B2B SEO' | 'Legal & Healthcare';
  market: string;
  flag: string;
  keywords: {
    term: string;
    position: string;
    intent: 'Commercial' | 'Local Intent' | 'AEO / Informational' | 'Transactional';
  }[];
  highlight: string;
  url?: string;
}

export const rankingData: KeywordRankingItem[] = [
  {
    domain: 'elitebathsolutions.biz',
    name: 'Elite Bath Solutions',
    industry: 'Home Remodeling & Contracting',
    category: 'Local SEO',
    market: 'Woodstock & Cartersville, GA, USA',
    flag: 'ðŸ‡ºðŸ‡¸',
    highlight: 'Dominating high-ticket local bathroom remodeling search queries in competitive Georgia markets.',
    keywords: [
      { term: 'Best Bathroom Remodeler', position: 'Top 3', intent: 'Commercial' },
      { term: 'Best Bathroom Remodeler in Woodstock', position: '#1 Rank', intent: 'Local Intent' },
      { term: 'Best Bathroom Remodeler in Cartersville', position: '#1 Rank', intent: 'Local Intent' }
    ]
  },
  {
    domain: 'sonylaw.com',
    name: 'Sony Law Solicitors',
    industry: 'Legal Services & Immigration Law',
    category: 'Legal & Healthcare',
    market: 'St Albans, Hertfordshire, UK',
    flag: 'ðŸ‡¬ðŸ‡§',
    highlight: 'Capturing qualified client retainers for immigration and asylum cases in Hertfordshire.',
    keywords: [
      { term: 'Best Immigration Solicitors in St Albans', position: '#1 Rank', intent: 'Local Intent' },
      { term: 'Best Asylum Solicitors in St Albans', position: '#1 Rank', intent: 'Local Intent' },
      { term: 'UK Immigration & Asylum Solicitor', position: 'Top 3', intent: 'Commercial' }
    ]
  },
  {
    domain: 'huntcustomcargo.com',
    name: "Hunt's Custom Cargo",
    industry: 'Manufacturing & Enclosed Trailers',
    category: 'Local SEO',
    market: 'Douglas, GA & Nationwide USA',
    flag: 'ðŸ‡ºðŸ‡¸',
    highlight: '1,200+ Top 10 rankings on Google, ranking #1 above competitor discussions with AI Overview citations.',
    keywords: [
      { term: 'Best Enclosed Trailer Manufacturers in Douglas GA', position: '#1 Rank', intent: 'Local Intent' },
      { term: 'Custom Enclosed Cargo Trailers', position: 'Top 3', intent: 'Commercial' },
      { term: 'How Much Do Food Trailers Cost', position: 'AEO #1', intent: 'AEO / Informational' }
    ]
  },
  {
    domain: 'admeth.com',
    name: 'Admeth Industrial Engineering',
    industry: 'B2B Heavy Engineering & Equipment',
    category: 'B2B SEO',
    market: 'Singapore & Southeast Asia',
    flag: 'ðŸ‡¸ðŸ‡¬',
    highlight: 'High-value enterprise B2B engineering keywords connecting industrial buyers with precision equipment.',
    keywords: [
      { term: 'Heat Exchanger Singapore', position: 'Top 3', intent: 'Commercial' },
      { term: 'Shell and Tube Heat Exchangers', position: 'Top 5', intent: 'Commercial' },
      { term: 'Industrial Heat Exchanger Supplier', position: 'Top 3', intent: 'Commercial' }
    ]
  },
  {
    domain: 'alcare.sg',
    name: 'Alcare Supplies',
    industry: 'Medical & First Aid Wholesale',
    category: 'E-Commerce',
    market: 'Singapore Nationwide',
    flag: 'ðŸ‡¸ðŸ‡¬',
    highlight: 'Wholesale B2B and retail medical supply search dominance capturing direct corporate orders.',
    keywords: [
      { term: 'Wholesale First Aid Supplies', position: 'Top 3', intent: 'Commercial' },
      { term: 'Buy First Aid Box', position: 'Top 3', intent: 'Transactional' },
      { term: 'Emergency Medical Supplies Singapore', position: 'Top 3', intent: 'Commercial' }
    ]
  },
  {
    domain: 'ubizfloral.com',
    name: 'Ubiz Floral & Decor',
    industry: 'Event, Wedding & Floral Decor',
    category: 'E-Commerce',
    market: 'United States & Global E-Commerce',
    flag: 'ðŸ‡ºðŸ‡¸',
    highlight: 'Capturing both transactional wedding decor purchases and conversational AEO sizing queries.',
    keywords: [
      { term: 'Wedding Candelabras Centerpieces', position: 'Top 3', intent: 'Transactional' },
      { term: 'What Candelabra Size Works Best for Wedding Tables', position: 'AEO #1', intent: 'AEO / Informational' },
      { term: 'Best Artificial Plants and Grass', position: 'Top 5', intent: 'Commercial' }
    ]
  },
  {
    domain: 'blackmagictan.com.au',
    name: 'Black Magic Tan Australia',
    industry: 'Beauty & Salon Equipment',
    category: 'E-Commerce',
    market: 'Australia Nationwide',
    flag: 'ðŸ‡¦ðŸ‡º',
    highlight: 'Earned featured product citation inside Google AI Overviews and #1 Local Pack positioning.',
    keywords: [
      { term: 'Best Spray Tan Gun in Australia', position: 'AI Overview', intent: 'Commercial' },
      { term: 'Best Bridal Tans in Australia', position: '#1 Pack', intent: 'Local Intent' },
      { term: 'Professional Spray Tan Solution', position: 'Top 3', intent: 'Commercial' }
    ]
  },
  {
    domain: 'premierhomehealth.com',
    name: 'Premier Home Health Care',
    industry: 'Home Healthcare & Patient Support',
    category: 'Legal & Healthcare',
    market: 'Local Healthcare Service Area',
    flag: 'ðŸ¥',
    highlight: 'High-trust healthcare queries delivering patient inquiries and family caregiver contacts.',
    keywords: [
      { term: 'Best Home Health Care Service', position: 'Top 3', intent: 'Commercial' },
      { term: 'In-Home Nursing Care Provider', position: 'Top 3', intent: 'Commercial' },
      { term: 'Private Senior Home Care', position: 'Top 3', intent: 'Commercial' }
    ]
  },
  {
    domain: 'visionrentacar.gr',
    name: 'Vision Rent a Car Mykonos',
    industry: 'Tourist Vehicle Rental & Fleet',
    category: 'Local SEO',
    market: 'Ornos, Mykonos, Greece',
    flag: 'ðŸ‡¬ðŸ‡·',
    highlight: 'Captured 878 high-ticket tourist vehicle bookings through Google 3-Pack and Maps search dominance.',
    keywords: [
      { term: 'Car Rental Agency in Ornos', position: '#1 Pack', intent: 'Local Intent' },
      { term: 'Rent a Car Mykonos Greece', position: 'Top 3', intent: 'Commercial' },
      { term: 'Car Rental Ornos Beach', position: '#1 Rank', intent: 'Local Intent' }
    ]
  }
];

const categoryTabs = ['All', 'Local SEO', 'E-Commerce', 'B2B SEO', 'Legal & Healthcare'] as const;

export function KeywordRankingsShowcase() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Local SEO', 'E-Commerce', 'B2B SEO', 'Legal & Healthcare'];

  const filtered = useMemo(() => {
    const list = activeCategory === 'All' ? rankingData : rankingData.filter((item) => item.category === activeCategory);
    return list.length > 1 && list.length % 2 === 1 ? list.slice(0, -1) : list;
  }, [activeCategory]);

  return (
    <section className="section sectionSoft">
      <div className="container">
        <div className="center" style={{ maxWidth: 720, margin: '0 auto 32px' }}>
          <span className="eyebrow">Verified Search Rankings</span>
          <h2>Client Keyword Rankings &amp; AI Overview Wins</h2>
          <p className="lead">
            A snapshot of Page 1 rankings, local map-pack #1s, and AI Overview citations across client campaigns.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginBottom: 32 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={activeCategory === cat ? 'btn btnPrimary' : 'btn btnSecondary'}
              style={{ padding: '8px 16px', fontSize: '0.9rem', cursor: 'pointer' }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid2" style={{ gap: 24, alignItems: 'stretch' }}>
          {filtered.map((item) => (
            <article
              key={item.domain}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
                background: 'var(--surface, #ffffff)'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
                  <span className="tag">{item.category}</span>
                  <span style={{ fontSize: '0.85rem', opacity: 0.75 }}>{item.market}</span>
                </div>
                <h3 style={{ margin: '0 0 6px', fontSize: '1.2rem' }}>{item.name}</h3>
                <p style={{ margin: '0 0 14px', fontSize: '0.92rem', opacity: 0.8 }}>{item.highlight}</p>

                <div style={{ border: '1px solid var(--line, #e9e9e9)', borderRadius: 10, overflow: 'hidden' }}>
                  {item.keywords.map((kw, idx) => (
                    <div
                      key={kw.term}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        padding: '10px 14px',
                        backgroundColor: idx % 2 === 0 ? 'var(--surface-soft, #fafafa)' : 'var(--surface, #ffffff)',
                        borderTop: idx === 0 ? 'none' : '1px solid var(--line, #e9e9e9)',
                        fontSize: '0.88rem'
                      }}
                    >
                      <span style={{ fontWeight: 500 }}>{kw.term}</span>
                      <span
                        style={{
                          flexShrink: 0,
                          background: '#fff5ea',
                          color: '#F97316',
                          border: '1px solid #ffd9b5',
                          padding: '2px 8px',
                          borderRadius: 6,
                          fontSize: '0.8rem',
                          fontWeight: 600
                        }}
                      >
                        {kw.position}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
