import type { Metadata } from 'next';
import Link from 'next/link';
import { CTA } from '@/components/CTA';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Industries We Serve | Muyeed Sifat — AI SEO, Google Ads & Meta Ads',
  description:
    'Explore the industries Muyeed Sifat has helped grow with AI SEO, Local SEO, Google Ads, Meta Ads, and WordPress development, with direct links to verified portfolio case studies.',
  path: '/industries'
});

const industries = [
  {
    name: 'E-Commerce & Retail',
    tag: 'AI SEO • Meta Ads',
    summary:
      'Scaling online stores with technical faceted-navigation SEO, product schema, AEO buying guides, and high-ROAS Meta Ads creative testing.',
    projects: [
      { title: 'Tennis Equipment Dominance – E-Commerce Scaling', slug: 'tennis-equipment-ecommerce-seo' },
      { title: 'Black Magic Tan Australia – AEO & AI Overviews', slug: 'black-magic-tan-australia-aeo' },
      { title: 'Shopify Sleep Brand – Bilingual E-Commerce SEO', slug: 'shopify-sleep-brand-seo' },
      { title: 'Ubiz Floral & Decor – Wedding Decor E-Commerce', slug: 'ubizfloral-wedding-candelabras-aeo-seo' },
      { title: 'Jersey Pickle LLC – Local Search & Retail', slug: 'jersey-pickle-local-seo' },
      { title: 'Meta Ads Creative Testing & Retargeting Funnel', slug: 'meta-ads-creative-testing-funnel' }
    ]
  },
  {
    name: 'Healthcare & Wellness',
    tag: 'Local SEO • AEO & GEO',
    summary:
      'Helping clinics, mobile labs, and wholesale medical suppliers capture high-intent local patient searches and trusted AI Overview citations.',
    projects: [
      { title: 'US Mobile Lab – In-Home Healthcare SEO', slug: 'us-mobile-lab-local-seo' },
      { title: 'Mental Health Counseling Practice – Healthcare AEO & GEO', slug: 'mental-health-counseling-aeo-geo' },
      { title: 'Alcare Supplies – Wholesale Medical & First Aid SEO', slug: 'alcare-singapore-wholesale-first-aid-seo' }
    ]
  },
  {
    name: 'Home Services & Construction',
    tag: 'Local SEO • Lead Gen',
    summary:
      'Driving emergency service calls, contractor inquiries, and local map-pack dominance for remodeling, paving, and repair businesses.',
    projects: [
      { title: 'CA Garage Doors – Emergency Service Lead Acceleration', slug: 'ca-garage-doors-local-seo' },
      { title: 'County Asphalt – Construction & Paving Inquiries', slug: 'county-asphalt-construction-seo' },
      { title: 'Elite Bath Solutions – Bathroom Remodeling Dominance', slug: 'elite-bath-solutions-bathroom-remodeling-seo' }
    ]
  },
  {
    name: 'Industrial & Manufacturing',
    tag: 'B2B SEO • AI Overviews',
    summary:
      'Bypassing aggregators and directories so direct manufacturers and B2B industrial suppliers win high-ticket procurement inquiries.',
    projects: [
      { title: "Hunt's Custom Cargo – AI SEO, AEO & GEO Growth", slug: 'hunt-custom-cargo-seo-aeo-geo' },
      { title: 'Admeth Industrial – B2B Heat Exchanger Search Dominance', slug: 'admeth-singapore-industrial-heat-exchangers-seo' }
    ]
  },
  {
    name: 'Legal & Professional Services',
    tag: 'Local SEO • WordPress',
    summary:
      'Building search authority, Core Web Vitals speed, and high-converting landing pages for law firms and professional service providers.',
    projects: [
      { title: 'Sony Law Solicitors – UK Immigration & Asylum Authority', slug: 'sony-law-solicitors-uk-immigration-seo' },
      { title: 'WordPress High-Conversion Landing Page & Speed', slug: 'wordpress-speed-conversion-rebuild' }
    ]
  },
  {
    name: 'Travel, Hospitality & Local Services',
    tag: 'Local SEO • Bookings',
    summary:
      'Capturing seasonal tourist bookings and high-intent local repair customers through Google Maps and localized search strategies.',
    projects: [
      { title: 'Vision Rent a Car Mykonos – Tourist Vehicle Bookings', slug: 'vision-rent-a-car-mykonos' },
      { title: 'Tech Force PR – High-Intent Repair Lead Generation', slug: 'tech-force-pr-local-seo' }
    ]
  },
  {
    name: 'B2B SaaS & Niche Brands',
    tag: 'Google Ads • Topical Authority',
    summary:
      'Restructuring search campaigns for qualified pipeline and scaling niche content ecosystems with long-term topical authority.',
    projects: [
      { title: 'Search Campaign Restructure & Intent Alignment', slug: 'google-ads-search-campaign-restructure' },
      { title: 'Cichlidon.co.il – 18-Month Topical Authority Scaling', slug: 'cichlidon-aquarium-seo' },
      { title: 'Lunarnco.com – Turnaround Organic Search Optimization', slug: 'lunarnco-organic-growth-seo' }
    ]
  }
];

export default function IndustriesPage() {
  return (
    <>
      <section className="pageHero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Industries' }]} />
          <span className="eyebrow">Industries Served</span>
          <h1>Proven Growth Across Diverse Industries</h1>
          <p className="lead">
            From e-commerce and healthcare to industrial manufacturing and local services, explore the industries I&apos;ve helped scale with AI SEO, Google Ads, Meta Ads, and WordPress.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid3" style={{ alignItems: 'stretch' }}>
            {industries.map((industry) => (
              <article
                key={industry.name}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 18,
                  overflow: 'hidden',
                  wordBreak: 'break-word',
                  minWidth: 0
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <span className="tag">{industry.tag}</span>
                  <h2 style={{ marginTop: 14, marginBottom: 10, fontSize: '1.3rem', lineHeight: 1.3 }}>
                    {industry.name}
                  </h2>
                  <p style={{ marginBottom: 16, fontSize: '0.95rem', lineHeight: 1.55 }}>
                    {industry.summary}
                  </p>
                  <div
                    style={{
                      border: '1px solid rgba(0, 0, 0, 0.08)',
                      borderRadius: 10,
                      overflow: 'hidden'
                    }}
                  >
                    {industry.projects.map((project, idx) => (
                      <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          padding: '10px 12px',
                          backgroundColor: idx % 2 === 0 ? '#f8fafc' : '#ffffff',
                          textDecoration: 'none',
                          color: 'inherit',
                          fontSize: '0.88rem',
                          fontWeight: 500,
                          lineHeight: 1.35,
                          borderTop: idx === 0 ? 'none' : '1px solid rgba(0, 0, 0, 0.06)'
                        }}
                      >
                        <span style={{ minWidth: 0 }}>{project.title}</span>
                        <span aria-hidden="true" style={{ flexShrink: 0, opacity: 0.6 }}>→</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <Link className="btn btnSecondary" href="/projects">
                    View All Projects
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
