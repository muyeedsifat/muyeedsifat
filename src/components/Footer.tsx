import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { siteConfig } from '@/lib/site';
import { LinkedInIcon, UpworkIcon, WhatsAppIcon, GoogleIcon, TwitterIcon, DiscordIcon } from '@/components/Icons';
import { WhatsAppActionButton } from '@/components/WhatsAppActionButton';

export function Footer() {
  return (
    <footer className="siteFooter">
      <div className="container">
        <div className="footerGrid">
          <div>
            <Logo />
            <p className="footerIntro">
              Digital marketing focused on AI SEO, Google Ads and Meta Ads, with WordPress development available when the website needs to support growth.
            </p>
            <div className="footerSocialIcons" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '18px' }}>
              <a
                href={siteConfig.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="footerSocialLink"
                aria-label="LinkedIn Profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: '#222222',
                  color: '#cccccc',
                  margin: 0,
                  padding: 0,
                  textDecoration: 'none'
                }}
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href={siteConfig.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="footerSocialLink"
                aria-label="Upwork Profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: '#222222',
                  color: '#cccccc',
                  margin: 0,
                  padding: 0,
                  textDecoration: 'none'
                }}
              >
                <UpworkIcon size={18} />
              </a>
              <WhatsAppActionButton
                className="footerSocialLink"
                label="Direct WhatsApp Message"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: '#222222',
                  color: '#cccccc',
                  margin: 0,
                  padding: 0,
                  textDecoration: 'none'
                }}
              >
                <WhatsAppIcon size={18} />
              </WhatsAppActionButton>
              <a
                href={siteConfig.gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footerSocialLink"
                aria-label="Google Business Profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: '#222222',
                  color: '#cccccc',
                  margin: 0,
                  padding: 0,
                  textDecoration: 'none'
                }}
              >
                <GoogleIcon size={18} />
              </a>
              <a
                href={siteConfig.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="footerSocialLink"
                aria-label="Twitter / X Profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: '#222222',
                  color: '#cccccc',
                  margin: 0,
                  padding: 0,
                  textDecoration: 'none'
                }}
              >
                <TwitterIcon size={16} />
              </a>
              <a
                href={siteConfig.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="footerSocialLink"
                aria-label="Discord Profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: '#222222',
                  color: '#cccccc',
                  margin: 0,
                  padding: 0,
                  textDecoration: 'none'
                }}
              >
                <DiscordIcon size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3>Digital Marketing</h3>
            <Link href="/services/ai-seo">AI SEO</Link>
            <Link href="/services/google-ads">Google Ads</Link>
            <Link href="/services/meta-ads">Meta Ads</Link>
            <h3 style={{ marginTop: 22 }}>Web Development</h3>
            <Link href="/services/wordpress-development">WordPress</Link>
            <Link href="/contact">Shopify</Link>
            <Link href="/contact">Wix</Link>
            <Link href="/contact">Webflow</Link>
          </div>

          <div>
            <h3>Explore</h3>
            <Link href="/services">Services</Link>
            <Link href="/pricing">Pricing ($50 / ৳5,000+)</Link>
            <Link href="/tools/ai-seo-checker">Free AI SEO Checker</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/locations">Locations</Link>
            <Link href="/digital-marketer-dhaka">Digital Marketer Dhaka</Link>
            <Link href="/web-developer-dhaka">Web Developer Dhaka</Link>
            <Link href="/bn">বাংলা (Dhaka)</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/sitemap.html">Sitemap</Link>
          </div>

          <div>
            <h3>Connect</h3>
            <a href={siteConfig.linkedIn} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LinkedInIcon size={16} /> LinkedIn
            </a>
            <a href={siteConfig.upwork} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UpworkIcon size={16} /> Upwork
            </a>
            <a href={siteConfig.fiverr} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 16, height: 16, fontWeight: 800, fontSize: '0.75rem' }}>fi</span> Fiverr
            </a>
            <WhatsAppActionButton
              style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', color: '#c7c7c7', margin: '8px 0', padding: 0, fontSize: '0.92rem' }}
            >
              <WhatsAppIcon size={16} /> WhatsApp
            </WhatsAppActionButton>
            <a href={siteConfig.gbpUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <GoogleIcon size={16} /> Google Profile
            </a>
            <a href={siteConfig.twitter} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TwitterIcon size={16} /> X (Twitter)
            </a>
            <a href={siteConfig.discord} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DiscordIcon size={16} /> Discord
            </a>
            <a href={`mailto:${siteConfig.email}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> Email
            </a>
          </div>
        </div>

        <div className="footerBottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span>© 2026 Muyeed Sifat. All rights reserved.</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link href="/sitemap.html" style={{ fontSize: '0.82rem', color: '#888888', textDecoration: 'none' }}>
              HTML Sitemap
            </Link>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', color: '#888888', textDecoration: 'none' }}>
              sitemap.xml
            </a>
            <a href="/llms.txt" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', color: '#888888', textDecoration: 'none' }}>
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
