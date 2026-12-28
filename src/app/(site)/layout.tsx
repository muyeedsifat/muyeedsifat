import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { AiChatbot } from '@/components/AiChatbot';
import { LampPullToggle } from '@/components/LampPullToggle';
import { ScrollRevealObserver } from '@/components/ScrollRevealObserver';
import { getSiteUrl, siteConfig } from '@/lib/site';
import { getSettings } from '@/lib/store';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings().catch(() => null);
  const personSchema = {
    '@context': 'https://schema.org', '@type': 'Person', name: siteConfig.fullName, jobTitle: siteConfig.role,
    url: getSiteUrl(), image: `${getSiteUrl()}/images/hero-muyeed.webp`, email: `mailto:${siteConfig.email}`,
    sameAs: [siteConfig.linkedIn, siteConfig.upwork, siteConfig.fiverr, siteConfig.gbpUrl, siteConfig.gbpKgUrl, siteConfig.twitter, siteConfig.discord],
    knowsAbout: ['Digital Marketing','AI SEO','Search Engine Optimization','Answer Engine Optimization','Generative Engine Optimization','Google Ads','Meta Ads','WordPress Development']
  };
  return (
    <>
      <JsonLd data={personSchema} />
      <ScrollRevealObserver />
      <Header />
      <LampPullToggle />
      <main>{children}</main>
      <Footer />
      <AiChatbot
        whatsappNumber={settings?.whatsappNumber || '+8801700000000'}
        whatsappPrompt={settings?.whatsappPrompt || 'Hi Muyeed, I visited your website and would like to discuss a digital marketing project.'}
      />
    </>
  );
}
