import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BlogPaginationJump } from '@/components/BlogPaginationJump';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { BlogSearch } from '@/components/BlogSearch';
import { CategorySelect } from '@/components/CategorySelect';
import { JsonLd } from '@/components/JsonLd';
import { getPublishedPosts } from '@/lib/store';
import { breadcrumbSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Digital Marketing & AI SEO Blog (2026) | Muyeed Sifat',
  description: 'Read 2026 guides on AI SEO, GEO, AEO, Google Ads, Meta Ads & WordPress speed built from real client data. Explore the blog today!',
  path: '/blog'
});

export const dynamic = 'force-dynamic';

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; page?: string; lang?: string }> }) {
  const params = await searchParams;
  const rawQuery = (params.q || '').trim();
  const query = rawQuery.toLowerCase();
  const activeCategory = (params.category || '').trim();
  const activeLang: 'en' | 'bn' = params.lang === 'bn' ? 'bn' : 'en';
  const currentPage = Math.max(1, Number(params.page || 1) || 1);
  const perPage = 4; // Enables clear pagination across top and bottom

  const allPostsRaw = await getPublishedPosts();
  const enCount = allPostsRaw.filter((p) => (p.language || 'en') === 'en').length;
  const bnCount = allPostsRaw.filter((p) => p.language === 'bn').length;
  const allPosts = allPostsRaw.filter((p) => (p.language || 'en') === activeLang);

  // Extract all unique categories
  const categoriesSet = new Set<string>();
  allPosts.forEach((p) => {
    (p.categories || []).forEach((c) => {
      if (c) categoriesSet.add(c);
    });
  });
  const allCategories = Array.from(categoriesSet);

  const filtered = allPosts.filter((post) => {
    const postCategories = post.categories || [];
    const postTags = post.tags || [];
    const matchesQuery = !query || `${post.title || ''} ${post.excerpt || ''} ${postTags.join(' ')}`.toLowerCase().includes(query);
    const matchesCategory = !activeCategory || postCategories.includes(activeCategory);
    return matchesQuery && matchesCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = Math.min(currentPage, totalPages);
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  const popular = allPosts.slice(0, 4);

  // Helper to build pagination query URL
  function buildPageUrl(targetPage: number, cat = activeCategory, q = rawQuery, lang = activeLang) {
    const sp = new URLSearchParams();
    if (lang === 'bn') sp.set('lang', 'bn');
    if (q) sp.set('q', q);
    if (cat) sp.set('category', cat);
    if (targetPage > 1) sp.set('page', String(targetPage));
    const str = sp.toString();
    return str ? `/blog?${str}` : '/blog';
  }

  const renderPagination = (position: 'top' | 'bottom') => {
    if (totalPages <= 1) return null;
    return (
      <div className={`pagination ${position === 'top' ? 'paginationTop' : 'paginationBottom'}`} aria-label={`Blog pagination (${position})`}>
        {page > 1 ? (
          <Link href={buildPageUrl(page - 1)} className="paginationArrow" aria-label="Previous page">
            Prev
          </Link>
        ) : (
          <span className="paginationArrow disabled" aria-disabled="true">Prev</span>
        )}

        <BlogPaginationJump
          page={page}
          totalPages={totalPages}
          category={activeCategory}
          query={rawQuery}
          lang={activeLang}
        />

        {page < totalPages ? (
          <Link href={buildPageUrl(page + 1)} className="paginationArrow" aria-label="Next page">
            Next
          </Link>
        ) : (
          <span className="paginationArrow disabled" aria-disabled="true">Next</span>
        )}
      </div>
    );
  };

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Muyeed Sifat Digital Marketing & AI SEO Blog',
    url: absoluteUrl('/blog'),
    author: { '@type': 'Person', name: siteConfig.fullName },
    blogPost: allPosts.slice(0, 10).map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      datePublished: p.publishedAt
    }))
  };

  return (
    <>
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])} />
      <section className="pageHero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
          <span className="eyebrow">Insights &amp; Strategy</span>
          <h1>Digital Marketing Insights for Better Decisions</h1>
          <p className="lead">Practical articles about AI SEO, paid advertising, WordPress and the systems that connect visibility to measurable conversion.</p>
        </div>
      </section>

      <section className="section">
        <div className="container blogLayout">
          {/* Sidebar with interactive Live Search */}
          <aside className="sidebar">
            <BlogSearch
              posts={allPosts.map((p) => ({
                id: p.id,
                title: p.title,
                slug: p.slug,
                excerpt: p.excerpt,
                categories: p.categories,
                publishedAt: p.publishedAt,
                updatedAt: p.updatedAt,
                featuredImage: p.featuredImage
              }))}
              initialQuery={rawQuery}
            />

            <div className="popularList">
              <h3>Popular Articles</h3>
              {popular.map((post) => (
                <Link href={`/blog/${post.slug}`} key={post.id}>
                  {post.title}
                </Link>
              ))}
            </div>
          </aside>

          {/* Main Blog Content Area */}
          <div className="blogMainContent">
            {/* Language Switcher + Category Filter Row */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
              <div className="postModePills" role="group" aria-label="Filter blog language">
                <Link
                  href="/blog"
                  className={`postModeBtn ${activeLang === 'en' ? 'isActiveMode' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  English ({enCount})
                </Link>
                <Link
                  href="/blog?lang=bn"
                  className={`postModeBtn ${activeLang === 'bn' ? 'isActiveMode' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  বাংলা ({bnCount})
                </Link>
              </div>
              <CategorySelect
                categories={allCategories.map((cat) => ({
                  name: cat,
                  count: allPosts.filter((p) => (p.categories || []).includes(cat)).length
                }))}
                activeCategory={activeCategory}
                totalCount={allPosts.length}
                searchQuery={rawQuery}
                lang={activeLang}
              />
            </div>

            {/* Results Status & Top Pagination */}
            <div className="blogListHeader">
              <div className="blogResultsCount">
                {rawQuery || activeCategory ? (
                  <span>
                    Found <strong>{filtered.length}</strong> {filtered.length === 1 ? 'article' : 'articles'}
                    {activeCategory && <> in <em>{activeCategory}</em></>}
                    {rawQuery && <> matching &ldquo;{rawQuery}&rdquo;</>}
                    {' '}
                    <Link href={activeLang === 'bn' ? '/blog?lang=bn' : '/blog'} className="filterResetLink">(Clear filters)</Link>
                  </span>
                ) : (
                  <span>Showing page <strong>{page}</strong> of <strong>{totalPages}</strong> ({filtered.length} total)</span>
                )}
              </div>
              {renderPagination('top')}
            </div>

            {/* Visible Blog Articles — Open Book Reader Spread */}
            <div className="bookReaderShell">
              <div className="bookSpineShadow" aria-hidden="true" />
              {page > 1 ? (
                <Link
                  href={buildPageUrl(page - 1)}
                  className="bookEdgeBtn bookEdgeLeft"
                  aria-label="Turn to previous book page"
                  title="Previous Page"
                >
                  <span aria-hidden="true">‹</span>
                </Link>
              ) : (
                <span className="bookEdgeBtn bookEdgeLeft isDisabled" aria-hidden="true">‹</span>
              )}

              <div className="bookSpreadGrid">
                {visible.map((post, idx) => (
                  <article className={`card blogCard bookPageCard ${idx % 2 === 0 ? 'bookPageLeft' : 'bookPageRight'}`} key={post.id}>
                    <Link href={`/blog/${post.slug}`} className="blogThumbLink" aria-label={`Read ${post.title}`}>
                      <div className="blogThumb">
                        {post.featuredImage ? (
                          <Image
                            src={post.featuredImage}
                            alt={post.featuredAlt || post.title}
                            width={1200}
                            height={630}
                            className="blogThumbImg"
                            sizes="(max-width: 680px) 100vw, (max-width: 980px) 45vw, 380px"
                            priority={page === 1}
                            unoptimized
                          />
                        ) : (
                          <div className="blogThumbPlaceholder">
                            <span>{post.categories?.[0] || 'Article'}</span>
                          </div>
                        )}
                      </div>
                    </Link>

                    <div className="blogCardBody">
                      <div className="blogCardMetaTop" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span className="tag" style={{ margin: 0 }}>{post.categories?.[0] || 'Digital Marketing'}</span>
                        <time dateTime={post.publishedAt || post.updatedAt} className="blogDate" style={{ margin: 0, lineHeight: 1 }}>
                          {new Date(post.publishedAt || post.updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </time>
                      </div>
                      <h2 className="blogCardTitle">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="blogCardExcerpt">{post.excerpt}</p>
                      <div className="metaRow" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span>Muyeed Sifat</span>
                        <span>•</span>
                        <Link className="textLink" href={`/blog/${post.slug}`} style={{ margin: 0, display: 'inline-flex', alignItems: 'center' }}>
                          Read Chapter
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {page < totalPages ? (
                <Link
                  href={buildPageUrl(page + 1)}
                  className="bookEdgeBtn bookEdgeRight"
                  aria-label="Turn to next book page"
                  title="Next Page"
                >
                  <span aria-hidden="true">›</span>
                </Link>
              ) : (
                <span className="bookEdgeBtn bookEdgeRight isDisabled" aria-hidden="true">›</span>
              )}
            </div>

            {visible.length === 0 && (
              <div className="card blogEmptyCard">
                <h2>No articles found</h2>
                <p>No posts match your current search or category filters.</p>
                <Link href="/blog" className="btn btnPrimary" style={{ marginTop: 14 }}>
                  Browse All Articles
                </Link>
              </div>
            )}

            {/* Bottom Pagination */}
            {renderPagination('bottom')}
          </div>
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <div style={{ maxWidth: 860 }}>
            <span className="eyebrow">Editorial Research</span>
            <h2>Practical Playbooks Built From Real Campaign Data</h2>
            <p>Every guide published in this library is written from hands-on client implementation across AI SEO, Answer Engine Optimization, Generative Engine Optimization, Google Ads, Meta Ads, and WordPress performance engineering. Instead of recycling generic definitions, each article breaks down 2026 algorithm updates, structured testing frameworks, conversion tracking setups, and measurable execution checklists you can apply immediately.</p>
            <p style={{ marginTop: 12 }}>Looking for verified campaign outcomes alongside these frameworks? Browse our <Link href="/projects">client case studies</Link>, explore <Link href="/services/ai-seo">AI SEO services</Link>, or review <Link href="/industries">industry-specific growth strategies</Link>.</p>
            {activeLang === 'en' && bnCount > 0 && (
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border, #e5e7eb)' }}>
                <p style={{ marginBottom: 8, fontWeight: 600 }}>বাংলা রিসোর্স (Bangla Guides for Bangladesh Businesses):</p>
                <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', listStyle: 'none', padding: 0, margin: 0 }}>
                  {allPostsRaw
                    .filter((p) => p.language === 'bn')
                    .map((bp) => (
                      <li key={bp.slug}>
                        <Link href={`/blog/${bp.slug}`}>{bp.title}</Link>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <FAQ
        title="Digital Marketing Blog Questions"
        faqs={[
          { question: 'What topics do you cover?', answer: 'The blog covers AI SEO, AEO, GEO, Google Ads, Meta Ads, WordPress and conversion-focused digital marketing.' },
          { question: 'Do you cover AI search and GEO?', answer: 'Yes. AI search visibility, AEO and GEO are covered alongside traditional SEO foundations.' },
          { question: 'Do you publish PPC guides?', answer: 'Yes. Google Ads and Meta Ads content focuses on campaign structure, targeting, testing, measurement and landing-page alignment.' },
          { question: 'Are the WordPress articles for developers?', answer: 'Most WordPress content is written from a marketing and website-performance perspective rather than deep custom development.' },
          { question: 'Can I suggest an article topic?', answer: 'Yes. Use the contact page to suggest a question or topic related to digital marketing or WordPress.' }
        ]}
      />
      <CTA title="Need Help Beyond the Articles?" text="Turn the strategy into implementation across AI SEO, Google Ads, Meta Ads or WordPress support." />
    </>
  );
}
