import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CallScheduler } from '@/components/CallScheduler';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { ProjectCard } from '@/components/ProjectCard';
import { projects } from '@/data/projects';
import { faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Digital Marketer in Dhaka | AI SEO, Ads & Growth | Muyeed',
  description: 'Hire Muyeed Sifat, a verified Digital Marketer in Dhaka for AI SEO, Local SEO, Google Ads & Meta Ads. Plans from $50 / ৳5,000. Book a free call!',
  path: '/digital-marketer-dhaka',
  bnPath: '/bn',
});

const faqs = [
  {
    question: 'Why work with a dedicated Digital Marketer in Dhaka instead of a large agency?',
    answer: 'With a senior specialist in Dhaka, your strategy and execution are handled directly without junior account hand-offs, inflated retainers, or slow turnaround times.',
  },
  {
    question: 'What digital marketing services do you provide for Dhaka and Bangladesh businesses?',
    answer: 'I deliver AI SEO (Google Search, AI Overviews, ChatGPT/Perplexity), Local SEO & Google Business Profile ranking, Google Ads, Meta Ads, TikTok Ads, and organic social media growth.',
  },
  {
    question: 'What is the starting cost for hiring a Digital Marketer in Dhaka?',
    answer: 'Diagnostic audits, Social Media Management, and WordPress builds start at 5,000 BDT ($50), Local SEO starts at 10,000 BDT ($100/mo), and full AI SEO, AEO & GEO retainers start at 15,000 BDT ($150/mo).',
  },
  {
    question: 'Do you also handle the website or landing page fixes needed for conversions?',
    answer: 'Yes. As both a Digital Marketer and Web Developer in Dhaka, I fix WordPress speed, tracking pixels, schema markup, and landing page conversion bottlenecks directly.',
  },
];

export default function DigitalMarketerDhakaPage() {
  const localSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Muyeed Sifat — Digital Marketer in Dhaka',
    url: absoluteUrl('/digital-marketer-dhaka'),
    telephone: siteConfig.whatsappNumber,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '50 Nawab Katra Nimtoli Ln',
      addressLocality: 'Dhaka',
      postalCode: '1000',
      addressCountry: 'BD',
    },
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: 23.7225594, longitude: 90.4012362 },
        geoRadius: '30000',
      },
      { '@type': 'City', name: 'Dhaka' },
      { '@type': 'Country', name: 'Bangladesh' },
    ],
    priceRange: '৳5,000 - ৳30,000+',
  };

  const featured = projects.slice(0, 3);

  return (
    <>
      <JsonLd data={localSchema} />
      <JsonLd data={faqSchema(faqs)} />

      <section className="pageHero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Bangladesh', href: '/locations/global-remote' },
              { label: 'Digital Marketer Dhaka' },
            ]}
          />
          <span className="eyebrow">Dhaka, Bangladesh • Verified Google Business Profile</span>
          <h1>Digital Marketer in Dhaka for AI SEO, Paid Ads &amp; Qualified Leads</h1>
          <p className="lead">
            Helping Dhaka businesses and global founders turn search engines, Google Maps, Meta Ads, and AI answer engines into predictable revenue without agency bloat.
          </p>
          <div className="btnRow" style={{ marginTop: 22 }}>
            <Link href="/contact#schedule" className="btn btnPrimary">Book Free 30-Min Call</Link>
            <Link href="/services" className="btn btnSecondary">Explore SEO Services</Link>
            <Link href="/pricing" className="btn btnSecondary">View Pricing ($50 / ৳5,000+)</Link>
            <Link href="/web-developer-dhaka" className="btn btnSecondary">Need Web Development in Dhaka?</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid3" style={{ gap: 20 }}>
            <article className="card">
              <span className="tag">01 • Organic &amp; AI Search</span>
              <h3>AI SEO, AEO &amp; Local SEO Dhaka</h3>
              <p>Rank in Google Search, Dhaka Map Pack, AI Overviews, and ChatGPT with technical SEO, clean JSON-LD schema, llms.txt, and GBP optimization.</p>
              <Link href="/services/ai-seo" className="btn btnSecondary">Explore AI SEO</Link>
            </article>
            <article className="card">
              <span className="tag">02 • High-Intent Paid Media</span>
              <h3>Google, Meta &amp; TikTok Ads</h3>
              <p>Server-side conversion tracking, bKash/WhatsApp/lead-form funnels, negative keyword hygiene, and creative split testing built for BDT &amp; USD ROI.</p>
              <Link href="/services/ppc-marketing" className="btn btnSecondary">Explore Paid Ads</Link>
            </article>
            <article className="card">
              <span className="tag">03 • Conversion Engineering</span>
              <h3>Speed &amp; Landing Page Alignment</h3>
              <p>Fast WordPress landing pages and Core Web Vitals optimization so paid clicks and organic visitors convert into calls and WhatsApp inquiries.</p>
              <Link href="/web-developer-dhaka" className="btn btnSecondary">Web Developer Dhaka</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <span className="eyebrow">Verified Results</span>
          <h2>Case Studies Backed by GSC, GA4 &amp; GBP Proof</h2>
          <div className="grid3" style={{ marginTop: 24 }}>
            {featured.map((p, idx) => (
              <ProjectCard
                key={p.slug}
                slug={p.slug}
                title={p.title}
                category={p.category}
                client={p.client}
                timeline={p.timeline}
                metrics={p.metrics}
                featuredImage={p.featuredImage}
                featuredAlt={p.featuredAlt}
                proofCount={p.screenshots?.length || 0}
                description=""
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <CallScheduler compact />
        </div>
      </section>

      <FAQ title="Digital Marketer Dhaka FAQs" faqs={faqs} />
      <CTA />
    </>
  );
}
