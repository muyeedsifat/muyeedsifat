import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { ProjectsFilter } from '@/components/ProjectsFilter';
import { KeywordRankingsShowcase } from '@/components/KeywordRankingsShowcase';
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';
import { getProjects } from '@/lib/store';

export const metadata: Metadata = pageMetadata({
  title: 'Digital Marketing Case Studies & Projects | Muyeed',
  description: 'Explore 21 verified digital marketing case studies across AI SEO, Google Ads, Meta Ads & WordPress speed. Request a free audit!',
  path: '/projects'
});

export const dynamic = 'force-dynamic';

const faqs = [
  { question: 'Do project pages include performance metrics?', answer: 'Where confidentiality and verified data allow it, case studies can include traffic, visibility, lead or conversion improvements.' },
  { question: 'Can I request a similar project?', answer: 'Yes. Use the contact page and reference the project or service closest to what you need.' },
  { question: 'Do you work with existing campaigns or websites?', answer: 'Yes. Projects can begin with audits, restructuring, optimization or complete rebuilds depending on the current situation.' },
  { question: 'Can a project combine multiple services?', answer: 'Yes. For example, a Google Ads project can include WordPress landing-page improvements where the click experience needs work.' },
  { question: 'Do you provide ongoing support after a project?', answer: 'Yes. Monthly support can follow a one-time project when continuous optimization is useful.' }
];

export default async function ProjectsPage() {
  const rawProjects = await getProjects().catch(() => []);
  const projects = rawProjects.map((p) => ({
    ...p,
    description: '',
    screenshots: [],
    proofCount: p.screenshots?.length || 0
  }));

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Digital Marketing Case Studies & Projects',
    url: absoluteUrl('/projects'),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: rawProjects.slice(0, 12).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: p.title,
        url: absoluteUrl(`/projects/${p.slug}`)
      }))
    }
  };

  return (
    <>
      <JsonLd data={collectionSchema} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Projects', path: '/projects' }])} />
      <section className="pageHero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Projects' }]} />
          <span className="eyebrow">Portfolio &amp; Case Studies</span>
          <h1>Digital Marketing Projects and Results</h1>
          <p className="lead">
            Explore verified work across AI SEO, Google Ads, Meta Ads and WordPress support, with the focus kept on measurable business outcomes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ProjectsFilter initialProjects={projects} />
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <div style={{ maxWidth: 860 }}>
            <span className="eyebrow">Verification Standards</span>
            <h2>How Every Case Study Metric Is Tracked and Verified</h2>
            <p>Every project showcased above is backed by first-party analytics from Google Search Console, Google Business Profile insights, Google Analytics 4, Shopify or WooCommerce order logs, and live ad platform reporting. Rather than cherry-picking vanity impressions, each case study documents the starting diagnostic bottlenecks, the exact technical and content changes deployed, and the resulting lift in qualified clicks, phone calls, rankings, AI Overview citations, or tracked sales.</p>
            <p style={{ marginTop: 12 }}>Click any project card to preview verified performance screenshots, or open the dedicated case study page for the full breakdown, keyword rankings, and strategic takeaways.</p>
          </div>
        </div>
      </section>

      <KeywordRankingsShowcase />

      <FAQ title="Project Questions" faqs={faqs} />
      <CTA title="Have a Similar Project in Mind?" text="Share your goals and current setup. I’ll help map the most practical next step." />
    </>
  );
}
