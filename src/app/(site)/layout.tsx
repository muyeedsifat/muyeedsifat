import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { AiChatbot } from '@/components/AiChatbot';
import { getSiteUrl, siteConfig } from '@/lib/site';
import { getSettings } from '@/lib/store';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings().catch(() => null);
  const personSchema = {
    '@context': 'https://schema.org', '@type': 'Person', name: siteConfig.fullName, jobTitle: siteConfig.role,
    url: getSiteUrl(), image: `${getSiteUrl()}/images/hero-muyeed.webp`, email: `mailto:${siteConfig.email}`,
    sameAs: [siteConfig.linkedIn, siteConfig.upwork, siteConfig.fiverr, siteConfig.gbpUrl, siteConfig.gbpKgUrl, siteConfig.twitter, siteConfig.discord],
    hasMap: siteConfig.gbpUrl,
    knowsAbout: ['Digital Marketing','AI SEO','Search Engine Optimization','Answer Engine Optimization','Generative Engine Optimization','Google Ads','Meta Ads','WordPress Development']
  };
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.gbpName,
    url: getSiteUrl(),
    image: `${getSiteUrl()}/images/hero-muyeed.webp`,
    telephone: siteConfig.whatsappNumber,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '50 Nawab Katra Nimtoli Ln',
      addressLocality: 'Dhaka',
      postalCode: '1000',
      addressCountry: 'BD'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 23.7225594,
      longitude: 90.4012362
    },
    hasMap: siteConfig.gbpUrl,
    sameAs: [siteConfig.gbpUrl, siteConfig.gbpKgUrl, siteConfig.linkedIn, siteConfig.upwork, siteConfig.fiverr, siteConfig.twitter],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59'
    }
  };
  return (
    <>
      <JsonLd data={personSchema} />
      <JsonLd data={localBusinessSchema} />
      <Header />
      <main>{children}</main>
      <Footer />
      <AiChatbot
        whatsappNumber={settings?.whatsappNumber || '+8801700000000'}
        whatsappPrompt={settings?.whatsappPrompt || 'Hi Muyeed, I visited your website and would like to discuss a digital marketing project.'}
      />
    </>
  );
}
