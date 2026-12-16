export const siteConfig = {
  name: 'Muyeed',
  fullName: 'Muyeed Sifat',
  role: 'Digital Marketer',
  email: 'muyeedsifatt@gmail.com',
  whatsappNumber: '+8801576624428',
  whatsappPrompt: 'Hi Muyeed, I visited your website and would like to discuss a digital marketing project.',
  description:
    'Digital marketer helping businesses grow with AI SEO, Google Ads and Meta Ads, with WordPress development available as a supporting skill.',
  linkedIn: 'https://www.linkedin.com/in/muyeedsifat/',
  upwork: 'https://www.upwork.com/freelancers/~01ceafed69d95ddfae',
  gbpUrl: 'https://www.google.com/maps/place/Muyeed+Sifat+%7C+Digital+Marketer+%26+Web+Developer/@23.7225594,90.4012362,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b909f13cd55d:0x1275702deeca8389!8m2!3d23.7225594!4d90.4012362!16s%2Fg%2F11p7n81z4w?hl=en-US',
  gbpKgUrl: 'https://www.google.com/search?kgmid=/g/11p7n81z4w',
  gbpName: 'Muyeed Sifat | Digital Marketer & Web Developer',
  twitter: 'https://x.com/muyeed_sifat',
  discord: 'https://discord.com/users/1467129420715130883',
  services: ['AI SEO', 'Google Ads', 'Meta Ads'],
  supportingSkill: 'WordPress Development'
} as const;

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/$/, '');
  }
  if (process.env.VERCEL_URL) {
    return 'https://' + process.env.VERCEL_URL.replace(/\/$/, '');
  }
  return 'https://muyeedsifat.vercel.app';
}

export function absoluteUrl(path = '/') {
  return getSiteUrl() + (path.startsWith('/') ? path : '/' + path);
}
