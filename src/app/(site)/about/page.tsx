import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { ServiceCard } from '@/components/ServiceCard';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'About Muyeed Sifat | Digital Marketing Strategist',
  description: 'Meet Muyeed Sifat, an ROI-driven digital marketer & web developer for AI SEO, Google Ads & Meta Ads. Book your free growth call!',
  path: '/about'
});

const faqs = [
  { question: 'What areas do you specialize in?', answer: 'My primary digital marketing services are AI SEO, Google Ads and Meta Ads. I also use WordPress development as a supporting skill.' },
  { question: 'Can you handle strategy and implementation?', answer: 'Yes. Engagements can include audits, planning, hands-on implementation, optimization and reporting.' },
  { question: 'Do you work remotely?', answer: 'Yes. The work can be handled remotely with clear deliverables, communication and reporting.' },
  { question: 'Can I hire you for a short project?', answer: 'Yes. One-time projects are available alongside ongoing monthly engagements.' },
  { question: 'How do you approach digital marketing?', answer: 'I start with the business goal, then choose the channel, measurement and execution plan that best supports that outcome.' }
];

export default function AboutPage() {
  const profileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: siteConfig.fullName,
      jobTitle: siteConfig.role,
      url: absoluteUrl('/about'),
      image: absoluteUrl('/images/about-muyeed.webp'),
      sameAs: [siteConfig.linkedIn, siteConfig.upwork, siteConfig.fiverr, siteConfig.gbpUrl, siteConfig.twitter]
    }
  };

  return (
    <>
      <JsonLd data={profileSchema} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
      <section className="pageHero"><div className="container"><Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} /><span className="eyebrow">About Me</span><h1>Digital Marketing With a Practical Growth Focus</h1><p className="lead">I work across AI SEO, paid search and paid social to help businesses improve visibility, acquisition and conversion.</p></div></section>
      <section className="section"><div className="container whyLayout"><div className="whyMedia"><Image src="/images/about-muyeed.webp" alt="Muyeed Sifat working at a desk" width={900} height={1125} sizes="(max-width: 980px) 100vw, 42vw" /></div><div><span className="eyebrow">Muyeed Sifat</span><h2>Search and Paid Media Under One Strategy</h2><p>I am a digital marketer with hands-on experience across SEO, AEO, GEO, content strategy, Google Ads and Meta Ads. My work focuses on connecting visibility and acquisition to business outcomes instead of treating each channel as an isolated task.</p><p>WordPress development is a supporting skill I use when a website, landing page or content structure needs to better support the marketing strategy.</p><div className="btnRow"><Link className="btn btnPrimary" href="/contact">Let&apos;s Talk</Link><a className="btn btnSecondary" href="https://www.upwork.com/freelancers/~01ceafed69d95ddfae" target="_blank" rel="noopener noreferrer">View Upwork</a></div></div></div></section>
      <section className="section sectionSoft"><div className="container"><div className="center"><span className="eyebrow">Services</span><h2>How I Can Help</h2><p className="lead" style={{ marginTop: 8 }}>Explore my full <Link href="/services" style={{ textDecoration: 'underline', color: 'var(--orange-dark)' }}>SEO services, PPC marketing, and WordPress architecture</Link> or jump to a core channel below.</p></div><div className="grid3" style={{ marginTop: 32 }}><ServiceCard icon="AI" title="AI SEO" description="SEO, AEO and GEO for organic and AI search visibility." href="/services/ai-seo" /><ServiceCard icon="G" title="Google Ads" description="Paid search built around high-intent demand and measurable conversions." href="/services/google-ads" /><ServiceCard icon="M" title="Meta Ads" description="Paid social focused on targeting, creative testing and conversion goals." href="/services/meta-ads" /></div></div></section>
      <section className="section">
        <div className="container">
          <div className="center" style={{ maxWidth: 760, margin: '0 auto 36px' }}>
            <span className="eyebrow">Execution Standards</span>
            <h2>How Strategy Moves Into Measurable Execution</h2>
            <p className="lead">Every client engagement combines diagnostic audits, clean technical infrastructure, and weekly revenue-focused iteration across search, paid acquisition, and web conversion paths.</p>
          </div>
          <div className="grid3" style={{ gap: 22 }}>
            <article className="card">
              <span className="tag">01 | Diagnostics</span>
              <h3 style={{ marginTop: 10 }}>Audit Before Execution</h3>
              <p>Before changing ad bids or rewriting landing pages, I inspect Search Console indexing, Core Web Vitals, entity schema, conversion tracking, and search term waste so every action targets the highest-leverage bottleneck.</p>
            </article>
            <article className="card">
              <span className="tag">02 | Cross-Channel</span>
              <h3 style={{ marginTop: 10 }}>Unified Search &amp; Paid Insights</h3>
              <p>High-converting keywords discovered in Google Ads inform organic AI SEO topic clusters, while fast WordPress landing pages lower paid acquisition cost per lead and improve organic engagement signals simultaneously.</p>
            </article>
            <article className="card">
              <span className="tag">03 | Accountability</span>
              <h3 style={{ marginTop: 10 }}>Transparent Revenue Tracking</h3>
              <p>Reporting focuses on qualified leads, phone calls, pipeline value, and real return on ad spend rather than vanity impressions. Clients work directly with me from strategy planning through hands-on implementation.</p>
            </article>
          </div>
          <div className="card" style={{ marginTop: 28, background: '#fafafa' }}>
            <h3>Core Platforms, Analytics &amp; Technical Stack</h3>
            <p style={{ marginBottom: 10 }}>Daily implementation spans Google Search Console, Google Analytics 4 (GA4), Google Tag Manager, Google Ads, Meta Ads Manager, Ahrefs, Semrush, Screaming Frog, Microsoft Clarity, and WordPress / WooCommerce performance engineering. Explore <Link href="/projects">verified client case studies</Link> or browse <Link href="/industries">industries served</Link> to see how these systems perform across competitive local, B2B, healthcare, and e-commerce markets.</p>
          </div>
        </div>
      </section>
      <FAQ title="About Working Together" faqs={faqs} />
      <CTA />
    </>
  );
}
