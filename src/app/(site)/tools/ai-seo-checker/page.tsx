import type { Metadata } from 'next';
import { AiSeoCheckerTool } from '@/components/AiSeoCheckerTool';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Free AI SEO, GEO & llms.txt Checker Tool | Muyeed Sifat',
  description: 'Run a free instant AI SEO & GEO check on any URL. Inspect llms.txt, AI bot access, JSON-LD schema, H1, and meta tags in seconds!',
  path: '/tools/ai-seo-checker',
});

const toolFaqs = [
  {
    question: 'What does the Free AI SEO & GEO Checker inspect?',
    answer: 'It checks your live URL for /llms.txt availability, AI retrieval crawler permissions in robots.txt (OAI-SearchBot, GPTBot, PerplexityBot, Google-Extended), JSON-LD schema types, H1 count, canonical URL, and meta title/description length.',
  },
  {
    question: 'Why does llms.txt matter for ChatGPT and AI search?',
    answer: 'An llms.txt file gives autonomous AI browsing agents a concise Markdown directory of your core commercial pages, pricing, and documentation without clutter.',
  },
  {
    question: 'Is this tool completely free with no signup?',
    answer: 'Yes. You can test any public URL directly in your browser without creating an account or entering an email.',
  },
];

export default function AiSeoCheckerPage() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Free AI SEO, GEO & llms.txt Checker',
    url: absoluteUrl('/tools/ai-seo-checker'),
    applicationCategory: 'SEOApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Person', name: siteConfig.fullName, url: absoluteUrl('/') },
  };

  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={faqSchema(toolFaqs)} />

      <section className="pageHero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Free AI SEO Checker' }]} />
          <span className="eyebrow">Free Interactive Tool • No Signup Required</span>
          <h1>Free AI SEO, GEO &amp; llms.txt Checker</h1>
          <p className="lead">
            Test any website in seconds to see if ChatGPT, Perplexity, and Google AI Overviews can crawl your pages, parse your schema, and read your <code>/llms.txt</code>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AiSeoCheckerTool />
        </div>
      </section>

      <FAQ title="AI SEO Checker FAQs" faqs={toolFaqs} />
      <CTA />
    </>
  );
}
