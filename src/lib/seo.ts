import type { Metadata } from 'next';
import type { Post } from '@/types/content';
import { absoluteUrl, siteConfig } from '@/lib/site';

function buildHreflangMap(canonical: string): Record<string, string> {
  return {
    'x-default': canonical,
    en: canonical,
    'en-BD': canonical,
    'bn-BD': canonical,
    'en-GB': canonical,
    de: canonical,
    fr: canonical,
    es: canonical,
    it: canonical,
    nl: canonical,
    'zh-CN': canonical,
    ar: canonical,
    'hi-IN': canonical,
    'ur-PK': canonical,
    'ja-JP': canonical
  };
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const canonical = absoluteUrl(input.path);
  const image = absoluteUrl(input.image || '/images/og-social-card.jpg');
  return {
    title: { absolute: input.title },
    description: input.description,
    alternates: {
      canonical,
      languages: buildHreflangMap(canonical)
    },
    robots: input.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      title: input.title,
      description: input.description,
      url: canonical,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: input.title }]
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@muyeed_sifat',
      site: '@muyeed_sifat',
      title: input.title,
      description: input.description,
      images: [image]
    }
  };
}

export function postMetadata(post: Post): Metadata {
  const canonical = post.canonicalUrl || absoluteUrl(`/blog/${post.slug}`);
  const title = post.metaTitle || `${post.title} | Muyeed`;
  const description = post.metaDescription || post.excerpt;
  const image = post.featuredImage ? absoluteUrl(post.featuredImage) : absoluteUrl('/images/og-social-card.jpg');
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: buildHreflangMap(canonical)
    },
    authors: [{ name: post.author || siteConfig.fullName }],
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author || siteConfig.fullName],
      images: [{ url: image, alt: post.featuredAlt || post.title }]
    },
    twitter: { card: 'summary_large_image', creator: '@muyeed_sifat', site: '@muyeed_sifat', title, description, images: [image] }
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer }
    }))
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}
