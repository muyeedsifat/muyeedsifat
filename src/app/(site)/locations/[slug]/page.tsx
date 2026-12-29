import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { ProjectCard } from '@/components/ProjectCard';
import { locationsData } from '@/data/locations';
import { projects } from '@/data/projects';
import { faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export function generateStaticParams() {
  return locationsData.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = locationsData.find((l) => l.slug === slug);
  if (!location) {
    return pageMetadata({
      title: 'Location Not Found | Muyeed Sifat',
      description: 'The requested location page could not be found.',
      path: `/locations/${slug}`,
      noIndex: true
    });
  }
  return pageMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
    ...(location.slug === 'global-remote' ? { bnPath: '/bn' } : {})
  });
}

export default async function LocationDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = locationsData.find((l) => l.slug === slug);
  if (!location) notFound();

  const matchingProjects = projects.filter((p) => location.projectSlugs.includes(p.slug));
  const otherLocations = locationsData.filter((l) => l.slug !== location.slug).slice(0, 3);

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${location.name} Digital Marketing & AI SEO`,
    serviceType: location.focusKeyword,
    description: location.metaDescription,
    provider: {
      '@type': 'Person',
      name: siteConfig.fullName,
      url: absoluteUrl('/')
    },
    areaServed: {
      '@type': 'Place',
      name: location.name
    },
    url: absoluteUrl(`/locations/${location.slug}`)
  };

  return (
    <>
      <JsonLd data={schemaData} />
      <JsonLd data={faqSchema(location.faqs)} />

      <section className="pageHero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Locations', href: '/locations' },
              { label: location.name }
            ]}
          />
          <span className="eyebrow">{location.tag}</span>
          <h1>{location.headline}</h1>
          <p className="lead">{location.summary}</p>
          <p style={{ marginTop: 10, fontSize: '0.92rem', color: '#4B4B50', fontWeight: 600 }}>
            Primary Markets Covered: {location.marketsCovered}
          </p>
          <div className="btnRow" style={{ marginTop: 22 }}>
            <Link className="btn btnPrimary" href="/contact">
              Request {location.name} Growth Audit
            </Link>
            <Link className="btn btnSecondary" href={location.primaryService.href}>
              {location.primaryService.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 36 }}>
          {/* AEO & Voice Search Direct Answer Block */}
          <div
            className="card"
            style={{
              background: '#fafafa',
              borderLeft: '4px solid #F97316',
              padding: '28px 30px'
            }}
          >
            <span className="tag" style={{ marginBottom: 10 }}>
              {location.name} Strategy Overview
            </span>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 10 }}>{location.directQuestion}</h2>
            <p style={{ fontSize: '1.02rem', lineHeight: 1.7, margin: '0 0 18px' }}>
              {location.directAnswer}
            </p>
            <div style={{ borderTop: '1px solid #e4e4e7', paddingTop: 16 }}>
              <strong style={{ display: 'block', fontSize: '0.88rem', marginBottom: 8 }}>
                Common {location.name} Search &amp; AI Queries Targeted:
              </strong>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}>
                {location.voiceQueries.map((q) => (
                  <li key={q} style={{ fontSize: '0.94rem', lineHeight: 1.55 }}>
                    &ldquo;{q}&rdquo;
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Regional Challenges vs Execution Playbook */}
          <div className="grid2" style={{ gap: 24, alignItems: 'stretch' }}>
            <article className="card">
              <span className="tag">Market Bottlenecks</span>
              <h2 style={{ fontSize: '1.3rem', marginTop: 10, marginBottom: 14 }}>
                What Holds {location.name} Growth Back
              </h2>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 12 }}>
                {location.challenges.map((c) => (
                  <li key={c} style={{ lineHeight: 1.65 }}>
                    {c}
                  </li>
                ))}
              </ul>
            </article>

            <article className="card">
              <span className="tag">Execution Playbook</span>
              <h2 style={{ fontSize: '1.3rem', marginTop: 10, marginBottom: 14 }}>
                How We Win in {location.name}
              </h2>
              <div style={{ display: 'grid', gap: 14 }}>
                {location.playbook.map((step, i) => (
                  <div
                    key={step.step}
                    style={{
                      paddingBottom: i === location.playbook.length - 1 ? 0 : 12,
                      borderBottom: i === location.playbook.length - 1 ? 'none' : '1px solid #e4e4e7'
                    }}
                  >
                    <strong style={{ display: 'block', fontSize: '0.98rem', marginBottom: 4 }}>
                      0{i + 1}. {step.step}
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.93rem', lineHeight: 1.6 }}>{step.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Verified Regional Case Studies */}
          <div>
            <span className="eyebrow">Verified Regional Proof</span>
            <h2 style={{ marginTop: 6, marginBottom: 18, fontSize: '1.45rem' }}>
              {location.name} Client Case Studies
            </h2>
            <div className={matchingProjects.length >= 3 ? 'grid3' : 'grid2'} style={{ gap: matchingProjects.length >= 3 ? 22 : 20 }}>
              {matchingProjects.map((proj, idx) => (
                <ProjectCard
                  key={proj.slug}
                  slug={proj.slug}
                  category={proj.category}
                  title={proj.title}
                  description=""
                  result={proj.result}
                  client={proj.client}
                  timeline={proj.timeline}
                  metrics={proj.metrics}
                  featuredImage={proj.featuredImage}
                  featuredAlt={proj.featuredAlt}
                  proofCount={proj.screenshots?.length || 0}
                  tags={proj.tags}
                  index={idx}
                />
              ))}
            </div>
          </div>

          {/* Dedicated Dhaka Landing Pages (Bangladesh Location Page) */}
          {location.slug === 'global-remote' && (
            <div style={{ borderTop: '1px solid var(--line, #e4e4e7)', paddingTop: 28 }}>
              <span className="eyebrow">Dhaka Dedicated Landing Pages</span>
              <h2 style={{ marginTop: 6, marginBottom: 16, fontSize: '1.35rem' }}>
                Specialized Dhaka Services
              </h2>
              <div className="grid3" style={{ gap: 18 }}>
                <Link
                  href="/digital-marketer-dhaka"
                  className="card"
                  style={{ display: 'block', padding: 20, textDecoration: 'none', color: 'inherit' }}
                >
                  <span className="tag" style={{ marginBottom: 8 }}>Dhaka Marketing</span>
                  <strong style={{ display: 'block', fontSize: '1.08rem', marginBottom: 6 }}>
                    Digital Marketer Dhaka
                  </strong>
                  <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.5, display: 'block' }}>
                    AI SEO, Local SEO, Google Ads, and Meta Ads tailored for Dhaka businesses and remote teams.
                  </span>
                </Link>
                <Link
                  href="/web-developer-dhaka"
                  className="card"
                  style={{ display: 'block', padding: 20, textDecoration: 'none', color: 'inherit' }}
                >
                  <span className="tag" style={{ marginBottom: 8 }}>Dhaka Web Engineering</span>
                  <strong style={{ display: 'block', fontSize: '1.08rem', marginBottom: 6 }}>
                    Web Developer Dhaka
                  </strong>
                  <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.5, display: 'block' }}>
                    Fast WordPress websites, WooCommerce builds, Core Web Vitals, and SEO-ready landing pages.
                  </span>
                </Link>
                <Link
                  href="/bn"
                  className="card"
                  style={{ display: 'block', padding: 20, textDecoration: 'none', color: 'inherit' }}
                >
                  <span className="tag" style={{ marginBottom: 8 }}>বাংলা সংস্করণ (Bangla)</span>
                  <strong style={{ display: 'block', fontSize: '1.08rem', marginBottom: 6 }}>
                    ঢাকায় ডিজিটাল মার্কেটিং ও ওয়েব সার্ভিস
                  </strong>
                  <span style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.5, display: 'block' }}>
                    ঢাকা ও বাংলাদেশের ব্যবসার জন্য বাংলায় AI SEO, Paid Ads ও WordPress প্যাকেজ দেখুন।
                  </span>
                </Link>
              </div>
            </div>
          )}

          {/* Explore Other Markets */}
          <div style={{ borderTop: '1px solid #e4e4e7', paddingTop: 28 }}>
            <h2 style={{ marginBottom: 16, fontSize: '1.3rem' }}>Explore Other Markets</h2>
            <div className="grid3" style={{ gap: 16 }}>
              {otherLocations.map((other) => (
                <Link
                  key={other.slug}
                  href={`/locations/${other.slug}`}
                  className="card"
                  style={{ display: 'block', padding: 18, textDecoration: 'none', color: 'inherit' }}
                >
                  <span className="tag" style={{ marginBottom: 8 }}>{other.tag}</span>
                  <strong style={{ display: 'block', fontSize: '1.02rem', marginBottom: 6 }}>
                    {other.name}
                  </strong>
                  <span style={{ fontSize: '0.88rem', opacity: 0.78, lineHeight: 1.5, display: 'block' }}>
                    {other.summary}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQ title={`${location.name} Digital Marketing FAQs`} faqs={location.faqs} />
      <CTA
        title={`Ready to Scale in ${location.name}?`}
        text={`Tell me about your ${location.name} target market and goals, and I will map out the highest-ROI path across AI SEO, Paid Media, and web conversion.`}
      />
    </>
  );
}
