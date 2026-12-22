import type { Metadata } from 'next';
import { CTA } from '@/components/CTA';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { IndustryCard } from '@/components/IndustryCard';
import { industriesData } from '@/data/industries';
import { projects } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Industries We Serve | AI SEO, Google Ads & Meta Ads | Muyeed',
  description:
    'Explore the industries Muyeed Sifat serves across AI SEO, Local SEO, Google Ads, Meta Ads & WordPress with verified case studies. Book a free audit today!',
  path: '/industries'
});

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
            {industriesData.map((industry) => {
              const matching = projects.filter((p) => industry.projectSlugs.includes(p.slug));
              const proofs = matching
                .flatMap((p) =>
                  p.screenshots && p.screenshots.length > 0
                    ? [p.screenshots[0]]
                    : p.featuredImage
                      ? [{ url: p.featuredImage, caption: p.featuredAlt || p.title }]
                      : []
                )
                .slice(0, 6);

              return (
                <IndustryCard
                  key={industry.slug}
                  slug={industry.slug}
                  name={industry.name}
                  tag={industry.tag}
                  summary={industry.summary}
                  focusKeyword={industry.focusKeyword}
                  projects={matching.map((p) => ({ title: p.title, slug: p.slug }))}
                  proofs={proofs}
                />
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
