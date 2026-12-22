import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { IndustryCard } from '@/components/IndustryCard';
import { JsonLd } from '@/components/JsonLd';
import { locationsData } from '@/data/locations';
import { projects } from '@/data/projects';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Global Digital Marketing Locations | USA, UK, SG & AU | Muyeed',
  description: 'Partner with a global digital marketing consultant across the USA, UK, Singapore, Australia & Europe. Book your free audit now!',
  path: '/locations'
});

const collaborationPillars = [
  {
    number: '01',
    title: 'Timezone Flexibility & Async Clarity',
    text: 'Whether you operate in New York, London, Singapore, Sydney, or Berlin, you receive weekly Loom walkthroughs, shared Search Console/GA4 dashboards, and live syncs aligned with your workday.'
  },
  {
    number: '02',
    title: 'Regional Search & Buyer Nuance',
    text: 'Native-level American and British English copywriting tailored to regional pricing psychology, local Map Pack competition, and buyer trust signals in each market.'
  },
  {
    number: '03',
    title: 'Direct Senior Specialist Execution',
    text: 'No bloated agency handoffs. You work directly with Muyeed Sifat across AI SEO, Google Ads, Meta Ads, and WordPress / Shopify / Webflow landing pages.'
  }
];

const faqs = [
  {
    question: 'Do you work with clients in the USA, UK, Singapore, Australia, and Europe?',
    answer: 'Yes. I work remotely with businesses across North America, the UK, Singapore, Australia, Europe, and Bangladesh, backed by verified regional case studies.'
  },
  {
    question: 'How do you handle timezone differences for live meetings?',
    answer: 'Calls are scheduled cleanly inside your morning or afternoon business hours, paired with weekly asynchronous video updates and live KPI reporting.'
  },
  {
    question: 'Can you optimize for local cities and multi-location Map Packs?',
    answer: 'Yes. Local SEO and Google Business Profile strategies are built around specific metro areas, service-area radiuses, and city landing pages.'
  },
  {
    question: 'How can international clients start or pay?',
    answer: 'You can engage directly via invoice, or hire me through verified Upwork and Fiverr profiles.'
  }
];

export default function LocationsPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Global Digital Marketing Locations',
    url: absoluteUrl('/locations'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: locationsData.map((loc, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: loc.name,
        url: absoluteUrl(`/locations/${loc.slug}`)
      }))
    }
  };

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Locations', path: '/locations' }])} />
      <section className="pageHero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Locations' }]} />
          <span className="eyebrow">Global Service Coverage</span>
          <h1>Proven Growth Across Global &amp; Local Markets</h1>
          <p className="lead">
            Explore regional digital marketing playbooks and verified client case studies across the United States, United Kingdom, Singapore, Australia, Europe, and Global Remote engagements.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid3" style={{ alignItems: 'stretch' }}>
            {locationsData.map((loc) => {
              const matching = projects
                .filter((p) => loc.projectSlugs.includes(p.slug))
                .slice(0, 2)
                .map((p) => ({
                  ...p,
                  description: '',
                  screenshots: []
                }));

              return (
                <IndustryCard
                  key={loc.slug}
                  slug={loc.slug}
                  name={loc.name}
                  tag={loc.tag}
                  summary={loc.summary}
                  projects={matching}
                  basePath="/locations"
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <div className="center" style={{ maxWidth: 780, margin: '0 auto 36px' }}>
            <span className="eyebrow">Remote Execution Model</span>
            <h2>Built for Seamless Cross-Border Collaboration</h2>
            <p className="lead">
              Every regional engagement combines local market research, verified analytics attribution, and fast communication.
            </p>
          </div>
          <div className="grid3" style={{ gap: 22 }}>
            {collaborationPillars.map((pillar) => (
              <article key={pillar.number} className="card">
                <span className="tag">{pillar.number}</span>
                <h3 style={{ marginTop: 10 }}>{pillar.title}</h3>
                <p style={{ margin: 0 }}>{pillar.text}</p>
              </article>
            ))}
          </div>
          <div className="center" style={{ marginTop: 32 }}>
            <Link href="/projects" className="btn btnSecondary">
              Browse All 21 Client Case Studies
            </Link>
          </div>
        </div>
      </section>

      <FAQ title="Global &amp; Remote Collaboration FAQs" faqs={faqs} />
      <CTA
        title="Ready to Scale in Your Target Market?"
        text="Tell me which countries or cities you serve, and I will map out the best path across AI SEO, Paid Media, and web conversion."
      />
    </>
  );
}
