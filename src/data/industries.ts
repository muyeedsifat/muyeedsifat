export interface IndustryPageData {
  slug: string;
  name: string;
  tag: string;
  focusKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  headline: string;
  summary: string;
  directQuestion: string;
  directAnswer: string;
  voiceQueries: string[];
  challenges: string[];
  playbook: { step: string; detail: string }[];
  projectSlugs: string[];
  primaryService: { label: string; href: string };
  faqs: { question: string; answer: string }[];
}

export const industriesData: IndustryPageData[] = [
  {
    slug: 'ecommerce-retail',
    name: 'E-Commerce & Retail',
    tag: 'AI SEO | Meta Ads',
    focusKeyword: 'ecommerce seo services',
    secondaryKeywords: ['shopify seo agency', 'ecommerce aeo', 'meta ads for ecommerce'],
    metaTitle: 'Ecommerce SEO Services & Meta Ads Scaling | Muyeed Sifat',
    metaDescription: 'Grow online store revenue with ecommerce SEO services, faceted navigation fixes, schema & Meta Ads. Book your free store audit now!',
    headline: 'Ecommerce SEO Services Built for Catalog Scale & Direct Checkout Revenue',
    summary: 'Scaling online stores with technical faceted-navigation SEO, product schema, AEO buying guides, and high-ROAS Meta Ads creative testing.',
    directQuestion: 'How do ecommerce seo services increase online store revenue in 2026?',
    directAnswer: 'Effective ecommerce seo services eliminate faceted-navigation crawl bloat, structure Product and Offer JSON-LD schema, and target high-intent buying guides that earn citations in Google AI Overviews and ChatGPT while lowering paid acquisition costs.',
    voiceQueries: [
      'How do I fix Shopify faceted navigation crawl bloat for SEO?',
      'Who offers ecommerce SEO services that also improve Google AI Overviews visibility?',
      'What is the best way to combine Meta Ads retargeting with ecommerce SEO?'
    ],
    challenges: [
      'Filter parameters (size, color, specs) generating thousands of duplicate URLs that drain crawl budget.',
      'Category and product pages cannibalizing each other on commercial buyer keywords.',
      'Rising Meta Ads CPAs without organic buying guides to capture comparison shoppers.'
    ],
    playbook: [
      { step: 'Technical Crawl & Canonical Architecture', detail: 'Prune low-value filter URLs and consolidate authority onto high-converting category hubs.' },
      { step: 'Product & Merchant Schema Markup', detail: 'Implement Product, AggregateRating, and Offer JSON-LD for rich SERP stars and stock badges.' },
      { step: 'AEO & GEO Buying Guides', detail: 'Publish comparison tables and answer-first guides cited by ChatGPT, Perplexity, and Google AI.' },
      { step: 'Meta Ads Creative & Retargeting Funnel', detail: 'Pair organic discovery with UGC creative testing and dynamic product retargeting.' }
    ],
    projectSlugs: [
      'tennis-equipment-ecommerce-seo',
      'black-magic-tan-australia-aeo',
      'shopify-sleep-brand-seo',
      'ubizfloral-wedding-candelabras-aeo-seo',
      'jersey-pickle-local-seo',
      'meta-ads-creative-testing-funnel'
    ],
    primaryService: { label: 'AI SEO & Ecommerce Growth', href: '/services/ai-seo' },
    faqs: [
      {
        question: 'How long do ecommerce seo services take to increase store revenue?',
        answer: 'Most stores see measurable crawl and ranking improvements within 4 to 8 weeks, with compounding organic checkout revenue scaling over 3 to 6 months.'
      },
      {
        question: 'Do you optimize both Shopify and WooCommerce stores?',
        answer: 'Yes. We handle technical SEO, canonicalization, and schema markup across Shopify, WooCommerce, and custom headless storefronts.'
      },
      {
        question: 'How does AEO help online retail brands in 2026?',
        answer: 'Answer Engine Optimization structures your product specs and comparison guides so AI assistants recommend your store directly to high-intent shoppers.'
      },
      {
        question: 'Can you run Meta Ads alongside ecommerce SEO?',
        answer: 'Yes. Combining organic buying hubs with Meta Ads creative testing and retargeting lowers blended CPA and maximizes return on ad spend.'
      }
    ]
  },
  {
    slug: 'healthcare-wellness',
    name: 'Healthcare & Wellness',
    tag: 'Local SEO | AEO & GEO',
    focusKeyword: 'healthcare seo services',
    secondaryKeywords: ['medical local seo', 'clinic aeo optimization', 'patient lead generation'],
    metaTitle: 'Healthcare SEO Services & Patient Growth | Muyeed Sifat',
    metaDescription: 'Attract more patient bookings with healthcare SEO services built on E-E-A-T, Maps & AI answers. Request a confidential clinic audit!',
    headline: 'Healthcare SEO Services Designed for E-E-A-T Trust & Local Patient Bookings',
    summary: 'Helping clinics, mobile labs, and wholesale medical suppliers capture high-intent local patient searches and trusted AI Overview citations.',
    directQuestion: 'What makes healthcare seo services effective for clinics and medical providers?',
    directAnswer: 'Specialized healthcare seo services align clinical and patient-first language with strict Google E-E-A-T signals, MedicalBusiness schema, and Google Business Profile optimization so patients find and book your practice across Google Maps and AI search.',
    voiceQueries: [
      'How can a medical clinic rank higher on Google Maps near me?',
      'What are the best healthcare SEO services for counseling and mobile lab practices?',
      'How do healthcare providers get cited safely in Google AI Overviews?'
    ],
    challenges: [
      'Strict YMYL (Your Money or Your Life) quality thresholds requiring verifiable entity authority.',
      'Patients searching with conversational symptom and insurance questions rather than clinical jargon.',
      'Local aggregator directories outranking independent clinics and mobile healthcare providers.'
    ],
    playbook: [
      { step: 'E-E-A-T & Medical Entity Signals', detail: 'Structure practitioner credentials, MedicalBusiness schema, and transparent clinic NAP details.' },
      { step: 'Local Map Pack & GBP Optimization', detail: 'Optimize Google Business Profile categories, service areas, and location landing pages.' },
      { step: 'Patient-First AEO Content', detail: 'Answer common appointment, coverage, and preparation questions clearly for voice and AI search.' },
      { step: 'Conversion-Focused Intake Paths', detail: 'Streamline mobile booking forms and click-to-call triggers to maximize patient inquiries.' }
    ],
    projectSlugs: [
      'us-mobile-lab-local-seo',
      'mental-health-counseling-aeo-geo',
      'alcare-singapore-wholesale-first-aid-seo'
    ],
    primaryService: { label: 'AI SEO & Local Healthcare Visibility', href: '/services/ai-seo' },
    faqs: [
      {
        question: 'Why do healthcare websites need specialized SEO?',
        answer: 'Healthcare falls under Google strict YMYL standards, requiring clear E-E-A-T signals, accurate schema markup, and trustworthy patient-focused content.'
      },
      {
        question: 'Can local clinics outrank large medical directories?',
        answer: 'Yes. With strong Google Business Profile signals, localized service pages, and verified patient FAQs, independent practices regularly win top Map Pack spots.'
      },
      {
        question: 'How does voice search affect patient discovery?',
        answer: 'Patients frequently use voice assistants to ask for providers near them or check service availability, making conversational Q&A formatting essential.'
      },
      {
        question: 'Do you also work with B2B medical and wholesale suppliers?',
        answer: 'Yes. We have scaled both local patient clinics and B2B wholesale medical supply catalogs.'
      }
    ]
  },
  {
    slug: 'home-services-construction',
    name: 'Home Services & Construction',
    tag: 'Local SEO | Lead Gen',
    focusKeyword: 'home services seo',
    secondaryKeywords: ['contractor seo services', 'local map pack seo', 'emergency service leads'],
    metaTitle: 'Home Services SEO & Contractor Lead Gen | Muyeed Sifat',
    metaDescription: 'Win more emergency calls with home services SEO, Google Maps dominance & high-converting local pages. Book your free local audit now!',
    headline: 'Home Services SEO Engineered for Emergency Calls & Local Map-Pack Dominance',
    summary: 'Driving emergency service calls, contractor inquiries, and local map-pack dominance for remodeling, paving, and repair businesses.',
    directQuestion: 'How does home services seo generate more emergency calls and contractor leads?',
    directAnswer: 'High-performing home services seo combines hyper-local service-area pages, Google Business Profile optimization, and urgent-intent Google Ads so homeowners find and call your business first during near-me and voice searches.',
    voiceQueries: [
      'Who can help my contracting company rank #1 on Google Maps?',
      'How does home services SEO generate more phone calls for garage door and remodeling businesses?',
      'What is the fastest way to get emergency repair leads without wasting ad spend?'
    ],
    challenges: [
      'Homeowners clicking the top 3 Google Map Pack results immediately during urgent repairs.',
      'Thin city pages that fail to rank across neighboring service suburbs and counties.',
      'Expensive, broad-match Google Ads burning budget on DIY and out-of-area searches.'
    ],
    playbook: [
      { step: 'Google Business Profile Dominance', detail: 'Align primary categories, service lists, geo-tagged proof, and local citations.' },
      { step: 'Hyper-Local Service Area Hubs', detail: 'Build unique city and neighborhood pages backed by real project proof and local schema.' },
      { step: 'High-Intent Search & Call Ads', detail: 'Capture urgent repair calls with tight negative-keyword governance and call tracking.' },
      { step: 'Voice & Near-Me AEO Formatting', detail: 'Answer pricing, turnaround, and warranty questions directly for voice searchers.' }
    ],
    projectSlugs: [
      'ca-garage-doors-local-seo',
      'county-asphalt-construction-seo',
      'elite-bath-solutions-bathroom-remodeling-seo'
    ],
    primaryService: { label: 'Local SEO & Google Ads Lead Gen', href: '/services/ai-seo' },
    faqs: [
      {
        question: 'How fast can home services seo increase inbound phone calls?',
        answer: 'Google Business Profile and local on-page improvements often lift Map Pack visibility and phone calls within 30 to 60 days.'
      },
      {
        question: 'Do we need separate pages for every city we serve?',
        answer: 'Yes, when each city page features unique project details, local landmarks, and service specifics rather than duplicated boilerplate text.'
      },
      {
        question: 'Can you combine local SEO with Google Ads for immediate leads?',
        answer: 'Yes. Running high-intent Google Ads generates immediate calls while organic Map Pack rankings compound over time.'
      },
      {
        question: 'How do you track actual contractor leads?',
        answer: 'We track direct GBP phone calls, website form submissions, chat inquiries, and direction requests.'
      }
    ]
  },
  {
    slug: 'industrial-manufacturing',
    name: 'Industrial & Manufacturing',
    tag: 'B2B SEO | AI Overviews',
    focusKeyword: 'manufacturing seo services',
    secondaryKeywords: ['industrial b2b seo', 'oem seo strategy', 'manufacturing lead generation'],
    metaTitle: 'Manufacturing SEO Services & B2B Growth | Muyeed Sifat',
    metaDescription: 'Outrank directories with manufacturing SEO services, spec indexing & AI Overview citations for B2B buyers. Book your free B2B audit!',
    headline: 'Manufacturing SEO Services That Connect Direct Suppliers With B2B Procurement Buyers',
    summary: 'Bypassing aggregators and directories so direct manufacturers and B2B industrial suppliers win high-ticket procurement inquiries.',
    directQuestion: 'How do manufacturing seo services help direct suppliers outrank B2B directories?',
    directAnswer: 'Results-driven manufacturing seo services turn buried PDF spec sheets into crawlable, schema-enhanced product pages and technical buying guides, helping direct manufacturers outrank directories and win citations in B2B AI search.',
    voiceQueries: [
      'How can a direct manufacturer outrank industrial directories on Google?',
      'Who specializes in manufacturing SEO services for B2B equipment suppliers?',
      'How do B2B procurement buyers use AI Overviews to research custom suppliers?'
    ],
    challenges: [
      'Industry aggregators, forums, and middlemen occupying Page 1 for commercial buyer terms.',
      'Critical engineering tolerances, payload specs, and certifications locked inside unindexed PDFs.',
      'Long B2B procurement cycles requiring clear technical answers before RFQ submission.'
    ],
    playbook: [
      { step: 'Technical Spec & Catalog Indexing', detail: 'Convert static PDF specs into structured HTML tables with ProductModel and Manufacturer schema.' },
      { step: 'B2B Topical Authority Clusters', detail: 'Build deep category hubs covering custom fabrication, sizing, and compliance standards.' },
      { step: 'AI Overview & Procurement AEO', detail: 'Answer cost, lead-time, and engineering questions clearly to capture #1 AI citations.' },
      { step: 'Direct RFQ Conversion Funnels', detail: 'Simplify quote request forms and technical walk-through embeds for buyers.' }
    ],
    projectSlugs: [
      'hunt-custom-cargo-seo-aeo-geo',
      'admeth-singapore-industrial-heat-exchangers-seo'
    ],
    primaryService: { label: 'B2B AI SEO & GEO Strategy', href: '/services/ai-seo' },
    faqs: [
      { question: 'How do you target technical procurement buyers in manufacturing SEO?', answer: 'I build capability pages around [Process] + [Material] + [Certification] queries with spec tables and frictionless RFQ or CAD-upload conversion paths.' },
      {
        question: 'Can direct manufacturers outrank large B2B directories?',
        answer: 'Yes. By publishing granular technical specs, structured schema, and authoritative procurement guides, manufacturers regularly overtake generic aggregators.'
      },
      {
        question: 'Why are PDF catalogs bad for manufacturing SEO?',
        answer: 'PDFs rarely rank well for specific product attributes and lack structured schema; converting specs into crawlable web pages unlocks Page 1 rankings.'
      },
      {
        question: 'How does GEO help industrial B2B companies?',
        answer: 'Procurement managers increasingly ask AI tools for supplier comparisons and cost ranges, and GEO positions your brand as the cited authority.'
      },
      {
        question: 'Do you work with international industrial suppliers?',
        answer: 'Yes. We have delivered B2B manufacturing and engineering SEO growth in the USA, Singapore, and Southeast Asia.'
      }
    ]
  },
  {
    slug: 'legal-professional-services',
    name: 'Legal & Professional Services',
    tag: 'Local SEO | WordPress',
    focusKeyword: 'law firm seo services',
    secondaryKeywords: ['legal seo consultant', 'solicitor local seo', 'wordpress speed for law firms'],
    metaTitle: 'Law Firm SEO Services & Client Retainers | Muyeed Sifat',
    metaDescription: 'Sign higher-value client retainers with law firm SEO services, practice-area authority & fast pages. Book your free legal audit now!',
    headline: 'Law Firm SEO Services Built for Practice-Area Authority & Qualified Retainers',
    summary: 'Building search authority, Core Web Vitals speed, and high-converting landing pages for law firms and professional service providers.',
    directQuestion: 'How do law firm seo services win qualified client retainers in competitive cities?',
    directAnswer: 'Strategic law firm seo services pair hyper-targeted practice-area pages with LegalService schema, local Map Pack optimization, and fast WordPress conversion paths so prospective clients book consultations instead of bouncing to competitors.',
    voiceQueries: [
      'How do immigration and specialty law firms rank #1 in local search?',
      'What makes law firm SEO services effective in competitive metro areas?',
      'How can professional service websites improve mobile consultation conversions?'
    ],
    challenges: [
      'Hyper-competitive metro legal markets dominated by high-budget national firms.',
      'Prospective clients searching specific practice areas with urgent local intent.',
      'Slow, bloated WordPress sites hurting Core Web Vitals and mobile consultation rates.'
    ],
    playbook: [
      { step: 'Practice-Area & Location Silos', detail: 'Create focused landing pages for each legal specialty and regional jurisdiction.' },
      { step: 'LegalService & Attorney E-E-A-T', detail: 'Highlight bar accreditations, case guidance, and structured LegalService schema.' },
      { step: 'Core Web Vitals & WordPress Speed', detail: 'Eliminate render-blocking bloat to lift mobile speed and intake form completion.' },
      { step: 'AEO Legal Q&A Blocks', detail: 'Answer common eligibility and process questions clearly without giving generic fluff.' }
    ],
    projectSlugs: [
      'sony-law-solicitors-uk-immigration-seo',
      'wordpress-speed-conversion-rebuild'
    ],
    primaryService: { label: 'WordPress & Legal SEO Growth', href: '/services/wordpress-development' },
    faqs: [
      { question: 'Do your law firm SEO pages follow legal advertising ethics and E-E-A-T?', answer: 'Yes. Content avoids prohibited outcome guarantees, highlights verified attorney credentials, and implements LegalService and Attorney JSON-LD schema.' },
      {
        question: 'Can smaller law firms compete against big national legal directories?',
        answer: 'Yes. Focusing on specific practice areas and local city intent lets boutique firms win #1 local rankings and qualified retainers.'
      },
      {
        question: 'Does website speed really impact legal lead generation?',
        answer: 'Yes. Faster mobile pages lower bounce rates and directly increase consultation form submissions and phone calls.'
      },
      {
        question: 'Do you work with UK, US, and international law firms?',
        answer: 'Yes. We adapt copy, spelling, and local search compliance for UK solicitors, US attorneys, and consulting firms.'
      },
      {
        question: 'How do you handle sensitive legal content for AI search?',
        answer: 'We structure clear, factual informational summaries backed by LegalService schema and verified firm credentials.'
      }
    ]
  },
  {
    slug: 'travel-hospitality-local',
    name: 'Travel, Hospitality & Local Services',
    tag: 'Local SEO | Bookings',
    focusKeyword: 'local business seo services',
    secondaryKeywords: ['hospitality local seo', 'google maps booking seo', 'seasonal tourism seo'],
    metaTitle: 'Local Business SEO Services & Direct Bookings | Muyeed',
    metaDescription: 'Drive direct bookings and store visits with local business SEO services, Maps optimization & voice AEO. Book your free local audit!',
    headline: 'Local Business SEO Services That Turn Tourist & Nearby Searches Into Direct Bookings',
    summary: 'Capturing seasonal tourist bookings and high-intent local repair customers through Google Maps and localized search strategies.',
    directQuestion: 'How do local business seo services drive direct bookings without OTA commissions?',
    directAnswer: 'Targeted local business seo services optimize your Google Business Profile, regional landing pages, and mobile booking speed so travelers and nearby customers book directly with you instead of paying third-party OTA commissions.',
    voiceQueries: [
      'How can a local rental or hospitality business get more direct bookings from Google Maps?',
      'What are the best local business SEO services for seasonal tourism markets?',
      'How do I rank for near-me searches on mobile and voice assistants?'
    ],
    challenges: [
      'Online travel agencies (OTAs) and aggregators taking high commissions on local bookings.',
      'Seasonal demand spikes requiring early indexation and Map Pack readiness.',
      'Tourists relying heavily on mobile Google Maps and voice queries on the go.'
    ],
    playbook: [
      { step: 'Google Maps & 3-Pack Positioning', detail: 'Optimize GBP attributes, local photos, posts, and citation consistency.' },
      { step: 'Localized Destination Pages', detail: 'Target neighborhood, airport, port, and beach modifiers travelers actually search.' },
      { step: 'Mobile-First Booking UX', detail: 'Ensure fast load times, clear pricing, and one-tap WhatsApp or phone booking.' },
      { step: 'Voice & Conversational AEO', detail: 'Answer pickup, insurance, and hours questions directly for mobile assistants.' }
    ],
    projectSlugs: [
      'vision-rent-a-car-mykonos',
      'tech-force-pr-local-seo'
    ],
    primaryService: { label: 'Local SEO & Booking Growth', href: '/services/ai-seo' },
    faqs: [
      {
        question: 'How do local business seo services reduce OTA dependency?',
        answer: 'Ranking in the Google Map Pack and organic results for direct brand and location queries sends travelers straight to your booking page commission-free.'
      },
      {
        question: 'When should seasonal businesses start SEO?',
        answer: 'Ideally 3 to 4 months before peak season so rankings, Map Pack signals, and landing pages are locked in before travel demand spikes.'
      },
      {
        question: 'Do direction requests and calls count as measurable ROI?',
        answer: 'Yes. We track GBP phone calls, website clicks, and navigation direction requests directly from Google Business Profile insights.'
      },
      {
        question: 'Can this strategy work for local repair shops too?',
        answer: 'Yes. Any walk-in or service-area business benefits from stronger Map Pack visibility and high-intent local landing pages.'
      }
    ]
  },
  {
    slug: 'b2b-saas-niche-brands',
    name: 'B2B SaaS & Niche Brands',
    tag: 'Google Ads | Topical Authority',
    focusKeyword: 'b2b saas seo services',
    secondaryKeywords: ['b2b google ads management', 'saas pipeline seo', 'topical authority strategy'],
    metaTitle: 'B2B SaaS SEO Services & Pipeline Google Ads | Muyeed',
    metaDescription: 'Scale qualified pipeline with B2B SaaS SEO services, value-based Google Ads & authority clusters. Book your free strategy audit now!',
    headline: 'B2B SaaS SEO Services & Paid Search Engineered for Qualified Pipeline',
    summary: 'Restructuring search campaigns for qualified pipeline and scaling niche content ecosystems with long-term topical authority.',
    directQuestion: 'How do b2b saas seo services turn zero-click AI search into qualified pipeline?',
    directAnswer: 'Modern b2b saas seo services pair bottom-of-funnel comparison hubs and entity-rich topical authority with value-based Google Ads bidding, capturing buyers inside ChatGPT, Perplexity, and Google Search while eliminating wasted ad spend.',
    voiceQueries: [
      'How do B2B SaaS brands get recommended by ChatGPT and Perplexity?',
      'What is the best way to combine b2b saas seo services with Google Ads?',
      'How do I stop Google Ads from burning budget on non-buyer clicks?'
    ],
    challenges: [
      'Zero-click AI summaries reducing top-of-funnel blog clicks across B2B software categories.',
      'Google Ads campaigns optimizing for cheap form fills instead of qualified sales pipeline.',
      'Niche brands struggling to build domain authority against venture-backed competitors.'
    ],
    playbook: [
      { step: 'BOFU Comparison & Use-Case Hubs', detail: 'Capture high-intent alternative, vs., and industry-specific solution searches.' },
      { step: 'LLM Citation & GEO Optimization', detail: 'Structure original benchmarks and clear feature tables so AI engines cite your brand.' },
      { step: 'Value-Based Google Ads Restructure', detail: 'Feed CRM pipeline stages back into Google Ads and isolate high-intent exact-match terms.' },
      { step: 'Topical Authority Content Clusters', detail: 'Build comprehensive, interlinked knowledge hubs that compound organic visibility.' }
    ],
    projectSlugs: [
      'google-ads-search-campaign-restructure',
      'cichlidon-aquarium-seo',
      'lunarnco-organic-growth-seo'
    ],
    primaryService: { label: 'Google Ads & B2B Search Strategy', href: '/services/google-ads' },
    faqs: [
      { question: 'Why focus on BOFU comparison and alternatives pages for B2B SaaS?', answer: 'Bottom-of-funnel comparison, integration, and [Competitor] alternatives pages capture buyers ready to book demos and drive measurable SQL pipeline.' },
      {
        question: 'How do b2b saas seo services adapt to zero-click AI search?',
        answer: 'We shift focus toward bottom-of-funnel comparison queries, structured tables, and entity signals that win citations inside ChatGPT and Google AI Overviews.'
      },
      {
        question: 'Should B2B SaaS companies run Google Ads and SEO together?',
        answer: 'Yes. Google Ads captures immediate demo intent while SEO and GEO lower long-term customer acquisition cost.'
      },
      {
        question: 'How do you prevent wasted spend in B2B Google Ads?',
        answer: 'Through strict negative keyword governance, intent-segmented campaigns, and offline CRM conversion tracking.'
      },
      {
        question: 'Can niche brands build strong topical authority without huge budgets?',
        answer: 'Yes. Focused topic clusters and clean technical architecture routinely outperform bloated generalist competitors.'
      }
    ]
  }
];
