import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { industriesData } from '@/data/industries';
import { projects } from '@/data/projects';
import { faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export function generateStaticParams() {
  return industriesData.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);
  if (!industry) {
    return pageMetadata({
      title: 'Industry Not Found | Muyeed Sifat',
      description: 'The requested industry page could not be found.',
      path: `/industries/${slug}`,
      noIndex: true
    });
  }
  return pageMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`
  });
}

export default async function IndustryDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);
  if (!industry) notFound();

  const matchingProjects = projects.filter((p) => industry.projectSlugs.includes(p.slug));
  const otherIndustries = industriesData.filter((i) => i.slug !== industry.slug).slice(0, 3);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${industry.name} - ${industry.focusKeyword}`,
    description: industry.metaDescription,
    serviceType: industry.focusKeyword,
    url: absoluteUrl(`/industries/${industry.slug}`),
    provider: {
      '@type': 'Person',
      name: siteConfig.fullName,
      url: absoluteUrl('/')
    }
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(industry.faqs)} />

      <section className="pageHero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Industries', href: '/industries' },
              { label: industry.name }
            ]}
          />
          <span className="eyebrow">{industry.tag}</span>
          <h1>{industry.headline}</h1>
          <p className="lead">{industry.summary}</p>
          <div className="btnRow">
            <Link className="btn btnPrimary" href="/contact">
              Book a Free Strategy Audit
            </Link>
            <Link className="btn btnSecondary" href={industry.primaryService.href}>
              {industry.primaryService.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 40 }}>
          {/* Direct Answer Block for Conversational & Voice Search */}
          <div
            className="card"
            style={{
              background: '#fafafa',
              padding: '26px 30px',
              borderLeft: '4px solid #ff7d00'
            }}
          >
            <span className="eyebrow">{industry.name} Overview</span>
            <h2 style={{ marginTop: 6, marginBottom: 10, fontSize: '1.35rem' }}>
              {industry.directQuestion}
            </h2>
            <p style={{ margin: 0, fontSize: '1rem', lineHeight: 1.7 }}>{industry.directAnswer}</p>
          </div>

          {/* Industry Challenges & Conversational Voice Queries */}
          <div className="grid2" style={{ gap: 24, alignItems: 'stretch' }}>
            <article className="card">
              <span className="tag">Common Growth Bottlenecks</span>
              <h3 style={{ marginTop: 8 }}>Why Do {industry.name} Brands Lose High-Intent Traffic?</h3>
              <ul>
                {industry.challenges.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </article>

            <article className="card" style={{ background: '#fafafa' }}>
              <span className="tag">Conversational &amp; Voice Queries</span>
              <h3 style={{ marginTop: 8 }}>How Do {industry.name} Buyers Search by Voice &amp; AI?</h3>
              <ul>
                {industry.voiceQueries.map((q, idx) => (
                  <li key={idx}>{q}</li>
                ))}
              </ul>
            </article>
          </div>

          {/* 4-Step SEO + AEO + GEO Playbook */}
          <div>
            <span className="eyebrow">Execution Framework</span>
            <h2 style={{ marginTop: 6, marginBottom: 18, fontSize: '1.45rem' }}>
              How Does Our 4-Step {industry.name} Strategy Work?
            </h2>
            <div style={{ border: '1px solid #e9e9e9', borderRadius: 14, overflow: 'hidden' }}>
              {industry.playbook.map((item, idx) => (
                <div
                  key={item.step}
                  style={{
                    padding: '18px 22px',
                    backgroundColor: idx % 2 === 0 ? '#ffffff' : '#fafafa',
                    borderTop: idx === 0 ? 'none' : '1px solid #e9e9e9'
                  }}
                >
                  <strong style={{ display: 'block', fontSize: '1.02rem', marginBottom: 4 }}>
                    0{idx + 1}. {item.step}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.94rem', lineHeight: 1.6 }}>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Portfolio Case Studies */}
          <div>
            <span className="eyebrow">Verified Proof</span>
            <h2 style={{ marginTop: 6, marginBottom: 18, fontSize: '1.45rem' }}>
              {industry.name} Case Studies
            </h2>
            <div className="grid2" style={{ gap: 20 }}>
              {matchingProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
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
                    <span className="tag">{proj.category}</span>
                    <h3 style={{ marginTop: 10, marginBottom: 8, fontSize: '1.1rem', lineHeight: 1.35 }}>
                      {proj.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.85 }}>{proj.result}</p>
                  </div>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#e86e00' }}>
                    {proj.focusKeyword || 'View Case Study'}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Explore Other Industries */}
          <div style={{ borderTop: '1px solid #e9e9e9', paddingTop: 28 }}>
            <h2 style={{ marginBottom: 16, fontSize: '1.3rem' }}>Explore Other Industries</h2>
            <div className="grid3" style={{ gap: 18 }}>
              {otherIndustries.map((other) => (
                <Link
                  key={other.slug}
                  href={`/industries/${other.slug}`}
                  className="card"
                  style={{ textDecoration: 'none', color: 'inherit', display: 'grid', gap: 8 }}
                >
                  <span className="tag">{other.tag}</span>
                  <strong style={{ fontSize: '1rem' }}>{other.name}</strong>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e86e00' }}>
                    {other.focusKeyword}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQ title={`${industry.name} SEO & Growth FAQs`} faqs={industry.faqs} />
      <CTA />
    </>
  );
}
