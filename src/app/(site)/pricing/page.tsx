import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CallScheduler } from '@/components/CallScheduler';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { PricingShowcase } from '@/components/PricingShowcase';
import { faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Transparent Pricing ($50 / ৳5,000+) | Muyeed Sifat Dhaka',
  description: 'Clear USD & BDT starting pricing for AI SEO, Local SEO, Google Ads, Meta Ads & WordPress starting from $50 (5,000 BDT). View plans now!',
  path: '/pricing',
});

const pricingFaqs = [
  {
    question: 'What is included in the $50 / 5,000 BDT starter package?',
    answer: 'It covers a comprehensive one-time audit of your website SEO, AI search readiness (llms.txt & schema), Core Web Vitals, or ad account wasted spend, delivered with a prioritized 30-day fix roadmap.',
  },
  {
    question: 'Can Bangladeshi clients pay in BDT via bKash, Nagad, or bank transfer?',
    answer: 'Yes. Local businesses in Dhaka and across Bangladesh can pay in BDT via bKash, Nagad, or local bank transfer, while international clients can pay via direct invoice, Wise, Payoneer, Upwork, or Fiverr.',
  },
  {
    question: 'Are there long-term lock-in contracts?',
    answer: 'No. Monthly retainers run month-to-month with transparent Search Console, GA4, and conversion reporting.',
  },
];

export default function PricingPage() {
  const catalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Muyeed Sifat Digital Marketing & Web Development Pricing',
    url: absoluteUrl('/pricing'),
    provider: { '@type': 'Person', name: siteConfig.fullName, url: absoluteUrl('/') },
    itemListElement: [
      { '@type': 'Offer', name: 'Starter SEO, Ads or Speed Audit', price: '50', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'AI SEO, AEO & GEO Growth', price: '150', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Local SEO & GBP Optimization', price: '100', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Google, Meta & TikTok Ads Management', price: '200', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'WordPress Build & Speed Engineering', price: '50', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Social Media Management', price: '50', priceCurrency: 'USD' },
    ],
  };

  return (
    <>
      <JsonLd data={catalogSchema} />
      <JsonLd data={faqSchema(pricingFaqs)} />

      <section className="pageHero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]} />
          <span className="eyebrow">Transparent Pricing • Starting at $50 / ৳5,000</span>
          <h1>Clear Packages for Dhaka &amp; Global Growth</h1>
          <p className="lead">
            Start small with a $50 (৳5,000) diagnostic audit or scale with full-funnel <Link href="/services" style={{ textDecoration: 'underline', color: 'var(--orange-dark)' }}>AI SEO, Website SEO, Paid Ads, and WordPress services</Link>. Switch between USD and BDT anytime.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <PricingShowcase />
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <CallScheduler compact />
        </div>
      </section>

      <FAQ title="Pricing & Engagement FAQs" faqs={pricingFaqs} />
      <CTA />
    </>
  );
}
