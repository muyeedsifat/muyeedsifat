'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { WhatsAppActionButton } from '@/components/WhatsAppActionButton';

const primaryServices = [
  ['AI SEO', '/services/ai-seo'],
  ['PPC Marketing', '/services/ppc-marketing'],
  ['Social Media Management', '/services/social-media-management']
] as const;

const aiSeoSubServices = [
  ['Website SEO', '/services/website-seo'],
  ['Local SEO', '/services/local-seo']
] as const;

const ppcSubServices = [
  ['Google Ads', '/services/google-ads'],
  ['Meta Ads', '/services/meta-ads'],
  ['TikTok Ads', '/services/tiktok-ads']
] as const;

const industryLinks = [
  ['E-Commerce & Retail', '/industries/ecommerce-retail'],
  ['Healthcare & Wellness', '/industries/healthcare-wellness'],
  ['Home Services & Construction', '/industries/home-services-construction'],
  ['Industrial & Manufacturing', '/industries/industrial-manufacturing'],
  ['Legal & Professional', '/industries/legal-professional-services'],
  ['Travel & Local Services', '/industries/travel-hospitality-local'],
  ['B2B SaaS & Niche Brands', '/industries/b2b-saas-niche-brands']
] as const;

const locationLinks = [
  ['United States', '/locations/united-states'],
  ['United Kingdom', '/locations/united-kingdom'],
  ['Singapore', '/locations/singapore'],
  ['Australia', '/locations/australia'],
  ['Europe', '/locations/europe'],
  ['Bangladesh & Global Remote', '/locations/global-remote']
] as const;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAiSubOpen, setIsAiSubOpen] = useState(false);
  const [isPpcSubOpen, setIsPpcSubOpen] = useState(false);
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
  const [isLocationsOpen, setIsLocationsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileView, setMobileView] = useState<'main' | 'services' | 'ai-seo' | 'ppc' | 'industries' | 'locations'>('main');
  const [isScrollHidden, setIsScrollHidden] = useState(false);
  const scrollTimerRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const industriesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const locationsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  // Close dropdown whenever page route changes
  useEffect(() => {
    setIsOpen(false);
    setIsAiSubOpen(false);
    setIsPpcSubOpen(false);
    setIsIndustriesOpen(false);
    setIsLocationsOpen(false);
    setMobileOpen(false);
    setMobileView('main');
  }, [pathname]);

  // Hide top nav while scrolling; slide back into view after 3s of scroll inactivity
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 24) {
        setIsScrollHidden(true);
      } else {
        setIsScrollHidden(false);
      }
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        setIsScrollHidden(false);
      }, 2000);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  const handleItemClick = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(false);
  };

  return (
    <header className={`topbar ${isScrollHidden ? 'isScrollHidden' : ''}`}>
      <div className="container nav">
        <Logo />
        <nav className="desktopNav" aria-label="Primary navigation">
          <div
            className={`navDropdown ${isOpen ? 'isOpen' : ''}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              href="/services"
              className="navDropdownTrigger"
              onClick={handleItemClick}
            >
              <span>Services</span>
              <svg
                className="navArrow"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="dropdownMenu">
              {primaryServices.map(([label, href]) =>
                href === '/services/ai-seo' || href === '/services/ppc-marketing' ? (
                  <div
                    key={href}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => (href === '/services/ai-seo' ? setIsAiSubOpen(true) : setIsPpcSubOpen(true))}
                    onMouseLeave={() => (href === '/services/ai-seo' ? setIsAiSubOpen(false) : setIsPpcSubOpen(false))}
                  >
                    <Link
                      href={href}
                      onClick={handleItemClick}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}
                    >
                      <span>{label}</span>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>
                    {((href === '/services/ai-seo' && isAiSubOpen) || (href === '/services/ppc-marketing' && isPpcSubOpen)) && (
                      <div
                        className="dropdownMenu"
                        style={{
                          position: 'absolute',
                          top: -6,
                          left: '100%',
                          marginLeft: 6,
                          opacity: 1,
                          visibility: 'visible',
                          transform: 'none',
                          pointerEvents: 'auto',
                          minWidth: 190
                        }}
                      >
                        {(href === '/services/ai-seo' ? aiSeoSubServices : ppcSubServices).map(([subLabel, subHref]) => (
                          <Link key={subHref} href={subHref} onClick={handleItemClick}>
                            {subLabel}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={href} href={href} onClick={handleItemClick}>
                    {label}
                  </Link>
                )
              )}
              <div className="dropdownSep" />
              <span className="dropdownNote">Supporting skill</span>
              <Link
                href="/services/wordpress-development"
                onClick={handleItemClick}
              >
                WordPress Development
              </Link>
            </div>
          </div>
          <Link href="/projects">Projects</Link>
          <div
            className={`navDropdown ${isIndustriesOpen ? 'isOpen' : ''}`}
            onMouseEnter={() => {
              if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
              setIsIndustriesOpen(true);
            }}
            onMouseLeave={() => {
              if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
              industriesTimeoutRef.current = setTimeout(() => setIsIndustriesOpen(false), 120);
            }}
          >
            <Link
              href="/industries"
              className="navDropdownTrigger"
              onClick={() => setIsIndustriesOpen(false)}
            >
              <span>Industries</span>
              <svg
                className="navArrow"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="dropdownMenu">
              {industryLinks.map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setIsIndustriesOpen(false)}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div
            className={`navDropdown ${isLocationsOpen ? 'isOpen' : ''}`}
            onMouseEnter={() => {
              if (locationsTimeoutRef.current) clearTimeout(locationsTimeoutRef.current);
              setIsLocationsOpen(true);
            }}
            onMouseLeave={() => {
              if (locationsTimeoutRef.current) clearTimeout(locationsTimeoutRef.current);
              locationsTimeoutRef.current = setTimeout(() => setIsLocationsOpen(false), 120);
            }}
          >
            <Link
              href="/locations"
              className="navDropdownTrigger"
              onClick={() => setIsLocationsOpen(false)}
            >
              <span>Locations</span>
              <svg
                className="navArrow"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>
            <div className="dropdownMenu">
              {locationLinks.map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setIsLocationsOpen(false)}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/pricing">Pricing</Link>
          <Link href="/tools/ai-seo-checker">Free Tool</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <WhatsAppActionButton
            className="whatsappHeaderBtn desktopCta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              minHeight: '44px',
              padding: 0,
              borderRadius: '12px',
              border: '1px solid #e5e5e5',
              background: '#ffffff',
              color: '#171717',
              transition: 'transform 0.2s, border-color 0.2s, background 0.2s'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.4-1.76-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.71 4.3 3.8.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.3"/></svg>
          </WhatsAppActionButton>
          <Link
            href="/contact"
            className="btn btnPrimary desktopCta"
            style={{
              height: '46px',
              padding: '0 20px',
              fontSize: '0.9rem'
            }}
          >
            Let&apos;s Talk
          </Link>
        </div>
        <div className="mobileNav">
          <button
            type="button"
            className="mobileMenuToggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen((prev) => {
                if (prev) setMobileView('main');
                return !prev;
              });
            }}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>

          {mobileOpen && (
            <div className="mobilePanel" role="dialog" aria-label="Mobile navigation">
              {mobileView === 'main' && (
                <div className="mobileMenuList">
                  <button
                    type="button"
                    className="mobileDrillBtn"
                    onClick={() => setMobileView('services')}
                  >
                    <span>Services</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                  <Link href="/projects" className="mobileNavItem" onClick={() => setMobileOpen(false)}>
                    Projects
                  </Link>
                  <button
                    type="button"
                    className="mobileDrillBtn"
                    onClick={() => setMobileView('industries')}
                  >
                    <span>Industries</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="mobileDrillBtn"
                    onClick={() => setMobileView('locations')}
                  >
                    <span>Locations</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                  <Link href="/pricing" className="mobileNavItem" onClick={() => setMobileOpen(false)}>
                    Pricing ($50 / ৳5,000+)
                  </Link>
                  <Link href="/tools/ai-seo-checker" className="mobileNavItem" onClick={() => setMobileOpen(false)}>
                    Free AI SEO Checker
                  </Link>
                  <Link href="/about" className="mobileNavItem" onClick={() => setMobileOpen(false)}>
                    About
                  </Link>
                  <Link href="/blog" className="mobileNavItem" onClick={() => setMobileOpen(false)}>
                    Blog
                  </Link>
                  <div className="mobileMenuDivider" />
                  <div className="mobileActionsRow">
                    <WhatsAppActionButton className="mobileWhatsappIconBtn">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.4-1.76-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44s-.56-1.35-.77-1.85c-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.71 4.3 3.8.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.3" />
                      </svg>
                    </WhatsAppActionButton>
                    <Link
                      href="/contact"
                      className="mobileLetsTalkBtn"
                      onClick={() => setMobileOpen(false)}
                    >
                      Let&apos;s Talk
                    </Link>
                  </div>
                </div>
              )}

              {mobileView === 'services' && (
                <div className="mobileMenuList">
                  <button
                    type="button"
                    className="mobileBackBtn"
                    onClick={() => setMobileView('main')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    <span>Back to Menu</span>
                  </button>
                  <Link href="/services" className="mobileNavItem mobileOverviewLink" onClick={() => setMobileOpen(false)}>
                    All Services Overview
                  </Link>
                  <button
                    type="button"
                    className="mobileDrillBtn"
                    onClick={() => setMobileView('ai-seo')}
                  >
                    <span>AI SEO</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="mobileDrillBtn"
                    onClick={() => setMobileView('ppc')}
                  >
                    <span>PPC Marketing</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                  <Link href="/services/social-media-management" className="mobileNavItem" onClick={() => setMobileOpen(false)}>
                    Social Media Management
                  </Link>
                  <Link href="/services/wordpress-development" className="mobileNavItem" onClick={() => setMobileOpen(false)}>
                    WordPress Development
                  </Link>
                </div>
              )}

              {mobileView === 'ppc' && (
                <div className="mobileMenuList">
                  <button
                    type="button"
                    className="mobileBackBtn"
                    onClick={() => setMobileView('services')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    <span>Back to Services</span>
                  </button>
                  <Link href="/services/ppc-marketing" className="mobileNavItem mobileOverviewLink" onClick={() => setMobileOpen(false)}>
                    PPC Marketing Overview
                  </Link>
                  {ppcSubServices.map(([subLabel, subHref]) => (
                    <Link
                      key={subHref}
                      href={subHref}
                      className="mobileNavItem"
                      onClick={() => setMobileOpen(false)}
                    >
                      {subLabel}
                    </Link>
                  ))}
                </div>
              )}

              {mobileView === 'ai-seo' && (
                <div className="mobileMenuList">
                  <button
                    type="button"
                    className="mobileBackBtn"
                    onClick={() => setMobileView('services')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    <span>Back to Services</span>
                  </button>
                  <Link href="/services/ai-seo" className="mobileNavItem mobileOverviewLink" onClick={() => setMobileOpen(false)}>
                    AI SEO Overview
                  </Link>
                  {aiSeoSubServices.map(([subLabel, subHref]) => (
                    <Link
                      key={subHref}
                      href={subHref}
                      className="mobileNavItem"
                      onClick={() => setMobileOpen(false)}
                    >
                      {subLabel}
                    </Link>
                  ))}
                </div>
              )}

              {mobileView === 'industries' && (
                <div className="mobileMenuList">
                  <button
                    type="button"
                    className="mobileBackBtn"
                    onClick={() => setMobileView('main')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    <span>Back to Menu</span>
                  </button>
                  <Link href="/industries" className="mobileNavItem mobileOverviewLink" onClick={() => setMobileOpen(false)}>
                    All Industries Overview
                  </Link>
                  {industryLinks.map(([label, href]) => (
                    <Link
                      key={href}
                      href={href}
                      className="mobileNavItem"
                      onClick={() => setMobileOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}

              {mobileView === 'locations' && (
                <div className="mobileMenuList">
                  <button
                    type="button"
                    className="mobileBackBtn"
                    onClick={() => setMobileView('main')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    <span>Back to Menu</span>
                  </button>
                  <Link href="/locations" className="mobileNavItem mobileOverviewLink" onClick={() => setMobileOpen(false)}>
                    All Locations Overview
                  </Link>
                  {locationLinks.map(([label, href]) => (
                    <Link
                      key={href}
                      href={href}
                      className="mobileNavItem"
                      onClick={() => setMobileOpen(false)}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
