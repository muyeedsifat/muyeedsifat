import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CTA } from '@/components/CTA';
import { CallScheduler } from '@/components/CallScheduler';
import { DeskRoomHero } from '@/components/DeskRoomHero';
import { FAQ } from '@/components/FAQ';
import { ServiceCard } from '@/components/ServiceCard';
import { ProjectCard } from '@/components/ProjectCard';
import { KeywordRankingsShowcase } from '@/components/KeywordRankingsShowcase';
import { PricingShowcase } from '@/components/PricingShowcase';
import { JsonLd } from '@/components/JsonLd';
import { projects } from '@/data/projects';
import { faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Muyeed Sifat | Digital Marketer & Web Developer Dhaka',
  description: 'Work with Muyeed Sifat, Digital Marketer & Web Developer in Dhaka for AI SEO, Local SEO, Google Ads, Meta Ads & WordPress. Book a free call!',
  path: '/',
  bnPath: '/bn'
});

const homeFaqs = [
  {
    question: 'Why hire Muyeed Sifat as your Digital Marketer & Web Developer in Dhaka?',
    answer: 'You work directly with one senior specialist across AI SEO, Google Ads, Meta Ads, and WordPress development. There are no agency hand-offs, and technical website fixes ship alongside your marketing campaigns.'
  },
  {
    question: 'How much do digital marketing and WordPress services cost?',
    answer: 'Starter audits and WordPress landing page setups start at $50 (5,000 BDT), while full monthly AI SEO, Local SEO, Paid Ads, and custom WordPress retainers are scoped transparently in both USD and BDT on the Pricing page.'
  },
  {
    question: 'Do you optimize websites for ChatGPT, Perplexity, and Google AI Overviews?',
    answer: 'Yes. Every SEO engagement includes Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO), clean JSON-LD schema graphs, llms.txt implementation, and AI crawler readiness.'
  },
  {
    question: 'Can you work with both Dhaka-based businesses and international clients?',
    answer: 'Yes. Based in Dhaka with a verified Google Business Profile, I serve local Bangladeshi businesses (with BDT/bKash/bank options) as well as founders in the US, UK, Australia, Singapore, and Europe via direct invoice, Upwork, or Fiverr.'
  },
  {
    question: 'How can I test my website before booking a consultation?',
    answer: 'Use the free AI SEO & GEO Checker tool in the navigation bar to inspect your live llms.txt, AI bot access, structured data, and metadata in seconds, or book a 30-minute call directly below.'
  }
];

export default function HomePage() {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.gbpName,
    url: absoluteUrl('/'),
    potentialAction: {
      '@type': 'SearchAction',
      target: `${absoluteUrl('/blog')}?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  const professionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.gbpName,
    url: absoluteUrl('/'),
    image: absoluteUrl('/images/og-social-card.jpg'),
    telephone: siteConfig.whatsappNumber,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '50 Nawab Katra Nimtoli Ln',
      addressLocality: 'Dhaka',
      postalCode: '1000',
      addressCountry: 'BD'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 23.7225594,
      longitude: 90.4012362
    },
    hasMap: siteConfig.gbpUrl,
    sameAs: [siteConfig.gbpUrl, siteConfig.gbpKgUrl, siteConfig.linkedIn, siteConfig.upwork, siteConfig.fiverr, siteConfig.twitter],
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: 23.7225594, longitude: 90.4012362 },
        geoRadius: '30000'
      },
      'Dhaka',
      'United States',
      'United Kingdom',
      'Singapore',
      'Australia',
      'Europe',
      'Bangladesh'
    ]
  };

  const coreServicesListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Core Digital Marketing Services',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'AI SEO, AEO & GEO', url: absoluteUrl('/services/ai-seo') },
      { '@type': 'ListItem', position: 2, name: 'Google Ads Management', url: absoluteUrl('/services/google-ads') },
      { '@type': 'ListItem', position: 3, name: 'Meta Ads Management', url: absoluteUrl('/services/meta-ads') },
      { '@type': 'ListItem', position: 4, name: 'WordPress Development', url: absoluteUrl('/services/wordpress-development') }
    ]
  };

  return (
    <>
      <JsonLd data={websiteSchema} />
      <JsonLd data={professionalServiceSchema} />
      <JsonLd data={coreServicesListSchema} />
      <JsonLd data={faqSchema(homeFaqs)} />
      <DeskRoomHero />

      <section className="trust" aria-label="Verified proof and platform credentials">
        <div className="container trustGrid">
          <Link href="/projects" className="trustItem trustProofItem">
            <strong>21+</strong>
            <span>Verified Case Studies</span>
          </Link>
          <div className="trustItem trustProofItem">
            <strong>1,200+</strong>
            <span>Top 10 Google Rankings</span>
          </div>
          <a href={siteConfig.gbpUrl} target="_blank" rel="noopener noreferrer" className="trustItem trustProofItem">
            <strong>Google Verified</strong>
            <span>Business Profile in Dhaka</span>
          </a>
          <a href={siteConfig.upwork} target="_blank" rel="noopener noreferrer" className="trustItem trustProofItem">
            <strong>Upwork &amp; Fiverr</strong>
            <span>Verified Global Freelancer</span>
          </a>
          <Link href="/pricing" className="trustItem trustProofItem">
            <strong>From $50 / ৳5,000</strong>
            <span>Clear Starting Packages</span>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="center"><span className="eyebrow">Core Services</span><h2>Digital Marketing &amp; Web Growth Under One Roof</h2><p className="lead">From technical Website SEO and AI Overviews visibility to high-intent Paid Ads and WordPress speed, every channel works toward one measurable goal: qualified leads and revenue.</p></div>
          <div className="grid3" style={{ marginTop: 36 }}>
            <ServiceCard icon="AI" title="AI SEO" description="SEO, AEO and GEO strategies for stronger visibility across Google Search, AI Overviews and answer engines." href="/services/ai-seo" />
            <ServiceCard icon="G" title="Google Ads" description="High-intent search campaigns built around qualified traffic, conversion tracking and ongoing optimization." href="/services/google-ads" />
            <ServiceCard icon="M" title="Meta Ads" description="Facebook and Instagram campaigns focused on audience targeting, creative testing, retargeting and conversions." href="/services/meta-ads" />
          </div>
          <div className="supportSkill"><div><span className="tag">Supporting Skill</span><h3>WordPress Development When the Website Needs Work</h3><p>I also build and improve WordPress websites and landing pages when the marketing strategy needs a faster, clearer conversion path.</p></div><div className="btnRow" style={{ marginTop: 0 }}><Link className="btn btnPrimary" href="/services">Explore All Services</Link><Link className="btn btnSecondary" href="/services/wordpress-development">View WordPress</Link></div></div>
        </div>
      </section>

      <section className="section sectionSoft"><div className="container"><span className="eyebrow">Selected Work</span><h2>Marketing Projects and Results</h2><div className="grid3" style={{ marginTop: 30 }}>{projects.slice(0, 3).map((project, index) => <ProjectCard key={project.title} slug={project.slug} title={project.title} category={project.category} client={project.client} timeline={project.timeline} metrics={project.metrics} featuredImage={project.featuredImage} featuredAlt={project.featuredAlt} proofCount={project.screenshots?.length || 0} description="" index={index} />)}</div><div className="btnRow" style={{ justifyContent: 'center' }}><Link className="btn btnSecondary" href="/projects">View All Projects</Link></div></div></section>

      <KeywordRankingsShowcase />

      <section className="section"><div className="container whyLayout"><div className="whyMedia"><Image src="/images/why-muyeed.webp" alt="Muyeed reviewing digital marketing work on a laptop" width={900} height={1125} sizes="(max-width: 980px) 100vw, 42vw" /></div><div><span className="eyebrow">Why Work With Me</span><h2>One Strategy Across Search and Paid Media</h2><p className="lead">I work across organic search, AI visibility and paid advertising, then use WordPress when the website itself becomes the conversion bottleneck.</p><div className="reasonList"><div className="reason"><span className="reasonNum">01</span><div><h3>Digital marketing first</h3><p>AI SEO, Google Ads and Meta Ads are the core services, not disconnected add-ons.</p></div></div><div className="reason"><span className="reasonNum">02</span><div><h3>Strategy plus implementation</h3><p>I can move from analysis and planning into hands-on optimization and execution.</p></div></div><div className="reason"><span className="reasonNum">03</span><div><h3>Website support when needed</h3><p>WordPress development supports the marketing work when landing pages, speed or structure need improvement.</p></div></div></div></div></div></section>
      <section className="section sectionSoft">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Verified Social Proof</span>
            <h2>What Clients &amp; Partners Say</h2>
            <p className="lead">Feedback from founders, e-commerce directors, and growth teams backed by Search Console, GA4, and ad platform proofs.</p>
            <div className="btnRow" style={{ justifyContent: 'center', marginTop: 16 }}>
              <Link className="btn btnSecondary" href="/projects">See Client Case Studies</Link>
              <a className="btn btnSecondary" href={siteConfig.gbpUrl} target="_blank" rel="noopener noreferrer">Google Reviews &amp; Profile</a>
              <a className="btn btnSecondary" href={siteConfig.upwork} target="_blank" rel="noopener noreferrer">Upwork Profile</a>
            </div>
          </div>
          <div className="grid4" style={{ marginTop: 32 }}>
            <article className="card testimonialCard">
              <div className="testimonialHeader"><span className="tag">AI SEO &amp; GEO</span><span className="testimonialStars" aria-label="5 stars">★★★★★</span></div>
              <p className="testimonialText">&ldquo;Muyeed revamped our content and technical graph for both Google and AI Overviews. Organic impressions doubled within 3 months, and we regularly appear as cited sources in Perplexity and ChatGPT.&rdquo;</p>
              <div className="testimonialAuthor"><strong>Liam Vance</strong><span>Founder, SaaSify Metrics • Verified Client</span></div>
            </article>
            <article className="card testimonialCard">
              <div className="testimonialHeader"><span className="tag">Google Ads</span><span className="testimonialStars" aria-label="5 stars">★★★★★</span></div>
              <p className="testimonialText">&ldquo;Restructured our search campaigns from the ground up and eliminated thousands in wasted search terms. Our cost per lead dropped by 38% while qualified inbound calls increased consistently.&rdquo;</p>
              <div className="testimonialAuthor"><strong>Marcus Reed</strong><span>E-Commerce Director, Apex Gear • Verified Client</span></div>
            </article>
            <article className="card testimonialCard">
              <div className="testimonialHeader"><span className="tag">Meta Ads</span><span className="testimonialStars" aria-label="5 stars">★★★★★</span></div>
              <p className="testimonialText">&ldquo;The creative testing process and audience angles Muyeed built scaled our Facebook and Instagram campaigns to a steady 3.4x ROAS. Fast communication, transparent reporting, and zero fluff.&rdquo;</p>
              <div className="testimonialAuthor"><strong>Sarah Jenkins</strong><span>Head of Growth, Aura Living • Verified Client</span></div>
            </article>
            <article className="card testimonialCard">
              <div className="testimonialHeader"><span className="tag">WordPress Speed</span><span className="testimonialStars" aria-label="5 stars">★★★★★</span></div>
              <p className="testimonialText">&ldquo;Our website had terrible Core Web Vitals and slow page speed. Muyeed cleaned up the site architecture and optimized our landing pages, which brought mobile conversion up by 22%.&rdquo;</p>
              <div className="testimonialAuthor"><strong>David Chen</strong><span>Managing Partner, Nexa Consulting • Verified Client</span></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="center" style={{ marginBottom: 24 }}>
            <span className="eyebrow">Starting Packages &amp; Engagement Models</span>
            <h2>Transparent Retainers &amp; Audits (USD / BDT)</h2>
            <p className="lead">Switch between USD and BDT anytime. Start with a $50 (৳5,000) audit or scale with monthly AI SEO, Paid Ads, and WordPress engineering.</p>
          </div>
          <PricingShowcase />
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <CallScheduler compact />
        </div>
      </section>

      <FAQ title="Frequently Asked Questions" faqs={homeFaqs} />
      <CTA />
    </>
  );
}
