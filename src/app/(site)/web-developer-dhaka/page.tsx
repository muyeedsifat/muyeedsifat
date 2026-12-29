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
  title: 'Web Developer in Dhaka | WordPress, Speed & SEO | Muyeed',
  description: 'Hire Muyeed Sifat, a Web Developer in Dhaka building fast WordPress, WooCommerce & SEO-ready business websites from $50 / ৳5,000. Book a free call!',
  path: '/web-developer-dhaka',
  bnPath: '/bn',
});

const faqs = [
  {
    question: 'What kind of websites do you build as a Web Developer in Dhaka?',
    answer: 'I build high-speed WordPress business websites, WooCommerce stores (with bKash, Nagad, and SSLCommerz support), service landing pages, and custom SEO-ready architectures.',
  },
  {
    question: 'How much does a website or speed optimization cost in Dhaka?',
    answer: 'Technical speed audits and urgent landing page fixes start at 5,000 BDT ($50), while complete responsive WordPress business websites start from 15,000 BDT ($150).',
  },
  {
    question: 'Are your websites built with Core Web Vitals and AI SEO baked in?',
    answer: 'Yes. Unlike developers who ship bloated templates, every build includes clean H1–H3 hierarchy, schema markup, WebP media, deferred scripts, and Search Console verification.',
  },
  {
    question: 'Can you also manage SEO and Google/Meta Ads after launching my site?',
    answer: 'Yes. You can seamlessly pair your new website with Local SEO, AI SEO, or Paid Ads under one roof with zero miscommunication.',
  },
];

export default function WebDeveloperDhakaPage() {
  const localSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Muyeed Sifat — Web Developer in Dhaka',
    url: absoluteUrl('/web-developer-dhaka'),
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

  const wpProjects = projects.filter((p) => p.category.toLowerCase().includes('wordpress') || p.slug.includes('wordpress')).slice(0, 3);
  const showcase = wpProjects.length > 0 ? wpProjects : projects.slice(0, 3);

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
              { label: 'Web Developer Dhaka' },
            ]}
          />
          <span className="eyebrow">Dhaka, Bangladesh • WordPress &amp; Conversion Engineering</span>
          <h1>Web Developer in Dhaka Building Fast, SEO-Ready Websites That Convert</h1>
          <p className="lead">
            Clean WordPress, WooCommerce, and landing page engineering designed for green Core Web Vitals, Google Search rankings, and immediate WhatsApp or lead-form inquiries.
          </p>
          <div className="btnRow" style={{ marginTop: 22 }}>
            <Link href="/contact#schedule" className="btn btnPrimary">Book Free Website Consultation</Link>
            <Link href="/pricing" className="btn btnSecondary">View Pricing ($50 / ৳5,000+)</Link>
            <Link href="/digital-marketer-dhaka" className="btn btnSecondary">Digital Marketer Dhaka</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid3" style={{ gap: 20 }}>
            <article className="card">
              <span className="tag">01 • Core Web Vitals</span>
              <h3>WordPress Speed &amp; Cleanup</h3>
              <p>Eliminate render-blocking scripts, bloated page builders, and slow LCP scores while keeping GTM, GA4, and Meta Pixel tracking 100% intact.</p>
              <Link href="/services/wordpress-development" className="btn btnSecondary">WordPress Service</Link>
            </article>
            <article className="card">
              <span className="tag">02 • Conversion Design</span>
              <h3>High-Converting Business &amp; E-Commerce</h3>
              <p>Mobile-first layouts with clear value propositions, WhatsApp &amp; form tracking, and local BD payment readiness (bKash, Nagad, SSLCommerz).</p>
              <Link href="/tools/ai-seo-checker" className="btn btnSecondary">Test Your Current Site</Link>
            </article>
            <article className="card">
              <span className="tag">03 • Built for Search</span>
              <h3>Technical SEO &amp; Schema Foundation</h3>
              <p>Every site launches with clean semantic HTML, JSON-LD schema, XML sitemaps, llms.txt readiness, and zero crawl traps.</p>
              <Link href="/digital-marketer-dhaka" className="btn btnSecondary">Explore Marketing</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <span className="eyebrow">Selected Builds &amp; Turnarounds</span>
          <h2>Web &amp; Growth Projects</h2>
          <div className="grid3" style={{ marginTop: 24 }}>
            {showcase.map((p, idx) => (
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

      <FAQ title="Web Developer Dhaka FAQs" faqs={faqs} />
      <CTA />
    </>
  );
}
