import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { projects } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';

const categoryServiceMap: Record<string, { label: string; href: string }> = {
  'AI SEO': { label: 'AI SEO, AEO & GEO Services', href: '/services/ai-seo' },
  'Local SEO': { label: 'Local SEO & Google Business Profile', href: '/services/ai-seo' },
  'Google Ads': { label: 'Google Ads Management', href: '/services/google-ads' },
  'Meta Ads': { label: 'Meta Ads Management', href: '/services/meta-ads' },
  WordPress: { label: 'WordPress Development', href: '/services/wordpress-development' }
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return pageMetadata({
      title: 'Project Not Found | Muyeed Sifat',
      description: 'The requested project case study could not be found.',
      path: `/projects/${slug}`,
      noIndex: true
    });
  }
  return pageMetadata({
    title: project.metaTitle || `${project.title} | Muyeed Sifat`,
    description: project.metaDescription || project.result,
    path: `/projects/${project.slug}`,
    image: project.featuredImage
  });
}

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const serviceLink = categoryServiceMap[project.category] || {
    label: 'Digital Marketing Services',
    href: '/services'
  };

  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 3);

  const fallbackRelated =
    relatedProjects.length < 3
      ? [
          ...relatedProjects,
          ...projects
            .filter((p) => p.slug !== project.slug && !relatedProjects.some((r) => r.slug === p.slug))
            .slice(0, 3 - relatedProjects.length)
        ]
      : relatedProjects;

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: project.title,
    description: project.metaDescription || project.result,
    keywords: project.focusKeyword || project.category,
    author: { '@type': 'Person', name: 'Muyeed Sifat' }
  };

  return (
    <>
      <JsonLd data={caseStudySchema} />

      <section className="pageHero">
        <div className="container" style={{ maxWidth: 920, margin: '0 auto' }}>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Projects', href: '/projects' },
              { label: project.title }
            ]}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 12 }}>
            <span className="tag">{project.category}</span>
            <span style={{ fontSize: '0.9rem', opacity: 0.75 }}>
              Client: <strong>{project.client}</strong> • {project.timeline}
            </span>
          </div>
          <h1>{project.title}</h1>
          <p className="lead">{project.result}</p>

          <div className="btnRow" style={{ marginTop: 20 }}>
            <Link className="btn btnPrimary" href="/contact">
              Get Similar Results →
            </Link>
            <Link className="btn btnSecondary" href={serviceLink.href}>
              Explore {serviceLink.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 920, margin: '0 auto', display: 'grid', gap: 40 }}>
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid4">
              {project.metrics.map((m, idx) => (
                <div
                  key={m.label || idx}
                  className="card"
                  style={{
                    textAlign: 'center',
                    padding: '22px 16px',
                    borderTop: '3px solid #ff6b00'
                  }}
                >
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#ff6b00', marginBottom: 6 }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: '0.88rem', opacity: 0.85, fontWeight: 500 }}>{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {project.featuredImage && (
            <div
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid rgba(0,0,0,0.08)',
                boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)'
              }}
            >
              <Image
                src={project.featuredImage}
                alt={project.featuredAlt || project.title}
                width={1200}
                height={675}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                priority
              />
            </div>
          )}

          {/* Contextual Service & Industry Callout */}
          <div
            className="card"
            style={{
              background: '#f8fafc',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              padding: '20px 24px'
            }}
          >
            <div style={{ flex: '1 1 280px' }}>
              <strong style={{ display: 'block', fontSize: '1.05rem', marginBottom: 4 }}>
                Service Used: {serviceLink.label}
              </strong>
              <span style={{ fontSize: '0.92rem', opacity: 0.8 }}>
                See how we apply this playbook across{' '}
                <Link href="/industries" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                  all industries we serve
                </Link>
                .
              </span>
            </div>
            <Link href={serviceLink.href} className="btn btnPrimary">
              View Service →
            </Link>
          </div>

          <div
            className="articleBody"
            style={{ width: '100%' }}
            dangerouslySetInnerHTML={{ __html: project.description }}
          />

          {project.screenshots && project.screenshots.length > 0 && (
            <div style={{ display: 'grid', gap: 20 }}>
              <div>
                <span className="eyebrow">Verified Performance &amp; Proof Gallery</span>
                <h2 style={{ marginTop: 6, marginBottom: 6, fontSize: '1.4rem' }}>
                  Campaign Analytics &amp; Live SERP Evidence ({project.screenshots.length} Proofs)
                </h2>
                <p style={{ margin: 0, opacity: 0.8, fontSize: '0.95rem' }}>
                  Each screenshot below documents verified search console, analytics, or ranking milestones achieved during this engagement.
                </p>
              </div>
              <div className="grid2" style={{ gap: 20 }}>
                {project.screenshots.map((shot, idx) => (
                  <figure
                    key={shot.url}
                    className="card"
                    style={{
                      margin: 0,
                      padding: 0,
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <div style={{ position: 'relative', background: '#f8fafc' }}>
                      <Image
                        src={shot.url}
                        alt={shot.caption || `${project.title} proof ${idx + 1}`}
                        width={900}
                        height={540}
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                      />
                    </div>
                    <figcaption style={{ padding: '14px 18px', fontSize: '0.9rem', lineHeight: 1.5 }}>
                      <span className="tag" style={{ marginRight: 8 }}>
                        Proof {idx + 1} of {project.screenshots!.length}
                      </span>
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* Related Case Studies for Internal Linking */}
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.08)', paddingTop: 32 }}>
            <h2 style={{ marginBottom: 18, fontSize: '1.35rem' }}>Related Case Studies</h2>
            <div className="grid3">
              {fallbackRelated.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/projects/${rel.slug}`}
                  className="card"
                  style={{
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 12
                  }}
                >
                  <div>
                    <span className="tag">{rel.category}</span>
                    <h3 style={{ marginTop: 12, marginBottom: 8, fontSize: '1.05rem', lineHeight: 1.35 }}>
                      {rel.title}
                    </h3>
                    <p style={{ fontSize: '0.88rem', opacity: 0.8, margin: 0 }}>{rel.result}</p>
                  </div>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#ff6b00' }}>
                    Read Case Study →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
