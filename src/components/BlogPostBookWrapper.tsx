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
    if (/^<p[\s>]/i.test(block)) {
      const inner = block.replace(/^<p[^>]*>|<\/p>$/gi, '').trim();
      const plainWords = inner.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
      if (plainWords > 65) {
        const sentences = inner.split(/(?<=[.!?])\s+(?=[A-Z<])/);
        let cur = '';
        let curW = 0;
        for (const s of sentences) {
          const sw = s.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
          if (cur && curW + sw > 55) {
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

    // Split lists into individual 1-item <ul>/<ol> blocks so no bullet is ever clipped
    if (/^<(ul|ol)[\s>]/i.test(block)) {
      const tag = /^<ol/i.test(block) ? 'ol' : 'ul';
      const items = block.match(/<li[\s\S]*?<\/li>/gi);
      if (items && items.length > 1) {
        for (const li of items) {
          granular.push(`<${tag} class="bookListChunk">${li}</${tag}>`);
        }
        continue;
      }
    }

    granular.push(block);
  }
  return granular;
}

function buildInitialData(rawHtml: string): {
  webHtml: string;
  granularBlocks: string[];
  headingMeta: { id: string; text: string; level: 'h2' | 'h3' }[];
} {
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

  return {
    webHtml: htmlWithIds,
    granularBlocks: splitGranularBlocks(htmlWithIds),
    headingMeta,
  };
}

export function BlogPostBookWrapper({ html, title, prevPost, nextPost }: BlogPostBookWrapperProps) {
  const { webHtml, granularBlocks, headingMeta } = useMemo(() => buildInitialData(html), [html]);

  // Split TOC into pages of max 6 items each so no TOC line ever overflows or clips
  const tocChunks = useMemo(() => {
    const chunks: { id: string; text: string; level: 'h2' | 'h3' }[][] = [];
    for (let i = 0; i < headingMeta.length; i += 6) {
      chunks.push(headingMeta.slice(i, i + 6));
    }
    return chunks.length > 0 ? chunks : [[]];
  }, [headingMeta]);

  const [contentPages, setContentPages] = useState<string[]>([webHtml]);
  const [spreadStart, setSpreadStart] = useState(0);
  const [flipDir, setFlipDir] = useState<'next' | 'prev' | ''>('');
  const [mode, setMode] = useState<'book' | 'web'>('web');
  const [menuHidden, setMenuHidden] = useState(true);
  const [tocOpen, setTocOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 980px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Exact DOM height-based pagination whenever Book Mode is active (prevents ANY line clipping!)
  useEffect(() => {
    if (mode !== 'book' || !measureRef.current) return;
    const box = measureRef.current;

    const paginate = () => {
      const liveClip = shellRef.current?.querySelector('.openBookBodyClip') as HTMLElement | null;
      const clipW = liveClip && liveClip.clientWidth > 200 ? liveClip.clientWidth : 410;
      const clipH = liveClip && liveClip.clientHeight > 250 ? liveClip.clientHeight : 532;
      const maxH = clipH - 4;

      box.style.width = `${clipW}px`;

      const pages: string[] = [];
      let currentBlocks: string[] = [];

      for (let i = 0; i < granularBlocks.length; i++) {
        const blk = granularBlocks[i];
        const candidate = [...currentBlocks, blk].join('\n');
        box.innerHTML = candidate;

        // Force explicit height constraint check on images matching .openBookBodyClip
        const imgs = box.querySelectorAll('img');
        imgs.forEach((im) => {
          im.style.maxHeight = '195px';
          im.style.width = 'auto';
          im.style.maxWidth = '100%';
          if (!im.complete || im.naturalHeight === 0) {
            im.style.height = `${Math.min(195, Math.round((clipW * 9) / 16))}px`;
          }
        });

        if (currentBlocks.length > 0 && box.scrollHeight > maxH) {
          // Avoid orphaning a heading as the last element of a page
          const last = currentBlocks[currentBlocks.length - 1];
          if (/^<h[1-6]/i.test(last) && currentBlocks.length > 1) {
            const popped = currentBlocks.pop()!;
            pages.push(currentBlocks.join('\n'));
            currentBlocks = [popped, blk];
          } else {
            pages.push(currentBlocks.join('\n'));
            currentBlocks = [blk];
          }
        } else {
          currentBlocks.push(blk);
        }
      }
      if (currentBlocks.length > 0) {
        pages.push(currentBlocks.join('\n'));
      }

      box.innerHTML = '';
      setContentPages(pages.length > 0 ? pages : [webHtml]);
    };

    const raf = requestAnimationFrame(paginate);
    const onResize = () => paginate();
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [mode, granularBlocks, webHtml]);

  const tocPageCount = tocChunks.length;

  const toc: TocItem[] = useMemo(() => {
    return headingMeta.map((h) => {
      const foundIdx = contentPages.findIndex((pg) => pg.includes(`id="${h.id}"`));
      return {
        id: h.id,
        text: h.text,
        level: h.level,
        bookPage: foundIdx >= 0 ? foundIdx + tocPageCount + 1 : tocPageCount + 1,
      };
    });
  }, [headingMeta, contentPages, tocPageCount]);

  const bookPages = useMemo(() => {
    const arr: string[] = [
      ...tocChunks.map((_, i) => `__TOC_${i}__`),
      ...contentPages,
    ];
    if (arr.length % 2 !== 0) {
      arr.push('<p class="openBookEndNote">End of article. Explore our recommended services or turn to the next guide below.</p>');
    }
    return arr;
  }, [tocChunks, contentPages]);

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
    setTimeout(centerBookView, 80);
  };

  const jumpToBookPage = (oneBasedPage: number) => {
    setTocOpen(false);
    const step = isMobile ? 1 : 2;
    const targetStart = isMobile
      ? Math.max(0, Math.min(totalPages - 1, oneBasedPage - 1))
      : Math.max(0, Math.min(totalPages - 2, Math.floor((oneBasedPage - 1) / step) * step));
    if (targetStart === spreadStart) return;
    setFlipDir(targetStart > spreadStart ? 'next' : 'prev');
    setSpreadStart(targetStart);
    centerBookView();
    setTimeout(() => setFlipDir(''), 300);
  };

  const turnSpread = (dir: 'next' | 'prev' | 'first') => {
    const step = isMobile ? 1 : 2;
    if (dir === 'first') jumpToBookPage(1);
    else if (dir === 'next' && spreadStart + step < totalPages) jumpToBookPage(spreadStart + step + 1);
    else if (dir === 'prev' && spreadStart - step >= 0) jumpToBookPage(spreadStart - step + 1);
  };

  const renderPageBody = (zeroIdx: number) => {
    const content = bookPages[zeroIdx] || '';
    const tocMatch = content.match(/^__TOC_(\d+)__$/);
    if (tocMatch) {
      const chunkIdx = parseInt(tocMatch[1], 10);
      const chunk = tocChunks[chunkIdx] || [];
      return (
        <div className="openBookBodyClip postBookTocPage">
          <span className="eyebrow" style={{ marginBottom: 4 }}>
            {chunkIdx === 0 ? 'Contents' : 'Contents (Continued)'}
          </span>
          <h2 className="postBookTocHeading">
            {chunkIdx === 0 ? 'Table of Contents' : 'More Sections'}
          </h2>
          <ul className="postBookTocList">
            {chunk.map((item) => {
              const mapped = toc.find((t) => t.id === item.id);
              const targetPage = mapped ? mapped.bookPage : tocPageCount + 1;
              return (
                <li key={item.id} className={item.level === 'h3' ? 'isSubToc' : ''}>
                  <button
                    type="button"
                    onClick={() => jumpToBookPage(targetPage)}
                    className="postBookTocItemBtn"
                  >
                    <span className="tocLabel">{item.text}</span>
                    <span className="tocPageNum">p. {targetPage}</span>
                  </button>
                </li>
              );
            })}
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
  const hasNext = isMobile ? spreadStart + 1 < totalPages : spreadStart + 2 < totalPages;

  return (
    <div ref={shellRef} className={mode === 'book' ? 'postBookShell' : 'postWebShell'}>
      {/* Off-screen height measurer matching exact book page width & typography */}
      <div
        ref={measureRef}
        aria-hidden="true"
        className="articleContent openBookMeasureBox"
      />

      {/* Mode Switcher Bar */}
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

            {!isMobile && <div className="openBookCenterSpine" aria-hidden="true" />}

            {!isMobile && (
              <div className="openBookSheet openBookSheetRight">
                {spreadStart === 0 && tocPageCount === 1 && (
                  <div className="openBookIntroHead">
                    <span className="openBookIntroMeta">{title}</span>
                  </div>
                )}
                {renderPageBody(spreadStart + 1)}
                <div className="openBookCleanPageNum isRightNum">
                  <span>{spreadStart + 2}</span>
                </div>
              </div>
            )}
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
