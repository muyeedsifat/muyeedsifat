import type { Metadata } from 'next';
import Link from 'next/link';
import { CTA } from '@/components/CTA';
import { Breadcrumbs } from '@/components/Breadcrumbs';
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
              const cardProjects = projects
                .filter((p) => industry.projectSlugs.includes(p.slug))
                .slice(0, 2);

              return (
                <article
                  key={industry.slug}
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
                      <Link href={`/industries/${industry.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        {industry.name}
                      </Link>
                    </h2>
                    <p style={{ marginBottom: 16, fontSize: '0.95rem', lineHeight: 1.55 }}>
                      {industry.summary}
                    </p>
                    <div
                      style={{
                        border: '1px solid #e9e9e9',
                        borderRadius: 10,
                        overflow: 'hidden'
                      }}
                    >
                      {cardProjects.map((project, idx) => (
                        <Link
                          key={project.slug}
                          href={`/projects/${project.slug}`}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 10,
                            padding: '10px 12px',
                            backgroundColor: idx % 2 === 0 ? '#fafafa' : '#ffffff',
                            textDecoration: 'none',
                            color: 'inherit',
                            fontSize: '0.88rem',
                            fontWeight: 500,
                            lineHeight: 1.35,
                            borderTop: idx === 0 ? 'none' : '1px solid #e9e9e9'
                          }}
                        >
                          <span style={{ minWidth: 0 }}>{project.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Link className="btn btnSecondary" href={`/industries/${industry.slug}`}>
                      Explore {industry.name}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
