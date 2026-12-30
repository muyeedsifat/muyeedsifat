export interface LocationPageData {
  slug: string;
  code: string;
  name: string;
  tag: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  headline: string;
  summary: string;
  marketsCovered: string;
  directQuestion: string;
  directAnswer: string;
  voiceQueries: string[];
  challenges: string[];
  playbook: { step: string; detail: string }[];
  projectSlugs: string[];
  primaryService: { label: string; href: string };
  faqs: { question: string; answer: string }[];
}

export const locationsData: LocationPageData[] = [
  {
    slug: 'united-states',
    code: 'USA',
    name: 'United States',
    tag: 'AI SEO | Local SEO | Google Ads',
    focusKeyword: 'digital marketing consultant usa',
    secondaryKeywords: ['ai seo specialist usa', 'us local seo consultant', 'google ads manager usa'],
    metaTitle: 'Digital Marketing Consultant USA | AI SEO & Ads | Muyeed',
    metaDescription: 'Scale US leads with a digital marketing consultant USA for AI SEO, Google Map Pack & Google Ads. Book your free growth audit today!',
    headline: 'High-Intent Search, Map Pack & AI Overviews for Competitive US Markets',
    summary: 'Built for US local service businesses, healthcare practices, and manufacturers competing across high-CPC metros and nationwide search.',
    marketsCovered: 'New York, California, Texas, Florida, Georgia, Illinois & Nationwide',
    directQuestion: 'How does a digital marketing consultant USA help businesses rank in Google AI Overviews and Map Packs?',
    directAnswer: 'By pairing Entity and LocalBusiness JSON-LD schema with answer-first service hubs, Google Business Profile optimization, and high-intent Google Ads restructures tailored to competitive US search markets.',
    voiceQueries: [
      'Who is a reliable AI SEO and Google Ads consultant for US local businesses?',
      'How do US service companies rank in the top 3 of Google Map Pack?',
      'How can American manufacturers outrank directories in Google AI Overviews?'
    ],
    challenges: [
      'High Google Ads CPCs in US metros draining budgets on broad and irrelevant search terms.',
      'National directories and lead aggregators crowding out direct service businesses in organic SERPs.',
      'Zero structured Q&A or schema signals to earn citations inside Google AI Overviews and ChatGPT.'
    ],
    playbook: [
      { step: 'US Commercial Intent & AI Entity Alignment', detail: 'Target state and city buying queries with schema-backed service pages and verified outcome proof.' },
      { step: 'Google Business Profile & Map Pack Velocity', detail: 'Optimize categories, weekly posts, and review workflows to capture direct calls across US metros.' },
      { step: 'Negative-Filtered Google Ads & Value Bidding', detail: 'Eliminate wasted search spend and connect offline CRM lead values for higher US pipeline ROI.' }
    ],
    projectSlugs: [
      'hunt-custom-cargo-seo-aeo-geo',
      'ca-garage-doors-local-seo',
      'county-asphalt-construction-seo',
      'us-mobile-lab-local-seo',
      'mental-health-counseling-aeo-geo',
      'jersey-pickle-local-seo',
      'elite-bath-solutions-bathroom-remodeling-seo'
    ],
    primaryService: { label: 'Explore AI SEO, AEO & GEO Services', href: '/services/ai-seo' },
    faqs: [
      { question: 'Do you work in US timezones (EST, CST, PST)?', answer: 'Yes. Live strategy calls, reporting walkthroughs, and WhatsApp communication are scheduled cleanly within US business hours.' },
      { question: 'Have you worked with US local service and industrial brands?', answer: 'Yes, including Hunt\'s Custom Cargo in Georgia, CA Garage Doors, County Asphalt, US Mobile Lab, and Elite Bath Solutions.' },
      { question: 'Do you also optimize Google Merchant Center feeds and Performance Max for US brands?', answer: 'Yes. I audit Merchant Center feeds, apply Performance Max brand exclusions, and connect first-party CRM values so US ad budgets scale profitably.' },
      { question: 'Can you manage both Local SEO and Google Ads for US businesses?', answer: 'Yes. Combining Google Business Profile optimization with high-intent Search campaigns captures immediate calls while organic rankings compound.' },
      { question: 'How quickly do US campaigns show measurable lift?', answer: 'Google Ads waste reduction happens within 2 to 4 weeks, while Local SEO and AI SEO visibility gains typically compound across 60 to 120 days.' }
    ]
  },
  {
    slug: 'united-kingdom',
    code: 'UK',
    name: 'United Kingdom',
    tag: 'AI SEO | Technical SEO | Google Ads',
    focusKeyword: 'seo and google ads consultant uk',
    secondaryKeywords: ['uk technical seo specialist', 'london legal seo', 'uk google ads manager'],
    metaTitle: 'SEO & Google Ads Consultant UK | Technical & AI SEO | Muyeed',
    metaDescription: 'Cut wasted ad spend & grow UK rankings with an SEO and Google Ads consultant UK for legal & SaaS. Request your free UK audit today!',
    headline: 'Authority SEO, Technical Architecture & High-ROI Search for UK Brands',
    summary: 'Tailored for saturated UK legal, professional service, and e-commerce sectors needing strict British English nuance and GDPR-ready tracking.',
    marketsCovered: 'London, Manchester, Birmingham, Edinburgh, Bristol & Nationwide',
    directQuestion: 'What makes a UK SEO and Google Ads strategy succeed in saturated British markets?',
    directAnswer: 'Success in the UK requires YMYL-grade entity trust, clean technical architecture, British English semantic alignment, and tight Google Ads negative keyword governance to protect margin.',
    voiceQueries: [
      'How do UK law firms and service brands rank on page one of Google?',
      'Who can audit technical SEO and Google Ads waste for a UK business?',
      'What is the best way to optimize UK websites for Google AI Overviews?'
    ],
    challenges: [
      'Strict YMYL authority requirements across UK legal, financial, and medical search terms.',
      'High cost-per-click competition in London and major UK cities.',
      'Thin regional pages lacking verifiable trust signals and structured schema.'
    ],
    playbook: [
      { step: 'UK Authority & YMYL Schema Architecture', detail: 'Deploy LegalService, Organization, and FAQPage JSON-LD alongside credible British English content hubs.' },
      { step: 'Technical Crawl & Core Web Vitals Cleanup', detail: 'Fix canonical conflicts, slow mobile templates, and internal link equity bottlenecks.' },
      { step: 'High-Intent UK Search Governance', detail: 'Structure Exact and Phrase match Google Ads campaigns aligned with GBP/GMT conversion hours.' }
    ],
    projectSlugs: ['sony-law-solicitors-uk-immigration-seo', 'google-ads-search-campaign-restructure'],
    primaryService: { label: 'Explore Technical SEO Services', href: '/services/technical-seo' },
    faqs: [
      { question: 'Do you require 12-month lock-in contracts for UK SEO or Google Ads?', answer: 'No. Paid search runs on flexible monthly terms without rigid 12-month lock-ins, and I pause paid spend on terms where your organic SEO already ranks #1.' },
      { question: 'Do you write copy in British English for UK websites?', answer: 'Yes. All metadata, landing pages, and blog content for UK clients follow natural British English spelling and commercial phrasing.' },
      { question: 'Have you ranked regulated UK businesses like law firms?', answer: 'Yes. Our Sony Law Solicitors campaign built UK immigration and asylum search authority through structured legal topic clusters.' },
      { question: 'Is analytics tracking configured with GDPR compliance in mind?', answer: 'Yes. GA4, GTM, and conversion tracking are structured cleanly around consent mode and first-party measurement.' },
      { question: 'How do UK clients communicate with you?', answer: 'We sync during GMT/BST business hours via scheduled calls, Loom walkthroughs, WhatsApp, and email.' }
    ]
  },
  {
    slug: 'singapore',
    code: 'SG',
    name: 'Singapore',
    tag: 'B2B SEO | Technical SEO',
    focusKeyword: 'b2b seo consultant singapore',
    secondaryKeywords: ['industrial seo singapore', 'singapore technical seo', 'wholesale seo singapore'],
    metaTitle: 'B2B SEO Consultant Singapore | Industrial & AI SEO | Muyeed',
    metaDescription: 'Win high-ticket B2B RFQs with a B2B SEO consultant Singapore for industrial & wholesale brands. Book your free Singapore audit now!',
    headline: 'High-Ticket B2B Search & AI Discovery for Singapore Enterprises',
    summary: 'Built for Singapore industrial manufacturers, wholesale medical suppliers, and regional APAC B2B brands targeting commercial procurement buyers.',
    marketsCovered: 'Singapore CBD, Jurong Industrial Corridor, Tuas & APAC Regional Search',
    directQuestion: 'How does B2B SEO in Singapore generate qualified wholesale and industrial RFQs?',
    directAnswer: 'By turning technical product specs into crawlable category hubs, adding ProductModel and Organization schema, and targeting high-intent procurement queries across Google Search and AI Overviews.',
    voiceQueries: [
      'Who specializes in B2B and industrial SEO in Singapore?',
      'How do wholesale suppliers in Singapore rank on Google page one?',
      'Can AI SEO help engineering companies in Singapore get more RFQs?'
    ],
    challenges: [
      'Technical datasheets and engineering catalogs trapped inside unindexed PDFs.',
      'Small domestic search volume requiring precise commercial intent rather than generic blog fluff.',
      'Procurement buyers using ChatGPT and Google AI Overviews to shortlist approved Singapore vendors.'
    ],
    playbook: [
      { step: 'Spec-Sheet to HTML Hub Conversion', detail: 'Transform engineering attributes, certifications, and SKU tables into indexable product and category pages.' },
      { step: 'APAC B2B Entity & Directory Alignment', detail: 'Strengthen Singapore business entity signals and verified supplier citations.' },
      { step: 'RFQ Conversion Path Optimization', detail: 'Place clear specification tables and fast quote-request triggers above the fold.' }
    ],
    projectSlugs: ['admeth-singapore-industrial-heat-exchangers-seo', 'alcare-singapore-wholesale-first-aid-seo'],
    primaryService: { label: 'Explore SEO & AI Audit Services', href: '/services/seo-audit' },
    faqs: [
      { question: 'How do you map B2B SEO content for Singapore buying committees?', answer: 'I build separate high-intent pages for technical engineers (specs, tolerances, compliance) and procurement/CFO decision-makers (ROI, lead times, MOQs).' },
      { question: 'What types of Singapore businesses have you ranked?', answer: 'We have delivered page-one rankings for industrial heat exchanger suppliers (Admeth) and wholesale medical suppliers (Alcare).' },
      { question: 'Why is Singapore B2B SEO different from consumer SEO?', answer: 'Singapore B2B searches have lower monthly volume but very high contract value, so every technical spec and RFQ path matters.' },
      { question: 'Can you target both Singapore and wider APAC buyers?', answer: 'Yes. We structure regional entity signals and hreflang or subfolder targeting cleanly for Singapore and Southeast Asia.' },
      { question: 'Do our timezones overlap cleanly?', answer: 'Yes. Operating from UTC+6 gives near-full daily overlap with Singapore (UTC+8) working hours.' }
    ]
  },
  {
    slug: 'australia',
    code: 'AU',
    name: 'Australia',
    tag: 'AEO | Meta Ads | E-Commerce',
    focusKeyword: 'digital marketing specialist australia',
    secondaryKeywords: ['australia aeo consultant', 'meta ads australia', 'ecommerce seo australia'],
    metaTitle: 'Digital Marketing Specialist Australia | AEO & Ads | Muyeed',
    metaDescription: 'Grow Australian store & service leads with a digital marketing specialist Australia for AEO & Meta Ads. Book your free AU audit now!',
    headline: 'AI Overviews Authority, AEO & Meta Ads Scaling for Australian Brands',
    summary: 'Engineered for Australian e-commerce and consumer brands looking to dominate Google AI Overviews, capture local search, and scale Meta Ads ROAS.',
    marketsCovered: 'Sydney, Melbourne, Brisbane, Perth, Adelaide & Nationwide',
    directQuestion: 'How can Australian brands win Google AI Overviews and lower Meta Ads CPA?',
    directAnswer: 'By pairing structured AEO comparison content and Product schema for AI citations with modular Meta Ads creative testing sprints designed for Australian consumer buying triggers.',
    voiceQueries: [
      'Who can help an Australian brand rank inside Google AI Overviews?',
      'How do Australian e-commerce stores scale Meta Ads profitably in 2026?',
      'What is the best SEO and AEO strategy for Australian retail brands?'
    ],
    challenges: [
      'Rising Meta Ads CPMs across Sydney and Melbourne without fresh creative angles.',
      'Google AI Overviews intercepting product comparison searches before shoppers click.',
      'Slow Shopify and WordPress mobile templates hurting checkout conversion rates.'
    ],
    playbook: [
      { step: 'Australian AEO & Product Schema', detail: 'Structure buying guides and Product JSON-LD to capture top AI Overview product citations.' },
      { step: 'Creative-Led Meta Ads Testing', detail: 'Run isolated hook and format sprints to unlock lower CPAs and scalable ROAS.' },
      { step: 'Mobile Checkout & Speed Tuning', detail: 'Optimize Core Web Vitals so paid and organic Australian traffic converts smoothly.' }
    ],
    projectSlugs: ['black-magic-tan-australia-aeo', 'meta-ads-creative-testing-funnel'],
    primaryService: { label: 'Explore Meta Ads Services', href: '/services/meta-ads' },
    faqs: [
      { question: 'Do you configure Meta Conversions API (CAPI) for Australian Privacy compliance?', answer: 'Yes. I implement server-side Meta CAPI alongside GA4 so Australian e-commerce and lead-gen brands keep accurate attribution under iOS and privacy rules.' },
      { question: 'Have you achieved AI Overviews placement for Australian brands?', answer: 'Yes. For Black Magic Tan Australia, we drove +469% organic click growth, #1 local pack placement, and featured Google AI Overviews citations.' },
      { question: 'Do you handle both organic AEO and paid Meta Ads?', answer: 'Yes. Combining AI search visibility with Meta Ads retargeting captures shoppers across discovery and checkout.' },
      { question: 'How do reporting and calls work with AEST/AEDT?', answer: 'Our UTC+6 schedule overlaps smoothly with Australian afternoons for live syncs, alongside weekly async Loom reports.' },
      { question: 'Can you optimize Shopify or WooCommerce stores for Australia?', answer: 'Yes, including faceted navigation SEO, product feed hygiene, and mobile page speed.' }
    ]
  },
  {
    slug: 'europe',
    code: 'EU',
    name: 'Europe',
    tag: 'Local SEO | E-Commerce SEO',
    focusKeyword: 'international seo consultant europe',
    secondaryKeywords: ['european ecommerce seo', 'tourism local seo europe', 'multilingual seo consultant'],
    metaTitle: 'International SEO Consultant Europe | Multilingual SEO | Muyeed',
    metaDescription: 'Scale bookings & sales with an international SEO consultant Europe for tourism & e-commerce brands. Request your free EU audit now!',
    headline: 'Cross-Border E-Commerce & Tourism Local SEO Across European Markets',
    summary: 'Built for European e-commerce stores, hospitality operators, and multi-regional brands scaling organic bookings and cross-border visibility.',
    marketsCovered: 'Greece, Germany, Netherlands, France, Ireland, Nordics & Pan-EU',
    directQuestion: 'How does an international SEO consultant Europe scale bookings and e-commerce sales?',
    directAnswer: 'By aligning clean hreflang and multi-currency URL architecture, seasonal local intent optimization, and Google AI Overview citations for travelers and cross-border shoppers.',
    voiceQueries: [
      'How do tourism and car rental companies in Europe get more direct bookings?',
      'Who handles international and multilingual SEO for European e-commerce brands?',
      'How can European stores reduce dependence on paid aggregators and OTAs?'
    ],
    challenges: [
      'OTAs and aggregator marketplaces dominating travel and retail search results.',
      'Hreflang errors and multi-currency canonical issues splitting European ranking equity.',
      'Seasonal demand spikes requiring proactive pre-season local SEO and GBP execution.'
    ],
    playbook: [
      { step: 'International Architecture & Hreflang Cleanup', detail: 'Ensure each country and language variant indexes cleanly without cross-market cannibalization.' },
      { step: 'Direct-Booking Local & AI SEO', detail: 'Optimize Google Business Profiles and destination pages so travelers book directly instead of via OTAs.' },
      { step: 'Cross-Border Product & Category Scaling', detail: 'Fix faceted filters and build authoritative buying guides for EU shoppers.' }
    ],
    projectSlugs: ['vision-rent-a-car-mykonos', 'tennis-equipment-ecommerce-seo'],
    primaryService: { label: 'Explore Local SEO Services', href: '/services/local-seo' },
    faqs: [
      { question: 'How do you prevent hreflang loops and cross-border cannibalization in Europe?', answer: 'I audit hreflang return links, x-default fallbacks, and canonicals across subfolders or ccTLDs, pairing technical structure with local-intent transcreation.' },
      { question: 'Have you worked with European tourism and e-commerce clients?', answer: 'Yes, including Vision Rent a Car Mykonos in Greece (878 traveler interactions, 101 direct phone bookings) and a global tennis e-commerce brand ($91.2K tracked sales).' },
      { question: 'Can you help reduce reliance on OTAs and marketplaces?', answer: 'Yes. Direct Google Business Profile, AI Overview citations, and localized landing pages capture travelers before they pay aggregator commissions.' },
      { question: 'Do you support bilingual or multi-country sites?', answer: 'Yes. We audit hreflang, canonical tags, and localized metadata for multi-language storefronts.' },
      { question: 'How do you handle EU privacy and analytics?', answer: 'We configure GA4 and GTM around GDPR consent signals while preserving actionable conversion insights.' }
    ]
  },
  {
    slug: 'global-remote',
    code: 'GLOBAL',
    name: 'Bangladesh & Global Remote',
    tag: 'WordPress | Full-Stack Growth',
    focusKeyword: 'remote digital marketing and web developer',
    secondaryKeywords: ['wordpress speed optimization expert', 'remote seo consultant', 'digital marketer bangladesh'],
    metaTitle: 'Remote Digital Marketing & Web Developer | Global | Muyeed',
    metaDescription: 'Work directly with a remote digital marketing and web developer for AI SEO, Paid Ads & WordPress speed. Book your free audit today!',
    headline: 'Direct Senior Growth Execution From Dhaka to Global Founders Worldwide',
    summary: 'Anchored by a verified Google Business Profile in Dhaka and trusted by founders globally for turnarounds, WordPress speed, and full-funnel growth.',
    marketsCovered: 'Dhaka (Verified Google Business Profile) & Remote Worldwide via Upwork, Fiverr & Direct',
    directQuestion: 'What are the benefits of hiring a remote digital marketing and web developer directly?',
    directAnswer: 'You work directly with one senior specialist across AI SEO, Google Ads, Meta Ads, and WordPress development, eliminating agency handoffs, faster turnarounds, and lower overhead.',
    voiceQueries: [
      'Who is a verified remote AI SEO and WordPress specialist?',
      'Can one consultant handle both SEO turnaround and WordPress Core Web Vitals?',
      'How do I hire Muyeed Sifat remotely for ongoing growth?'
    ],
    challenges: [
      'Disconnected freelancers where the SEO blames the developer and the ads manager blames the landing page.',
      'Slow agency turnaround times delaying urgent Core Web Vitals or campaign fixes.',
      'Opaque reporting focused on impressions instead of qualified pipeline.'
    ],
    playbook: [
      { step: 'Full-Stack Diagnostic & Turnaround Plan', detail: 'Audit search indexing, paid ad waste, and WordPress bottlenecks under one unified roadmap.' },
      { step: 'Core Web Vitals & Landing Page Engineering', detail: 'Rebuild slow templates across WordPress, Shopify, Wix, and Webflow for green mobile scores.' },
      { step: 'Weekly Async Loom & Live Sync Cadence', detail: 'Clear deliverables via direct retainer, Upwork, or Fiverr with transparent Search Console & GA4 metrics.' }
    ],
    projectSlugs: ['wordpress-speed-conversion-rebuild', 'lunarnco-organic-growth-seo', 'ubizfloral-wedding-candelabras-aeo-seo'],
    primaryService: { label: 'Explore WordPress Development', href: '/services/wordpress-development' },
    faqs: [
      { question: 'Do you test WordPress speed optimizations on staging before pushing live?', answer: 'Yes. Every Core Web Vitals and script-deferral update (GTM, pixels, chat widgets) is tested on staging first so live layouts and tracking never break.' },
      { question: 'Where are you based and how do global clients hire you?', answer: 'I am based in Dhaka, Bangladesh (with a verified Google Business Profile) and work remotely worldwide directly, on Upwork, or on Fiverr.' },
      { question: 'Which web platforms do you support alongside marketing?', answer: 'WordPress, WooCommerce, Shopify, Wix, and Webflow for landing pages, speed optimization, and technical SEO.' },
      { question: 'Can you rescue a site after an organic traffic drop?', answer: 'Yes. For example, our Lunarnco.com SEO turnaround delivered +570% click growth and a 5x lift in impressions.' },
      { question: 'How quickly can we start a project?', answer: 'Most audits and onboarding kick off within 3 to 5 business days of alignment.' }
    ]
  }
];
