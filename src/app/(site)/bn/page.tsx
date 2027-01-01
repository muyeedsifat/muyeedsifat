import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CallScheduler } from '@/components/CallScheduler';
import { CTA } from '@/components/CTA';
import { FAQ } from '@/components/FAQ';
import { JsonLd } from '@/components/JsonLd';
import { PricingShowcase } from '@/components/PricingShowcase';
import { getPublishedPosts } from '@/lib/store';
import { faqSchema, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'মুয়ীদ সিফাত | ঢাকায় ডিজিটাল মার্কেটার ও ওয়েব ডেভেলপার',
  description: 'ঢাকা ও বাংলাদেশের ব্যবসার জন্য AI SEO, Local SEO, Google Ads, Meta Ads এবং WordPress ওয়েবসাইট সার্ভিস। শুরু মাত্র ৳৫,০০০ ($50) থেকে। ফ্রি কল বুক করুন!',
  path: '/bn',
  bnPath: '/bn',
  enPath: '/digital-marketer-dhaka',
});

const bnFaqs = [
  {
    question: 'ঢাকায় ডিজিটাল মার্কেটিং ও ওয়েবসাইট সার্ভিসের খরচ কেমন?',
    answer: 'এসইও অডিট, ওয়ার্ডপ্রেস বিল্ড/স্পিড ইঞ্জিনিয়ারিং এবং সোশ্যাল মিডিয়া ম্যানেজমেন্ট মাত্র ৫,০০০ টাকা ($৫০) থেকে শুরু হয়। Local SEO ১০,০০০ টাকা ($১০০) এবং AI SEO, AEO ও GEO ১৫,০০০ টাকা ($১৫০) থেকে শুরু হয়।',
  },
  {
    question: 'বাংলাদেশি ক্লায়েন্টরা কীভাবে পেমেন্ট করতে পারবেন?',
    answer: 'ঢাকা ও বাংলাদেশের ব্যবসায়ীরা বিকাশ (bKash), নগদ (Nagad) অথবা ব্যাংক ট্রান্সফারের মাধ্যমে সহজেই BDT-তে পেমেন্ট করতে পারবেন।',
  },
  {
    question: 'AI SEO ও Google Maps (Local SEO) কীভাবে ব্যবসায় কাস্টমার আনে?',
    answer: 'Google Search, Google Maps এবং ChatGPT/Perplexity-র মতো AI উত্তরে আপনার ব্যবসা প্রথম দিকে থাকলে সরাসরি কল, ডিরেকশন এবং ওয়েবসাইট লিড বৃদ্ধি পায়।',
  },
  {
    question: 'ওয়েবসাইট তৈরি ও মার্কেটিং কি একই সাথে পাওয়া যাবে?',
    answer: 'হ্যাঁ। আমি একই সাথে WordPress ওয়েবসাইট, Core Web Vitals স্পিড অপটিমাইজেশন, এবং SEO/Paid Ads পরিচালনা করি, তাই আলাদা এজেন্সির ওপর নির্ভর করতে হয় না।',
  },
];

export default async function BanglaDhakaPage() {
  const allPosts = await getPublishedPosts().catch(() => []);
  const bnPosts = allPosts.filter((p) => p.language === 'bn');
  const localSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Muyeed Sifat | ঢাকায় ডিজিটাল মার্কেটার ও ওয়েব ডেভেলপার',
    url: absoluteUrl('/bn'),
    inLanguage: 'bn-BD',
    telephone: siteConfig.whatsappNumber,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '50 Nawab Katra Nimtoli Ln',
      addressLocality: 'Dhaka',
      postalCode: '1000',
      addressCountry: 'BD',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 23.7225594,
      longitude: 90.4012362,
    },
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: 23.7225594, longitude: 90.4012362 },
        geoRadius: '30000',
      },
      { '@type': 'City', name: 'Dhaka' },
      { '@type': 'Country', name: 'Bangladesh' },
    ],
    priceRange: '৳5,000 - ৳30,000+',
  };

  return (
    <div lang="bn">
      <JsonLd data={localSchema} />
      <JsonLd data={faqSchema(bnFaqs)} />

      <section className="pageHero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home (EN)', href: '/' },
              { label: 'বাংলা (Dhaka)' },
            ]}
          />
          <span className="eyebrow">ঢাকা, বাংলাদেশ • ভেরিফায়েড Google Business Profile</span>
          <h1>ঢাকায় ডিজিটাল মার্কেটার ও ওয়েব ডেভেলপার — বাস্তব রেজাল্ট ও লিড গ্রোথ</h1>
          <p className="lead">
            ঢাকা ও বাংলাদেশের এসএমই এবং গ্লোবাল ব্র্যান্ডের জন্য AI SEO, Google Maps (Local SEO), Google Ads, Meta Ads এবং দ্রুতগতির WordPress ওয়েবসাইট সার্ভিস। শুরু মাত্র ৳৫,০০০ ($৫০) থেকে।
          </p>
          <div className="btnRow" style={{ marginTop: 22 }}>
            <Link href="#schedule" className="btn btnPrimary">ফ্রি ৩০ মিনিট কল বুক করুন</Link>
            <Link href="/digital-marketer-dhaka" className="btn btnSecondary">Digital Marketer Dhaka (EN)</Link>
            <Link href="/web-developer-dhaka" className="btn btnSecondary">Web Developer Dhaka (EN)</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid3" style={{ gap: 20 }}>
            <article className="card">
              <span className="tag">০১ • SEO ও AI সার্চ</span>
              <h3>AI SEO ও Local SEO (Google Maps)</h3>
              <p>Google সার্চ, ঢাকা ম্যাপ প্যাক এবং ChatGPT/AI Overviews-এ আপনার ব্যবসার ভিজিবিলিটি বাড়ান ভেরিফায়েড স্কিমা ও টেকনিক্যাল অপটিমাইজেশনের মাধ্যমে।</p>
              <Link href="/services/local-seo" className="btn btnSecondary">Local SEO দেখুন</Link>
            </article>
            <article className="card">
              <span className="tag">০২ • পেইড অ্যাডস</span>
              <h3>Google Ads, Meta Ads ও TikTok Ads</h3>
              <p>সঠিক পিক্সেল ও সার্ভার-সাইড ট্র্যাকিং সহ হাই-ইনটেন্ট সার্চ এবং ফেসবুক/ইনস্টাগ্রাম ক্যাম্পেইন যা সরাসরি কল, হোয়াটসঅ্যাপ ও সেলস এনে দেয়।</p>
              <Link href="/services/ppc-marketing" className="btn btnSecondary">PPC সার্ভিস দেখুন</Link>
            </article>
            <article className="card">
              <span className="tag">০৩ • ওয়েব ডেভেলপমেন্ট</span>
              <h3>WordPress ও WooCommerce ওয়েবসাইট</h3>
              <p>মোবাইল-ফার্স্ট দ্রুতগতির বিজনেস ওয়েবসাইট এবং ই-কমার্স স্টোর (bKash, Nagad, SSLCommerz রেডি) যা ভিজিটরকে কাস্টমারে রূপান্তর করে।</p>
              <Link href="/services/wordpress-development" className="btn btnSecondary">WordPress দেখুন</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section sectionSoft">
        <div className="container">
          <div className="center" style={{ marginBottom: 24 }}>
            <span className="eyebrow">স্বচ্ছ প্যাকেজ ও মূল্য তালিকা</span>
            <h2>স্টার্টিং প্যাকেজ (BDT ও USD)</h2>
            <p className="lead">নিচের টগল থেকে BDT (৳) বা USD ($) বেছে নিয়ে প্যাকেজ দেখুন।</p>
          </div>
          <PricingShowcase />
        </div>
      </section>

      {bnPosts.length > 0 && (
        <section className="section">
          <div className="container">
            <div style={{ marginBottom: 22 }}>
              <span className="eyebrow">বাংলা ব্লগ ও প্র্যাকটিক্যাল গাইড</span>
              <h2>বাংলাদেশি ব্যবসার জন্য SEO, Ads ও WordPress গাইড</h2>
              <p className="lead">ঢাকা ও বাংলাদেশের মার্কেট অনুযায়ী বিস্তারিত বাংলা আর্টিকেল পড়ুন।</p>
            </div>
            <div className="grid3" style={{ gap: 20 }}>
              {bnPosts.map((post) => (
                <article key={post.slug} className="card">
                  <span className="tag">{post.categories?.[0] || 'বাংলা গাইড'}</span>
                  <h3>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="textLink">
                    সম্পূর্ণ গাইড পড়ুন
                  </Link>
                </article>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <Link href="/blog?lang=bn" className="btn btnSecondary">সব বাংলা ব্লগ দেখুন</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <CallScheduler compact />
        </div>
      </section>

      <FAQ title="সচরাচর জিজ্ঞাসিত প্রশ্ন (বাংলা)" faqs={bnFaqs} />
      <CTA />
    </div>
  );
}
