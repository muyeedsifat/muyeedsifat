import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { ProjectProofShowcase } from '@/components/ProjectProofShowcase';
import { projects } from '@/data/projects';
import { faqSchema, pageMetadata } from '@/lib/seo';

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

  const projectFaqs = [
    {
      question: `How long did it take to achieve these ${project.category} results for ${project.client}?`,
      answer: `This engagement ran over ${project.timeline}, delivering ${project.result}`
    },
    {
      question: `What was the primary strategy behind this ${project.category} growth?`,
      answer: `We focused on ${project.focusKeyword || project.category}, combining technical foundations, structured entity/schema signals, and conversion-focused execution.`
    },
    {
      question: `Can this ${project.category} playbook work for my business or industry?`,
      answer: `Yes. While every market has unique competition, the underlying framework - diagnosing bottlenecks, aligning high-intent demand, and tracking real conversions - scales across industries.`
    },
    {
      question: `How do you measure and report progress during a ${project.category} campaign?`,
      answer: `All results are tracked transparently using Google Search Console, GA4, and platform analytics, with regular milestone reviews tied to leads, bookings, or revenue.`
    },
    {
      question: `What is the first step to get similar results?`,
      answer: `Book a free consultation via our contact page so we can audit your current setup and map out a tailored 90-day growth plan.`
    }
  ];

  return (
    <>
      <JsonLd data={caseStudySchema} />
      <JsonLd data={faqSchema(projectFaqs)} />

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
              Get Similar Results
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
              View Service
            </Link>
          </div>

          <div className="card" style={{ background: '#f8fafc', padding: '22px 26px', borderLeft: '4px solid #ff6b00' }}>
            <span className="eyebrow">Executive Summary</span>
            <p style={{ marginTop: 8, marginBottom: 0, fontSize: '1.02rem', lineHeight: 1.65 }}>
              In this <strong>{project.focusKeyword || project.category}</strong> engagement for <strong>{project.client}</strong>, {project.result} {project.metaDescription && project.metaDescription !== project.result ? project.metaDescription : ''}
            </p>
          </div>

          {project.screenshots && project.screenshots.length > 0 ? (
            <ProjectProofShowcase
              title={project.title}
              screenshots={project.screenshots}
              description={project.description}
            />
          ) : (
            <div
              className="articleBody"
              style={{ width: '100%' }}
              dangerouslySetInnerHTML={{ __html: project.description }}
            />
          )}

          {/* Key Takeaways & CTA */}
          <div className="card" style={{ background: '#f8fafc', padding: '26px 28px', borderLeft: '4px solid #ff6b00' }}>
            <span className="eyebrow">Key Takeaways</span>
            <h2 style={{ marginTop: 6, marginBottom: 10, fontSize: '1.3rem' }}>
              Turning {project.category} Strategy Into Measurable Growth
            </h2>
            <p style={{ margin: '0 0 18px', fontSize: '0.98rem', lineHeight: 1.65 }}>
              {project.result} By pairing clean technical execution with high-intent {project.category} positioning, {project.client} built a repeatable acquisition channel over {project.timeline}.
            </p>
            <div className="btnRow">
              <Link href="/contact" className="btn btnPrimary">
                Start Your Growth Plan
              </Link>
              <Link href={serviceLink.href} className="btn btnSecondary">
                Explore {serviceLink.label}
              </Link>
            </div>
          </div>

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
                    {rel.focusKeyword || rel.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQ title="Frequently Asked Questions" faqs={projectFaqs} />
      <CTA />
    </>
  );
}
