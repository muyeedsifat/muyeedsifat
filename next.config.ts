import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' }
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;"
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: '/location',
        destination: '/locations',
        permanent: true
      },
      {
        source: '/home',
        destination: '/',
        permanent: true
      },
      {
        source: '/blog/dhaka-local-seo-google-business-profile-guide-bn',
        destination: '/blog/dhaka-local-seo-gbp-guide-bn',
        permanent: true
      },
      {
        source: '/blog/facebook-google-ads-roas-guide-bangladesh-bn',
        destination: '/blog/bangladesh-facebook-google-ads-guide-bn',
        permanent: true
      },
      {
        source: '/blog/bangladesh-seo-service-price-agency-vs-freelancer-bn',
        destination: '/blog/bangladesh-seo-service-pricing-guide-bn',
        permanent: true
      },
      {
        source: '/blog/website-seo-technical-audit-bangla-guide-bn',
        destination: '/blog/website-seo-ai-seo-checklist-bn',
        permanent: true
      }
    ];
  },
  async rewrites() {
    return [
      {
        source: '/sitemap.html',
        destination: '/sitemap'
      }
    ];
  }
};

export default nextConfig;
