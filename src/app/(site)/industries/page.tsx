import type { Metadata } from 'next';
import { CTA } from '@/components/CTA';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { IndustryCard } from '@/components/IndustryCard';
import { JsonLd } from '@/components/JsonLd';
import { industriesData } from '@/data/industries';
import { projects } from '@/data/projects';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Industries We Serve | AI SEO, Google Ads & Meta Ads | Muyeed',
  description: 'See how Muyeed Sifat scales e-commerce, healthcare, home services & B2B brands with AI SEO and Paid Ads. Book a free audit now!',
  path: '/industries'
});

export default function IndustriesPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Industries Served by Muyeed Sifat',
    url: absoluteUrl('/industries'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: industriesData.map((ind, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: ind.name,
        url: absoluteUrl(`/industries/${ind.slug}`)
      }))
    }
  };

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }])} />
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
            {industriesData.map((industry) => {
              const matching = projects
                .filter((p) => industry.projectSlugs.includes(p.slug))
                .slice(0, 2)
                .map((p) => ({
                  ...p,
                  description: '',
                  screenshots: []
                }));

              return (
                <IndustryCard
                  key={industry.slug}
                  slug={industry.slug}
                  name={industry.name}
                  tag={industry.tag}
                  summary={industry.summary}
                  projects={matching}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <div style={{ maxWidth: 860 }}>
            <span className="eyebrow">Vertical Strategy</span>
            <h2>Why Industry-Specific Search &amp; Paid Media Execution Matters</h2>
            <p>Generic marketing templates fail because buyer urgency, compliance rules, and search surfaces vary dramatically by vertical. Local home-service and healthcare brands rely heavily on Google Business Profile prominence, fast mobile click-to-call paths, and conversational voice-search answers. B2B industrial manufacturers and legal practices depend on deep topical authority, verifiable entity schema, and high-intent search capture. E-commerce brands require clean faceted navigation, Shopping feed precision, and creative-led Meta Ads testing.</p>
            <p style={{ marginTop: 12 }}>Select any industry card above to inspect verified client metrics, before-and-after proof screenshots, and dedicated vertical playbooks built for 2026 search and AI discovery.</p>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
