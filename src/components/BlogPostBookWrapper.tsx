'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

interface NavPostRef {
  slug: string;
  title: string;
}

interface TocItem {
  id: string;
  text: string;
  level: 'h2' | 'h3';
  bookPage: number;
}

interface BlogPostBookWrapperProps {
  html: string;
  title: string;
  prevPost?: NavPostRef | null;
  nextPost?: NavPostRef | null;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function splitGranularBlocks(htmlWithIds: string): string[] {
  const rawBlocks = htmlWithIds
    .match(/<(?:h[1-6]|p|ul|ol|figure|blockquote|table)[\s\S]*?<\/(?:h[1-6]|p|ul|ol|figure|blockquote|table)>/gi) || [htmlWithIds];

  const granular: string[] = [];
  for (const block of rawBlocks) {
    // Split long <p> blocks (> 75 words) by sentence so they pack evenly without overflowing or leaving blank space
    if (/^<p[\s>]/i.test(block)) {
      const inner = block.replace(/^<p[^>]*>|<\/p>$/gi, '').trim();
      const plainWords = inner.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
      if (plainWords > 75) {
        // Split safely at ". " outside tags
        const sentences = inner.split(/(?<=[.!?])\s+(?=[A-Z<])/);
        let cur = '';
        let curW = 0;
        for (const s of sentences) {
          const sw = s.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
          if (cur && curW + sw > 65) {
            granular.push(`<p>${cur}</p>`);
            cur = s;
            curW = sw;
          } else {
            cur = cur ? `${cur} ${s}` : s;
            curW += sw;
          }
        }
        if (cur) granular.push(`<p>${cur}</p>`);
        continue;
      }
    }

    // Split <ul>/<ol> into groups of max 2 <li> items so lists flow smoothly across pages
    if (/^<(ul|ol)[\s>]/i.test(block)) {
      const tag = /^<ol/i.test(block) ? 'ol' : 'ul';
      const items = block.match(/<li[\s\S]*?<\/li>/gi);
      if (items && items.length > 2) {
        for (let i = 0; i < items.length; i += 2) {
          granular.push(`<${tag}>${items.slice(i, i + 2).join('')}</${tag}>`);
        }
        continue;
      }
    }

    granular.push(block);
  }
  return granular;
}

function buildBookData(rawHtml: string): { webHtml: string; bookPages: string[]; toc: TocItem[] } {
  let secCounter = 0;
  const headingMeta: { id: string; text: string; level: 'h2' | 'h3' }[] = [];

  const htmlWithIds = rawHtml.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (full, tag, attrs, inner) => {
    const cleanText = decodeHtmlEntities(inner.replace(/<[^>]+>/g, '').trim());
    const id = `sec-${secCounter++}`;
    const level = tag.toLowerCase() as 'h2' | 'h3';
    headingMeta.push({ id, text: cleanText, level });
    const cleanAttrs = attrs.replace(/\s+id=["'][^"']*["']/i, '');
    return `<${tag}${cleanAttrs} id="${id}">${inner}</${tag}>`;
  });

  const blocks = splitGranularBlocks(htmlWithIds);
  const contentPages: string[] = [];
  let buffer = '';
  let wordCount = 0;

  for (const block of blocks) {
    const hasImg = /<figure|<img/i.test(block);
    const bw = block.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length + (hasImg ? 95 : 0);
    const isHeading = /^<h[1-6]/i.test(block);
    if (buffer && (wordCount + bw > 175 || (isHeading && wordCount > 130))) {
      contentPages.push(buffer);
      buffer = block;
      wordCount = bw;
    } else {
      buffer = buffer ? `${buffer}\n${block}` : block;
      wordCount += bw;
    }
  }
  if (buffer) contentPages.push(buffer);
  if (contentPages.length === 0) contentPages.push(htmlWithIds);

  const toc: TocItem[] = headingMeta.map((h) => {
    const foundIdx = contentPages.findIndex((pg) => pg.includes(`id="${h.id}"`));
    return {
      id: h.id,
      text: h.text,
      level: h.level,
      bookPage: foundIdx >= 0 ? foundIdx + 2 : 2,
    };
  });

  const allPages = ['__TOC__', ...contentPages];
  if (allPages.length % 2 !== 0) {
    allPages.push('<p class="openBookEndNote">End of article. Explore our recommended services or turn to the next guide below.</p>');
  }

  return {
    webHtml: htmlWithIds,
    bookPages: allPages,
    toc,
  };
}

export function BlogPostBookWrapper({ html, title, prevPost, nextPost }: BlogPostBookWrapperProps) {
  const { webHtml, bookPages, toc } = useMemo(() => buildBookData(html), [html]);
  const [spreadStart, setSpreadStart] = useState(0);
  const [flipDir, setFlipDir] = useState<'next' | 'prev' | ''>('');
  const [mode, setMode] = useState<'book' | 'web'>('web');
  const [menuHidden, setMenuHidden] = useState(true);
  const [tocOpen, setTocOpen] = useState(false);
  const shellRef = useRef<HTMLDivElement | null>(null);

  const totalPages = bookPages.length;

  useEffect(() => {
    if (mode === 'book' && menuHidden) {
      document.documentElement.setAttribute('data-menu-hidden', 'true');
    } else {
      document.documentElement.removeAttribute('data-menu-hidden');
    }
    return () => {
      document.documentElement.removeAttribute('data-menu-hidden');
    };
  }, [mode, menuHidden]);

  const centerBookView = () => {
    if (shellRef.current) {
      shellRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const switchToBook = () => {
    setMode('book');
    setMenuHidden(true);
    setTimeout(centerBookView, 60);
  };

  const jumpToBookPage = (oneBasedPage: number) => {
    setTocOpen(false);
    const evenStart = Math.max(0, Math.min(totalPages - 2, Math.floor((oneBasedPage - 1) / 2) * 2));
    if (evenStart === spreadStart) return;
    setFlipDir(evenStart > spreadStart ? 'next' : 'prev');
    setSpreadStart(evenStart);
    centerBookView();
    setTimeout(() => setFlipDir(''), 300);
  };

  const turnSpread = (dir: 'next' | 'prev' | 'first') => {
    if (dir === 'first') jumpToBookPage(1);
    else if (dir === 'next' && spreadStart + 2 < totalPages) jumpToBookPage(spreadStart + 3);
    else if (dir === 'prev' && spreadStart - 2 >= 0) jumpToBookPage(spreadStart - 1);
  };

  const renderPageBody = (zeroIdx: number) => {
    const content = bookPages[zeroIdx];
    if (content === '__TOC__') {
      return (
        <div className="openBookBodyClip postBookTocPage">
          <span className="eyebrow" style={{ marginBottom: 4 }}>Contents</span>
          <h2 className="postBookTocHeading">Table of Contents</h2>
          <ul className="postBookTocList">
            {toc.map((item) => (
              <li key={item.id} className={item.level === 'h3' ? 'isSubToc' : ''}>
                <button
                  type="button"
                  onClick={() => jumpToBookPage(item.bookPage)}
                  className="postBookTocItemBtn"
                >
                  <span className="tocLabel">{item.text}</span>
                  <span className="tocPageNum">p. {item.bookPage}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      );
    }
    return (
      <div
        className="articleContent openBookBodyClip"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  };

  const hasPrev = spreadStart > 0;
  const hasNext = spreadStart + 2 < totalPages;

  return (
    <div ref={shellRef} className={mode === 'book' ? 'postBookShell' : 'postWebShell'}>
      {/* Mode Switcher Bar: Left (Modes) | Center (Full-Text Contents Dropdown) | Right (Back to Page 1 + Menu) */}
      <div className="postModeToolbar" role="region" aria-label="Reading mode controls">
        <div className="postModePills">
          <button
            type="button"
            onClick={() => setMode('web')}
            className={`postModeBtn ${mode === 'web' ? 'isActiveMode' : ''}`}
          >
            Web Mode
          </button>
          <button
            type="button"
            onClick={switchToBook}
            className={`postModeBtn ${mode === 'book' ? 'isActiveMode' : ''}`}
          >
            Book Mode
          </button>
        </div>

        {mode === 'book' && toc.length > 0 && (
          <div className="postTocDropdownWrap">
            <button
              type="button"
              onClick={() => setTocOpen((o) => !o)}
              className="postTocDropdownBtn"
              aria-expanded={tocOpen}
            >
              <span>Contents ({toc.length})</span>
              <span aria-hidden="true">▾</span>
            </button>
            {tocOpen && (
              <div className="postTocDropdownMenu" role="menu">
                <button
                  type="button"
                  className="postTocDropdownItem"
                  onClick={() => jumpToBookPage(1)}
                >
                  <span>Page 1: Table of Contents</span>
                  <small>p. 1</small>
                </button>
                {toc.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`postTocDropdownItem ${item.level === 'h3' ? 'isSub' : ''}`}
                    onClick={() => jumpToBookPage(item.bookPage)}
                  >
                    <span>{item.text}</span>
                    <small>p. {item.bookPage}</small>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {mode === 'book' && (
          <div className="postModeRightTools">
            {spreadStart > 0 && (
              <button
                type="button"
                onClick={() => turnSpread('first')}
                className="postBookFirstBtn"
              >
                Back to Page 1
              </button>
            )}
            <button
              type="button"
              onClick={() => setMenuHidden((v) => !v)}
              className="postModeMenuBtn"
            >
              {menuHidden ? 'Show Menu' : 'Hide Menu'}
            </button>
          </div>
        )}
      </div>

      {mode === 'web' ? (
        <div className="postWebPaper">
          {toc.length > 0 && (
            <nav className="postWebToc" aria-label="Table of Contents">
              <strong className="postWebTocTitle">Table of Contents</strong>
              <ul className="postWebTocList">
                {toc.map((item) => (
                  <li key={item.id} className={item.level === 'h3' ? 'isSubToc' : ''}>
                    <a href={`#${item.id}`}>{item.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className="articleContent richHtmlBlock" dangerouslySetInnerHTML={{ __html: webHtml }} />
        </div>
      ) : (
        <div className="openBookCoverFrame">
          <button
            type="button"
            onClick={() => turnSpread('prev')}
            disabled={!hasPrev}
            className={`openBookEdge openBookEdgeLeft ${!hasPrev ? 'isDisabled' : ''}`}
            aria-label="Turn to previous two pages"
            title="Click left edge for previous pages"
          >
            <span aria-hidden="true">‹</span>
          </button>

          <div className={`openBookSpread ${flipDir ? `isFlipping-${flipDir}` : ''}`}>
            <div className="openBookSheet openBookSheetLeft">
              {renderPageBody(spreadStart)}
              <div className="openBookCleanPageNum isLeftNum">
                <span>{spreadStart + 1}</span>
              </div>
            </div>

            <div className="openBookCenterSpine" aria-hidden="true" />

            <div className="openBookSheet openBookSheetRight">
              {spreadStart === 0 && (
                <div className="openBookIntroHead">
                  <span className="openBookIntroMeta">{title}</span>
                </div>
              )}
              {renderPageBody(spreadStart + 1)}
              <div className="openBookCleanPageNum isRightNum">
                <span>{spreadStart + 2}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => turnSpread('next')}
            disabled={!hasNext}
            className={`openBookEdge openBookEdgeRight ${!hasNext ? 'isDisabled' : ''}`}
            aria-label="Turn to next two pages"
            title="Click right edge for next pages"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}

      {(prevPost || nextPost) && (
        <nav className="postPrevNextBar" aria-label="Previous and Next Blog Posts">
          {prevPost ? (
            <Link href={`/blog/${prevPost.slug}`} className="postPrevNextCard">
              <span className="postPrevNextLabel">Previous Article</span>
              <strong className="postPrevNextTitle">{prevPost.title}</strong>
            </Link>
          ) : (
            <div />
          )}
          {nextPost && (
            <Link href={`/blog/${nextPost.slug}`} className="postPrevNextCard isNext">
              <span className="postPrevNextLabel">Next Article</span>
              <strong className="postPrevNextTitle">{nextPost.title}</strong>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
