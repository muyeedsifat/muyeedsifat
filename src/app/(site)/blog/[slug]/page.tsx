import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArticleBlocks } from '@/components/ArticleBlocks';
import { BlogPostBookWrapper } from '@/components/BlogPostBookWrapper';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import { absoluteUrl, siteConfig } from '@/lib/site';
import { getPostBySlug, getPublishedPosts } from '@/lib/store';
import { faqSchema, postMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return post ? postMetadata(post) : {};
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  // Load other published articles in the same language for prev/next post navigation + related articles
  const allPostsRaw = await getPublishedPosts().catch(() => []);
  const postLang = post.language || 'en';
  const allPosts = allPostsRaw.filter((p) => (p.language || 'en') === postLang);
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex > 0 ? { slug: allPosts[currentIndex - 1].slug, title: allPosts[currentIndex - 1].title } : null;
  const nextPost = currentIndex >= 0 && currentIndex < allPosts.length - 1
    ? { slug: allPosts[currentIndex + 1].slug, title: allPosts[currentIndex + 1].title }
    : null;
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);

  let customSchema: unknown = null;
  if (post.customSchema) {
    try {
      customSchema = JSON.parse(post.customSchema);
    } catch {
      customSchema = null;
    }
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': post.schemaType === 'Article' ? 'Article' : 'BlogPosting',
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    inLanguage: postLang === 'bn' ? 'bn-BD' : 'en',
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Person', name: post.author || siteConfig.fullName, url: absoluteUrl('/') },
    publisher: { '@type': 'Person', name: siteConfig.fullName, url: absoluteUrl('/') },
    mainEntityOfPage: post.canonicalUrl || absoluteUrl(`/blog/${post.slug}`),
    ...(post.featuredImage ? { image: [absoluteUrl(post.featuredImage)] } : {})
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      {(post.faqs || []).length > 0 && <JsonLd data={faqSchema(post.faqs || [])} />}
      {customSchema && <JsonLd data={customSchema} />}

      <article lang={postLang === 'bn' ? 'bn' : 'en'}>
        <header className="articleHero">
          <div className="container">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.title }]} />
            <span className="tag">{post.categories?.[0] || 'Digital Marketing'}</span>
            <h1 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.45rem)', lineHeight: 1.2, maxWidth: '100%' }}>{post.title}</h1>
            <p className="lead" style={{ maxWidth: '100%' }}>{post.excerpt}</p>
            <div className="metaRow">
              <span>By {post.author || siteConfig.fullName}</span>
              <span>•</span>
              <time dateTime={post.publishedAt || post.updatedAt}>
                {new Date(post.publishedAt || post.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>
            {post.featuredImage && (
              <div className="articleFeatured" style={{ width: '100%', maxWidth: '100%' }}>
                <Image
                  src={post.featuredImage}
                  alt={post.featuredAlt || post.title}
                  width={1200}
                  height={630}
                  priority
                  sizes="(max-width: 900px) 100vw, 1120px"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  unoptimized
                />
              </div>
            )}
          </div>
        </header>

        <section className="section blogPostSection" style={{ paddingTop: 20 }}>
          <div className="container blogPostLayout">
            <div style={{ minWidth: 0 }}>
              {post.content && post.content.length > 200 ? (
                <BlogPostBookWrapper
                  html={post.content}
                  title={post.title}
                  prevPost={prevPost}
                  nextPost={nextPost}
                />
              ) : (
                <ArticleBlocks blocks={post.blocks || []} />
              )}

              {(() => {
                const hay = `${post.slug} ${(post.categories || []).join(' ')} ${post.focusKeyword || ''}`.toLowerCase();
                let target = {
                  badge: 'AI SEO, AEO & GEO',
                  copy: 'Want your brand ranking on Google and cited inside AI Overviews and ChatGPT? Explore my',
                  anchor: 'AI SEO & GEO services',
                  href: '/services/ai-seo',
                  cta: 'Get an AI SEO Audit'
                };
                if (hay.includes('local seo') || hay.includes('google business')) {
                  target = {
                    badge: 'Local SEO & Map Pack',
                    copy: 'Ready to turn Map Pack impressions into daily phone calls and bookings? Check out my',
                    anchor: 'Local SEO & GBP services',
                    href: '/services/local-seo',
                    cta: 'Grow Local Calls'
                  };
                } else if (hay.includes('faceted') || hay.includes('technical seo') || hay.includes('crawl')) {
                  target = {
                    badge: 'Technical SEO',
                    copy: 'Need to eliminate crawl bloat, fix canonicals, and scale clean indexation? See my',
                    anchor: 'Technical SEO services',
                    href: '/services/technical-seo',
                    cta: 'Fix Technical SEO'
                  };
                } else if (hay.includes('google ads') || hay.includes('ppc') || hay.includes('value-based') || hay.includes('pmax')) {
                  target = {
                    badge: 'Google Ads & PPC',
                    copy: 'Stop wasting ad spend on low-intent clicks and scale qualified pipeline with my',
                    anchor: 'Google Ads management',
                    href: '/services/google-ads',
                    cta: 'Audit My Google Ads'
                  };
                } else if (hay.includes('meta ads') || hay.includes('creative testing') || hay.includes('audience')) {
                  target = {
                    badge: 'Meta Ads & ROAS',
                    copy: 'Want structured creative testing that lowers CPA and scales Facebook & Instagram ROAS? Explore my',
                    anchor: 'Meta Ads services',
                    href: '/services/meta-ads',
                    cta: 'Scale Meta Ads'
                  };
                } else if (hay.includes('wordpress') || hay.includes('core web vitals') || hay.includes('speed')) {
                  target = {
                    badge: 'Web & Speed Optimization',
                    copy: 'Need sub-second Core Web Vitals and higher landing page conversions? Explore my',
                    anchor: 'WordPress development services',
                    href: '/services/wordpress-development',
                    cta: 'Speed Up My Site'
                  };
                }

                return (
                  <aside className="blogEndCtaCard" aria-label="Recommended Service">
                    <div className="blogEndCtaInner">
                      <div className="blogEndCtaText">
                        <span className="blogEndCtaBadge">{target.badge}</span>
                        <p>
                          {target.copy}{' '}
                          <Link href={target.href} className="blogEndCtaLink">
                            {target.anchor}
                          </Link>
                          .
                        </p>
                      </div>
                      <Link href={target.href} className="blogEndCtaBtn">
                        {target.cta}
                      </Link>
                    </div>
                  </aside>
                );
              })()}
            </div>

            <aside className="blogServiceSidebar" aria-label="Relevant Services">
              <div className="card" style={{ padding: '20px', display: 'grid', gap: 14, background: '#f8fafc' }}>
                <div>
                  <span className="eyebrow">Recommended Services</span>
                  <h3 style={{ margin: '6px 0 0', fontSize: '1.1rem' }}>Grow With Muyeed</h3>
                </div>
                {[
                  {
                    title: 'AI SEO, AEO & GEO',
                    desc: 'Rank on Google Search, AI Overviews, and ChatGPT citations.',
                    href: '/services/ai-seo',
                    match: 'AI SEO'
                  },
                  {
                    title: 'Google Ads Management',
                    desc: 'High-intent search & value-based bidding for qualified leads.',
                    href: '/services/google-ads',
                    match: 'Google Ads'
                  },
                  {
                    title: 'Meta Ads Management',
                    desc: 'Creative testing & retargeting funnels built for ROAS.',
                    href: '/services/meta-ads',
                    match: 'Meta Ads'
                  },
                  {
                    title: 'WordPress Development',
                    desc: 'Fast Core Web Vitals & high-converting landing pages.',
                    href: '/services/wordpress-development',
                    match: 'WordPress'
                  }
                ]
                  .sort((a, b) => {
                    const cats = (post.categories || []).join(' ').toLowerCase();
                    const aMatch = cats.includes(a.match.toLowerCase()) ? -1 : 0;
                    const bMatch = cats.includes(b.match.toLowerCase()) ? -1 : 0;
                    return aMatch | bMatch;
                  })
                  .slice(0, 3)
                  .map((svc) => (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      style={{
                        display: 'block',
                        padding: '14px',
                        borderRadius: 10,
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        textDecoration: 'none',
                        color: 'inherit'
                      }}
                    >
                      <strong style={{ display: 'block', fontSize: '0.95rem', marginBottom: 4 }}>
                        {svc.title}
                      </strong>
                      <span style={{ display: 'block', fontSize: '0.84rem', opacity: 0.78, lineHeight: 1.45 }}>
                        {svc.desc}
                      </span>
                    </Link>
                  ))}
                <Link href="/contact" className="btn btnPrimary" style={{ textAlign: 'center' }}>
                  Book Free Audit
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </article>

      {(post.faqs || []).length > 0 && <FAQ title={`${post.title} FAQs`} faqs={post.faqs || []} />}

      {/* Relevant Articles & Strategic Playbooks */}
      {relatedPosts.length > 0 && (
        <section className="section sectionSoft">
          <div className="container">
            <div className="center">
              <span className="eyebrow">Relevant Articles &amp; Strategic Playbooks</span>
              <h2>Related Marketing Insights &amp; Guides</h2>
              <p className="lead" style={{ maxWidth: 680, margin: '8px auto 0' }}>
                Explore complementary technical playbooks, optimization blueprints, and search intelligence articles.
              </p>
            </div>
            <div className="grid3" style={{ marginTop: 32 }}>
              {relatedPosts.map((rel) => (
                <article
                  className="card blogCard"
                  key={rel.slug}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '22px',
                    borderRadius: '16px',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px -2px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  {rel.featuredImage && (
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        height: '180px',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        marginBottom: '16px',
                        backgroundColor: '#f1f5f9',
                      }}
                    >
                      <Image
                        src={rel.featuredImage}
                        alt={rel.featuredAlt || rel.title}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
                    <span className="tag" style={{ margin: 0 }}>
                      {rel.categories?.[0] || 'Digital Marketing'}
                    </span>
                    {rel.publishedAt && (
                      <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
                        {new Date(rel.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.12rem', lineHeight: 1.35, marginBottom: '10px', fontWeight: 750, color: '#0f172a' }}>
                    <Link href={`/blog/${rel.slug}`} className="hoverUnderline" style={{ color: 'inherit', textDecoration: 'none' }}>
                      {rel.title}
                    </Link>
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.55, marginBottom: '16px', flexGrow: 1 }}>
                    {rel.excerpt || rel.metaDescription}
                  </p>
                  <div style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
                    <Link
                      className="textLink"
                      href={`/blog/${rel.slug}`}
                      style={{ fontWeight: 650, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                    >
                      <span>Read Guide</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="center" style={{ marginTop: 36 }}>
              <Link className="btn btnSecondary" href="/blog">
                Explore All Strategy Articles
              </Link>
            </div>
          </div>
        </section>
      )}

      {(() => {
        const hay = `${post.slug} ${(post.categories || []).join(' ')} ${post.focusKeyword || ''}`.toLowerCase();
        if (hay.includes('local seo') || hay.includes('google business')) {
          return (
            <CTA
              title="Ready to Capture More Map Pack Calls & Local Leads?"
              text="Turn these Local SEO & Google Business Profile strategies into top-3 Map Pack rankings and qualified phone calls."
              href="/services/local-seo"
              buttonLabel="Explore Local SEO Service"
            />
          );
        }
        if (hay.includes('faceted') || hay.includes('technical seo') || hay.includes('crawl')) {
          return (
            <CTA
              title="Need Help Fixing Technical SEO & Crawl Bloat?"
              text="Eliminate duplicate parameters, sharpen your schema graph, and unlock cleaner organic indexation across your catalog."
              href="/services/technical-seo"
              buttonLabel="Explore Technical SEO Service"
            />
          );
        }
        if (hay.includes('google ads') || hay.includes('ppc') || hay.includes('value-based') || hay.includes('pmax')) {
          return (
            <CTA
              title="Want Lower Google Ads CPA & Higher Qualified ROAS?"
              text="Get hands-on campaign restructuring, negative keyword hygiene, and Value-Based Bidding built around real revenue."
              href="/services/google-ads"
              buttonLabel="Explore Google Ads Service"
            />
          );
        }
        if (hay.includes('meta ads') || hay.includes('creative testing') || hay.includes('audience')) {
          return (
            <CTA
              title="Ready to Scale Your Meta Ads Creative & ROAS?"
              text="Build a repeatable Facebook and Instagram creative testing engine that lowers acquisition cost and scales winning angles."
              href="/services/meta-ads"
              buttonLabel="Explore Meta Ads Service"
            />
          );
        }
        if (hay.includes('wordpress') || hay.includes('core web vitals') || hay.includes('speed')) {
          return (
            <CTA
              title="Need Faster WordPress Speed & Higher Conversions?"
              text="Pass Core Web Vitals on mobile, cut render-blocking bloat, and turn more organic and paid clicks into leads."
              href="/services/wordpress-development"
              buttonLabel="Explore WordPress Service"
            />
          );
        }
        return (
          <CTA
            title="Ready to Win Google Rankings & AI Search Citations?"
            text="Combine technical SEO, Answer Engine Optimization, and Generative Engine Optimization into one revenue-focused system."
            href="/services/ai-seo"
            buttonLabel="Explore AI SEO Service"
          />
        );
      })()}
    </>
  );
}
