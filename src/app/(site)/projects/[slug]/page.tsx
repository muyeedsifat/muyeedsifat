import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { projects } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';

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

  return (
    <>
      <section className="pageHero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Projects', href: '/projects' },
              { label: project.title }
            ]}
          />
          <span className="eyebrow">
            {project.category} • {project.client} • {project.timeline}
          </span>
          <h1>{project.title}</h1>
          <p className="lead">{project.result}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860, margin: '0 auto', display: 'grid', gap: 36 }}>
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid4">
              {project.metrics.map((m) => (
                <div key={m.label} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: 6 }}>{m.value}</div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {project.featuredImage && (
            <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)' }}>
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

          <div
            className="articleBody"
            style={{ maxWidth: 860 }}
            dangerouslySetInnerHTML={{ __html: project.description }}
          />

          <div className="btnRow">
            <Link className="btn btnPrimary" href="/contact">
              Start a Similar Project
            </Link>
            <Link className="btn btnSecondary" href="/projects">
              Back to All Projects
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
