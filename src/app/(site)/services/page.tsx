import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { ServiceCard } from '@/components/ServiceCard';
import { services } from '@/data/services';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'SEO Services & AI SEO Provider in Bangladesh | Muyeed Sifat',
  description: 'Trusted SEO service provider in Bangladesh for Website SEO, AI SEO, PPC & transparent SEO services pricing ($50 / ৳5,000+). Book a free audit!',
  path: '/services'
});

const faqs = [
  { question: 'What makes you different from a traditional SEO agency in Bangladesh?', answer: 'As a senior SEO service provider in Bangladesh, I handle strategy, technical Website SEO, AI SEO, and paid campaigns directly with zero junior account hand-offs or agency overhead.' },
  { question: 'What are your SEO services pricing and starting retainers?', answer: 'Diagnostic Website SEO and AI SEO audits start at $50 (৳5,000), Local SEO starts at $100/mo (৳10,000), and full AI SEO, AEO & GEO retainers start at $150/mo (৳15,000).' },
  { question: 'Do your SEO services include Website SEO, Technical SEO, and AI SEO?', answer: 'Yes. Every SEO engagement covers tracking setup (GSC, GA4, GTM, Clarity), competitor research, on-page and technical fixes, JSON-LD schema, llms.txt, and AEO/GEO optimization.' },
  { question: 'Can I hire you for one service only, or combine SEO and PPC?', answer: 'Yes. You can start with a single service like Website SEO or Google Ads, or combine organic search and paid acquisition for faster demand capture.' },
  { question: 'Can you fix WordPress speed and landing pages alongside marketing?', answer: 'Yes. WordPress development and Core Web Vitals engineering are built in whenever website structure or speed limits your rankings or ad conversions.' }
];

export default function ServicesPage() {
  const catalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Digital Marketing Services',
    url: absoluteUrl('/services'),
    mainEntity: {
      '@type': 'OfferCatalog',
      name: 'Digital Marketing & Web Development Services',
      itemListElement: services.map((s, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Service',
          name: s.name,
          description: s.metaDescription,
          url: absoluteUrl(`/services/${s.slug}`),
          provider: { '@type': 'Person', name: siteConfig.fullName }
        }
      }))
    }
  };

  return (
    <>
      <JsonLd data={catalogSchema} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
      <section className="pageHero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
          <span className="eyebrow">SEO Service Provider in Bangladesh • Global Execution</span>
          <h1>SEO Services, AI SEO &amp; Growth Systems Built to Rank and Convert</h1>
          <p className="lead">
            Senior-led <strong>Website SEO</strong>, <strong>AI SEO (AEO &amp; GEO)</strong>, Local SEO, PPC Marketing, Social Media Management, and WordPress engineering with transparent <strong>SEO services pricing</strong> starting at $50 (৳5,000)—without traditional <strong>SEO agency</strong> bloat.
          </p>
          <div className="btnRow">
            <Link className="btn btnPrimary" href="/contact#schedule">Book Free Strategy Call</Link>
            <Link className="btn btnSecondary" href="/pricing">View SEO Services Pricing</Link>
            <Link className="btn btnSecondary" href="/projects">View 21 Proof Galleries</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="center" style={{ maxWidth: 760, margin: '0 auto 32px' }}>
            <span className="eyebrow">Complete Service Architecture</span>
            <h2>Organic Search, Paid Acquisition &amp; Web Conversion</h2>
            <p className="lead">Choose a focused discipline or combine AI SEO, Website SEO, and Paid Media under one unified growth system.</p>
          </div>
          <div className="grid3">
            <ServiceCard icon="AI" title="AI SEO (AEO & GEO)" description="Rank across Google Search, AI Overviews, ChatGPT, and Perplexity with entity schema, llms.txt, Website SEO, and Local SEO." href="/services/ai-seo" />
            <ServiceCard icon="WEB" title="Website SEO" description="Full tracking setup (GSC, GA4, GTM, Clarity), competitor research, on-page, Screaming Frog technical fixes, and AEO content." href="/services/website-seo" />
            <ServiceCard icon="MAP" title="Local SEO" description="Google Business Profile optimization, local landing pages, LocalBusiness schema, NAP citations, and Map Pack calls." href="/services/local-seo" />
            <ServiceCard icon="PPC" title="PPC Marketing" description="High-intent Google Ads, Meta Ads, and TikTok Ads structured around server-side conversion tracking and ROAS." href="/services/ppc-marketing" />
            <ServiceCard icon="SMM" title="Social Media Management" description="Consistent organic authority across Meta, LinkedIn, TikTok, YouTube, Reddit, and Quora tied to search and pipeline." href="/services/social-media-management" />
            <ServiceCard icon="WP" title="WordPress Development" description="Fast Core Web Vitals builds, WooCommerce readiness, and conversion-focused landing pages when your site needs speed." href="/services/wordpress-development" />
          </div>
          <div className="supportSkill" style={{ marginTop: 28 }}>
            <div>
              <span className="tag">Transparent SEO Services Pricing</span>
              <h3>Audits &amp; WordPress Builds From $50 (৳5,000) • Retainers From $100/mo (৳10,000)</h3>
              <p>Compare USD and BDT starting packages or run a live check on your site with our Free AI SEO &amp; GEO Checker before booking.</p>
            </div>
            <div className="btnRow" style={{ marginTop: 0 }}>
              <Link className="btn btnPrimary" href="/pricing">See Full Pricing</Link>
              <Link className="btn btnSecondary" href="/tools/ai-seo-checker">Free AI SEO Tool</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section sectionSoft">
        <div className="container center">
          <span className="eyebrow">Ways to Work Together</span>
          <h2>Flexible Engagements</h2>
          <div className="grid3" style={{ marginTop: 32 }}>
            <article className="card package" style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <div className="packageLabel">One-Time</div>
              <h3>Focused Project</h3>
              <p style={{ color: '#666', fontSize: '0.92rem', marginBottom: '14px' }}>
                Best for audits, campaign setup, landing pages or defined optimization work with a clear scope.
              </p>
              <ul className="packageFeatures">
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Defined scope &amp; deliverables</span>
                </li>
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Targeted channel execution</span>
                </li>
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Fast turnaround &amp; launch</span>
                </li>
              </ul>
              <div className="btnRow" style={{ marginTop: 'auto', paddingTop: '16px' }}>
                <Link className="btn btnSecondary" style={{ width: '100%', textAlign: 'center' }} href="/contact">Let&apos;s Talk</Link>
              </div>
            </article>
            <article className="card package packageFeatured" style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <div className="packageLabel">Ongoing</div>
              <h3>Monthly Growth</h3>
              <p style={{ color: '#666', fontSize: '0.92rem', marginBottom: '14px' }}>
                Best for continuous strategy, implementation, testing, optimization and reporting.
              </p>
              <ul className="packageFeatures">
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Continuous multi-channel execution</span>
                </li>
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Proactive A/B testing &amp; tuning</span>
                </li>
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Transparent KPI &amp; ROI reports</span>
                </li>
              </ul>
              <div className="btnRow" style={{ marginTop: 'auto', paddingTop: '16px' }}>
                <Link className="btn btnPrimary" style={{ width: '100%', textAlign: 'center' }} href="/contact">Let&apos;s Talk</Link>
              </div>
            </article>
            <article className="card package" style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <div className="packageLabel">Flexible</div>
              <h3>Custom Plan</h3>
              <p style={{ color: '#666', fontSize: '0.92rem', marginBottom: '14px' }}>
                Combine the services you need for a one-time project, 3-month sprint or longer engagement.
              </p>
              <ul className="packageFeatures">
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Bespoke service combinations</span>
                </li>
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Quarterly growth milestones</span>
                </li>
                <li className="packageFeatureItem">
                  <span className="packageCheckBadge" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span>Flexible resource allocation</span>
                </li>
              </ul>
              <div className="btnRow" style={{ marginTop: 'auto', paddingTop: '16px' }}>
                <Link className="btn btnSecondary" style={{ width: '100%', textAlign: 'center' }} href="/contact">Let&apos;s Talk</Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section"><div className="container grid2"><div><span className="eyebrow">Why Work With Me</span><h2>One Digital Marketing View</h2><p className="lead">I can connect organic visibility, paid acquisition and landing-page performance instead of treating them as separate problems.</p></div><div className="grid2"><article className="card"><h3>Search + AI Visibility</h3><p>Traditional SEO is combined with AEO and GEO where the strategy benefits from broader answer-engine visibility.</p></article><article className="card"><h3>Paid Acquisition</h3><p>Google Ads and Meta Ads are structured around audience intent, measurement and conversion goals.</p></article><article className="card"><h3>Hands-On Execution</h3><p>Strategy can move directly into implementation, testing and optimization.</p></article><article className="card"><h3>Website Support</h3><p>WordPress is used when the site or landing page becomes a conversion bottleneck.</p></article></div></div></section>
      <section className="section sectionSoft"><div className="container"><span className="eyebrow">Project Preview</span><h2>Work Across Core Channels</h2><div className="grid3" style={{marginTop:28}}><article className="card"><span className="tag">AI SEO</span><h3>Organic Growth Strategy</h3><p>Search, content and authority improvements focused on sustainable organic visibility.</p><Link className="textLink" href="/projects">View Projects</Link></article><article className="card"><span className="tag">Google Ads</span><h3>Search Campaign Restructure</h3><p>Campaign architecture organized around intent, search terms and conversion measurement.</p><Link className="textLink" href="/projects">View Projects</Link></article><article className="card"><span className="tag">Meta Ads</span><h3>Creative Testing Campaign</h3><p>Audience and creative testing structured to produce clearer performance learning.</p><Link className="textLink" href="/projects">View Projects</Link></article></div></div></section>
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 820, marginBottom: 24 }}>
            <span className="eyebrow">Channel Selection Guide</span>
            <h2>Choosing the Right Service Mix for Your Stage of Growth</h2>
            <p className="lead">Different growth bottlenecks require different combinations of organic search, paid media, and website conversion engineering.</p>
          </div>
          <div className="grid2" style={{ gap: 22 }}>
            <article className="card">
              <h3>When to Lead With AI SEO, Local SEO &amp; Technical SEO</h3>
              <p>Choose organic search optimization when buyers already research your category on Google, ChatGPT, or Google Maps and you want compounding inbound traffic without paying for every single click. Typical deliverables include full technical crawls, entity schema graphs, answer-first landing pages, and Google Business Profile optimization.</p>
            </article>
            <article className="card">
              <h3>When to Pair Paid Acquisition With WordPress Speed</h3>
              <p>Launch Google Ads or Meta Ads when you need immediate pipeline velocity, faster offer testing, or seasonal demand capture. Pairing paid campaigns with fast WordPress landing pages, clean GTM conversion tracking, and value-based bidding ensures ad spend scales profitable customer acquisition instead of wasted clicks.</p>
            </article>
          </div>
        </div>
      </section>
      <FAQ title="Digital Marketing Service Questions" faqs={faqs} />
      <CTA title="Need a Clearer Marketing Plan?" text="Tell me what you want to improve and I’ll help identify which channel or combination makes the most sense." />
    </>
  );
}
