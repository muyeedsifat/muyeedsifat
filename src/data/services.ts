export type ServiceFaq = { question: string; answer: string };
export type ServiceData = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  metaTitle: string;
  metaDescription: string;
  packages: { label: string; name: string; description: string; featured?: boolean; features: string[] }[];
  audiences: string[];
  reasons: { title: string; description: string }[];
  projects: { title: string; description: string }[];
  articles: string[];
  faqs: ServiceFaq[];
  primary: boolean;
  meaning?: { term: string; definition: string }[];
  coreServices?: { num: string; stage: string; title: string; deliverables: string[]; href?: string; ctaLabel?: string }[];
};

export const services: ServiceData[] = [
  {
    slug: 'ai-seo',
    name: 'AI SEO',
    eyebrow: 'SEO • AEO • GEO',
    title: 'AI SEO for Search and AI Visibility',
    description:
      'Build stronger visibility across Google Search, AI Overviews and answer engines with a strategy that combines technical SEO, content, authority, AEO and GEO.',
    cta: 'Improve Visibility',
    metaTitle: 'AI SEO Services for Search & AI Visibility | Muyeed',
    metaDescription:
      'Scale organic visibility with AI SEO, AEO & GEO for Google Search, AI Overviews & ChatGPT citations. Book your free AI SEO audit now!',
    packages: [
      {
        label: 'One-Time',
        name: 'AI SEO Audit',
        description: 'Technical SEO, content, internal linking, authority and AI visibility analysis with prioritized actions.',
        features: [
          'Full technical & indexation audit',
          'AEO & GEO answer readiness review',
          'Entity & topical coverage gaps',
          'Prioritized action roadmap'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Monthly AI SEO',
        description: 'Ongoing SEO, AEO, GEO, content optimization, technical improvements and authority growth.',
        featured: true,
        features: [
          'Continuous SEO, AEO & GEO execution',
          'Topical authority & content tuning',
          'Internal linking & schema updates',
          'Monthly ranking & organic reporting'
        ]
      },
      {
        label: 'Flexible',
        name: 'Custom AI SEO',
        description: 'A tailored engagement built around your site, priorities, growth targets and available resources.',
        features: [
          'Tailored cross-channel strategy',
          'Custom technical sprint deliverables',
          'Competitive entity positioning',
          'Dedicated growth milestone tracking'
        ]
      }
    ],
    audiences: ['SaaS companies', 'Ecommerce brands', 'Local businesses', 'Professional services', 'Brands losing organic visibility', 'Teams targeting AI search'],
    reasons: [
      { title: 'SEO, AEO and GEO together', description: 'Traditional search and AI visibility are treated as connected parts of the same discoverability strategy.' },
      { title: 'Search intent first', description: 'Pages and content are mapped to the questions, comparisons and commercial searches that matter.' },
      { title: 'Technical foundations', description: 'Crawlability, indexation, site structure, internal links and schema are reviewed before scaling content.' },
      { title: 'Entity and authority signals', description: 'Brand clarity, topical coverage and third-party mentions support both search and answer engines.' },
      { title: 'Content built for usefulness', description: 'Content is structured to answer users directly while still supporting depth, trust and conversion.' },
      { title: 'Measurable execution', description: 'Actions are tied to visibility, rankings, organic traffic and business-relevant outcomes.' }
    ],
    projects: [
      { title: "Hunt's Custom Cargo | AI SEO, AEO & GEO Growth", description: 'Scaled commercial trailer manufacturer from regional obscurity to 12.6K organic clicks, 400K impressions, and #1 AI Overview citations.' },
      { title: 'Black Magic Tan Australia | AEO & AI Overviews Placement', description: 'Earned featured product citation inside Google AI Overviews and secured #1 Local Pack positioning across Australian metro areas.' },
      { title: 'Ubiz Floral & Decor | Wedding Decor E-Commerce & AEO', description: 'Captured top transactional rankings for wedding candelabras and high-volume conversational AEO sizing queries.' }
    ],
    articles: ['Generative AI Search: How AI Changes Search Results', 'AEO vs GEO vs SEO: Complete Optimization Framework', 'High Intent PPC Keywords: Commercial Search Research'],
    faqs: [
      { question: 'What is AI SEO?', answer: 'AI SEO combines traditional search optimization with content, entity and authority strategies that improve visibility in both search engines and AI-generated answers.' },
      { question: 'What is the difference between SEO, AEO and GEO?', answer: 'SEO focuses on organic search visibility, AEO on answer-oriented experiences, and GEO on improving how brands and content surface in generative AI systems.' },
      { question: 'Can AI SEO improve ChatGPT visibility?', answer: 'It can improve discoverability signals such as authoritative mentions, crawlable content, entity clarity and topical coverage, but no provider can guarantee inclusion in a specific AI response.' },
      { question: 'How long does AI SEO take?', answer: 'Timing depends on competition, site health, content quality, authority and the amount of implementation required.' },
      { question: 'Do I still need traditional SEO?', answer: 'Yes. Technical SEO, crawlability, indexation, content quality and authority remain foundational.' }
    ],
    primary: true,
    meaning: [
      {
        term: 'SEO',
        definition: 'Search Engine Optimization. Earns rankings on Google and Bing through technical health, content, and authority.'
      },
      {
        term: 'AEO',
        definition: 'Answer Engine Optimization. Structures content so it gets pulled into direct answers, voice responses, and featured snippets.'
      },
      {
        term: 'GEO',
        definition: 'Generative Engine Optimization. Formats pages and entity data so AI tools such as ChatGPT and Perplexity cite your brand as a source.'
      }
    ],
    coreServices: [
      {
        num: '01',
        stage: 'Starting Point',
        title: 'Website Audit',
        href: '/services/seo-audit',
        ctaLabel: 'Explore SEO & AI Audit',
        deliverables: [
          'AI Visibility Audit (AEO / GEO readiness)',
          'Technical SEO Audit',
          'On-Page SEO Audit',
          'Off-Page SEO Audit'
        ]
      },
      {
        num: '02',
        stage: 'Foundation',
        title: 'Tracking & Analysis',
        href: '/services/seo-audit',
        ctaLabel: 'Review Audit & Tracking',
        deliverables: [
          'Google Search Console, GA4, Google Tag Manager, Bing Webmaster Tools & Microsoft Clarity setup',
          'Competitor gap & positioning analysis',
          'Commercial & informational keyword research'
        ]
      },
      {
        num: '03',
        stage: 'On-Site',
        title: 'On-Page SEO',
        deliverables: [
          'Meta title, meta description & H1-H4 heading optimization',
          'Internal & external contextual linking optimization',
          'Content optimization, image alt text & URL structure',
          'Open Graph & Twitter Card tags'
        ]
      },
      {
        num: '04',
        stage: 'On-Site',
        title: 'Technical SEO',
        href: '/services/technical-seo',
        ctaLabel: 'Explore Technical SEO',
        deliverables: [
          'Google Search Console indexing fixes & canonical optimization',
          'Schema markup implementation & Core Web Vitals speed tuning',
          'Mobile-friendliness, XML sitemap & robots.txt optimization',
          'HTTPS/SSL review, 404/broken link fixes, redirect chain cleanup & hreflang'
        ]
      },
      {
        num: '05',
        stage: 'Authority',
        title: 'Off-Page SEO',
        deliverables: [
          'Foundational brand & directory link creation',
          'Digital PR & editorial guest placements',
          'Competitor backlink gap acquisition & authority growth'
        ]
      },
      {
        num: '06',
        stage: 'Local Visibility (Optional)',
        title: 'Local SEO',
        href: '/services/local-seo',
        ctaLabel: 'Explore Local SEO',
        deliverables: [
          'Google Business Profile optimization, posts & review management',
          'Local citations, map directions & NAP consistency audits',
          'Location-specific landing pages, local schema & local link building'
        ]
      },
      {
        num: '07',
        stage: 'AI Visibility',
        title: 'Advanced AEO / GEO',
        deliverables: [
          'AI-optimized blog, commercial & industry page content writing',
          'Entity & Knowledge Graph optimization across third-party sources',
          'LLMs.txt setup (a technical file that helps AI tools read your site correctly)',
          'Content structured for conversational & voice search'
        ]
      }
    ]
  },
  {
    slug: 'google-ads',
    name: 'Google Ads',
    eyebrow: 'Paid Search',
    title: 'Google Ads Built Around Conversions',
    description:
      'Capture high-intent search demand with campaigns structured around relevant keywords, reliable measurement, controlled spend and continuous optimization.',
    cta: 'Improve PPC Performance',
    metaTitle: 'Google Ads Management Services & Paid Search | Muyeed',
    metaDescription:
      'Cut wasted spend with Google Ads management built on high-intent keywords, tracking & Value Bidding. Book your free PPC audit today!',
    packages: [
      {
        label: 'One-Time',
        name: 'Campaign Setup',
        description: 'Keyword research, account structure, campaign build, conversion setup and launch preparation.',
        features: [
          'Commercial intent keyword research',
          'Targeted ad group architecture',
          'Server-side & GA4 conversion tracking',
          'Compelling responsive search ads'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Monthly Management',
        description: 'Search-term analysis, bidding review, testing, optimization, budget control and reporting.',
        featured: true,
        features: [
          'Daily search query & negative control',
          'Smart bidding & budget optimization',
          'Continuous copy & asset A/B testing',
          'Transparent conversion & ROI reports'
        ]
      },
      {
        label: 'Flexible',
        name: 'Google Ads Audit',
        description: 'A focused review of structure, search terms, tracking, ads, bidding and landing-page alignment.',
        features: [
          'Wasted ad spend analysis',
          'Search term & query intent audit',
          'Conversion tag troubleshooting',
          'Clear restructuring roadmap'
        ]
      }
    ],
    audiences: ['Service businesses', 'B2B companies', 'Local lead generation', 'High-intent ecommerce', 'Businesses needing immediate demand', 'Teams with underperforming accounts'],
    reasons: [
      { title: 'Intent-led keyword strategy', description: 'Campaigns are organized around commercial intent instead of broad traffic volume.' },
      { title: 'Search term control', description: 'Query analysis and negative keywords help reduce irrelevant spend.' },
      { title: 'Conversion tracking', description: 'Optimization decisions need reliable conversion data and clearly defined actions.' },
      { title: 'Ad copy testing', description: 'Messaging can be tested around offer, intent and landing-page alignment.' },
      { title: 'Budget and bidding review', description: 'Spend is monitored against campaign priorities and available conversion data.' },
      { title: 'Landing-page alignment', description: 'WordPress skills are useful when the ad click experience needs a stronger landing page.' }
    ],
    projects: [
      { title: 'Search Campaign Restructure & Intent Alignment', description: 'Rebuilt account structure around commercial intent themes, reducing cost-per-acquisition by 34% while lifting qualified leads by 62%.' },
      { title: 'Elite Bath Solutions | Local Intent Conversion Strategy', description: 'Captured high-ticket local bathroom remodeling search volume with tightly aligned ad assets and landing-page message matching.' },
      { title: 'Admeth Industrial | Singapore B2B Search Dominance', description: 'Engineered high-intent B2B search campaigns connecting enterprise engineering buyers with precision industrial heat exchanger units.' }
    ],
    articles: ['Google Ads Campaign Structure for Maximum Conversions', 'High Intent PPC Keywords: Commercial Search Research', 'AEO vs GEO vs SEO: Complete Optimization Framework'],
    faqs: [
      { question: 'What does Google Ads management include?', answer: 'Campaign structure, keyword strategy, ad copy, negative keywords, conversion tracking, ongoing optimization and performance reporting.' },
      { question: 'Can you improve an existing Google Ads account?', answer: 'Yes. Existing accounts can be audited, cleaned up and restructured before ongoing optimization.' },
      { question: 'Do you guarantee a specific ROAS?', answer: 'No. Performance depends on competition, offer strength, landing pages, tracking quality, budget and market conditions.' },
      { question: 'Do you set up conversion tracking?', answer: 'Conversion measurement can be included where account access and technical setup allow it.' },
      { question: 'Can Google Ads work with SEO?', answer: 'Yes. Paid search can capture immediate demand while SEO builds longer-term organic visibility.' }
    ],
    primary: true
  },
  {
    slug: 'meta-ads',
    name: 'Meta Ads',
    eyebrow: 'Facebook • Instagram',
    title: 'Meta Ads That Reach the Right Audience',
    description:
      'Build Facebook and Instagram campaigns around audience targeting, creative testing, retargeting and clear conversion goals.',
    cta: 'Launch Better Campaigns',
    metaTitle: 'Meta Ads Management for Facebook & Instagram | Muyeed',
    metaDescription:
      'Scale Facebook & Instagram ROAS with Meta Ads creative testing, retargeting & funnel optimization. Request your free Meta Ads audit!',
    packages: [
      {
        label: 'One-Time',
        name: 'Campaign Setup',
        description: 'Audience planning, campaign structure, tracking checks, ad setup and launch preparation.',
        features: [
          'Audience & custom persona mapping',
          'Meta Pixel & CAPI tracking check',
          'Creative testing framework setup',
          'High-converting campaign launch'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Monthly Management',
        description: 'Creative testing, audience refinement, retargeting, budget optimization and reporting.',
        featured: true,
        features: [
          'Continuous creative hook testing',
          'Warm audience & retargeting funnels',
          'Budget scaling & ROAS monitoring',
          'Detailed weekly performance insights'
        ]
      },
      {
        label: 'Flexible',
        name: 'Meta Ads Audit',
        description: 'A focused review of audiences, creatives, campaign structure, tracking and funnel alignment.',
        features: [
          'Audience overlap & fatigue audit',
          'Ad creative & hook performance check',
          'Conversion funnel bottleneck diagnosis',
          'Practical scale recommendations'
        ]
      }
    ],
    audiences: ['Ecommerce brands', 'Local businesses', 'Lead generation companies', 'Personal brands', 'Product launches', 'Retargeting campaigns'],
    reasons: [
      { title: 'Audience segmentation', description: 'Campaigns are structured around audience intent, stage and available first-party data.' },
      { title: 'Creative testing', description: 'Hooks, formats and messages are tested systematically instead of changing everything at once.' },
      { title: 'Retargeting strategy', description: 'Warm audiences can be re-engaged based on meaningful site or content behavior.' },
      { title: 'Conversion focus', description: 'Campaign goals and tracking are aligned with actions that matter to the business.' },
      { title: 'Budget discipline', description: 'Spend is allocated based on campaign goals, data quality and testing priorities.' },
      { title: 'Landing-page support', description: 'When needed, WordPress landing pages can be improved to support the paid social funnel.' }
    ],
    projects: [
      { title: 'Meta Ads Creative Testing & Retargeting Funnel', description: 'Engineered modular hook and format testing across Facebook & Instagram, generating 3.8x blended ROAS and reducing customer acquisition cost by 45%.' },
      { title: 'Tennis Equipment Dominance | E-Commerce Scaling', description: 'Scaled direct-to-consumer sports gear revenue through multi-stage retargeting, dynamic catalog ads, and top-of-funnel video creative sprints.' },
      { title: 'Black Magic Tan Australia | DTC Social Acquisition', description: 'Integrated Meta video hooks with search retargeting to maximize branded sales volume across competitive Australian beauty markets.' }
    ],
    articles: ['Meta Ads Audience Testing Framework for Predictable Scale', 'Google Ads Campaign Structure for Maximum Conversions', 'Generative AI Search: How AI Changes Search Results'],
    faqs: [
      { question: 'What platforms are included in Meta Ads?', answer: 'Meta Ads typically covers Facebook and Instagram placements managed through Meta Ads Manager.' },
      { question: 'Do you create ad creatives?', answer: 'Creative strategy and direction can be included. Final design production depends on the agreed scope.' },
      { question: 'Can you run lead generation campaigns?', answer: 'Yes. Meta can be used for lead forms, landing-page campaigns, retargeting and offer promotion.' },
      { question: 'How many audiences should be tested?', answer: 'The right number depends on budget, market size, offer and the amount of usable data.' },
      { question: 'Do you manage retargeting?', answer: 'Yes. Retargeting can be included in both campaign setup and monthly management.' }
    ],
    primary: true
  },
  {
    slug: 'wordpress-development',
    name: 'WordPress Development',
    eyebrow: 'Supporting Skill',
    title: 'WordPress Support for Better Marketing',
    description:
      'When the website becomes the bottleneck, I can build or improve WordPress pages that support SEO, paid campaigns and conversion goals.',
    cta: 'Improve Your Website',
    metaTitle: 'WordPress Development for Marketing Websites | Muyeed',
    metaDescription:
      'Get fast WordPress development and landing pages built for Core Web Vitals, clean SEO & higher leads. Book your free site audit now!',
    packages: [
      {
        label: 'One-Time',
        name: 'Website Build',
        description: 'Responsive WordPress website with core pages, SEO-ready structure and conversion-focused layouts.',
        features: [
          'Responsive desktop & mobile layouts',
          'Built-in technical SEO foundations',
          'Core Web Vitals & speed optimized',
          'Conversion-focused page structure'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Monthly Support',
        description: 'Content updates, landing pages, layout changes, maintenance and performance improvements.',
        featured: true,
        features: [
          'High-converting landing page creation',
          'Regular security & plugin updates',
          'Speed & performance monitoring',
          'Continuous UX & conversion tweaks'
        ]
      },
      {
        label: 'Flexible',
        name: 'Landing Page Project',
        description: 'Focused WordPress landing pages built to support paid campaigns or organic search goals.',
        features: [
          'Ad-matched landing page layout',
          'Fast loading & mobile optimized',
          'Form & analytics tracking integration',
          'A/B testing ready architecture'
        ]
      }
    ],
    audiences: ['Service businesses', 'Personal brands', 'New businesses', 'Marketing teams', 'Companies redesigning older sites', 'Campaigns needing better landing pages'],
    reasons: [
      { title: 'Marketing-first structure', description: 'Pages are designed around the traffic source, user intent and next conversion step.' },
      { title: 'Elementor-friendly builds', description: 'Layouts remain practical to edit and maintain without unnecessary custom-code dependency.' },
      { title: 'Responsive layouts', description: 'Desktop, tablet and mobile experiences are treated as part of the same conversion path.' },
      { title: 'SEO-ready foundations', description: 'Semantic structure, metadata, internal links and performance considerations are built in.' },
      { title: 'Performance awareness', description: 'Image handling, page weight and unnecessary plugins are considered during implementation.' },
      { title: 'Supports paid media', description: 'Landing pages can be aligned to Google Ads and Meta Ads campaigns when needed.' }
    ],
    projects: [
      { title: 'WordPress High-Conversion Landing Page & Speed Optimization', description: 'Engineered sub-800ms load times, 99 mobile Core Web Vitals score, and lifted direct conversion rates by 42% on marketing pages.' },
      { title: "Hunt's Custom Cargo | Custom Web Architecture", description: 'Architected Elementor-backed catalog and product spec layouts with structured schema to support rapid direct quote submissions.' },
      { title: 'Ubiz Floral & Decor | Fast-Loading E-Commerce Architecture', description: 'Rebuilt heavy product gallery templates, eliminating Cumulative Layout Shift and boosting organic search interaction rates.' }
    ],
    articles: ['WordPress Speed Optimization Checklist for Peak Performance', 'Generative AI Search: How AI Changes Search Results', 'AEO vs GEO vs SEO: Complete Optimization Framework'],
    faqs: [
      { question: 'Do you build with Elementor?', answer: 'Yes. Elementor can be used so the site remains easy to edit with drag-and-drop controls.' },
      { question: 'Will the website be mobile responsive?', answer: 'Yes. Layouts are planned for desktop, tablet and mobile breakpoints.' },
      { question: 'Can you redesign an existing WordPress site?', answer: 'Yes. Redesigns can improve structure, messaging, usability and conversion paths.' },
      { question: 'Do you include SEO setup?', answer: 'Core on-page SEO structure can be included, while deeper SEO work can be added through the AI SEO service.' },
      { question: 'Do you provide maintenance?', answer: 'Yes. Monthly support can cover updates, content changes, landing pages and ongoing improvements.' }
    ],
    primary: false
  },
  {
    slug: 'local-seo',
    name: 'Local SEO',
    eyebrow: 'Google Maps • Local Pack • Calls',
    title: 'Local SEO & Google Business Profile Growth',
    description:
      'Capture high-intent nearby customers, Google Map Pack top-3 rankings, phone calls, and direction requests with hands-on Local SEO and Google Business Profile optimization.',
    cta: 'Grow Local Leads',
    metaTitle: 'Local SEO Services & Google Business Profile | Muyeed',
    metaDescription:
      'Rank top 3 on Google Maps with local SEO services, Google Business Profile optimization & city landing pages that drive calls. Claim your free audit!',
    packages: [
      {
        label: 'One-Time',
        name: 'Google Maps & Local Audit',
        description: 'Full audit of your Google Business Profile, citations, NAP consistency, and local competitor rankings.',
        features: [
          'Google Business Profile category & service audit',
          'NAP consistency & citation gap check',
          'Local keyword & Map Pack heatmap review',
          'Prioritized local growth roadmap'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Monthly Local SEO',
        description: 'Ongoing Google Business Profile optimization, local citations, location landing pages, and Map Pack growth.',
        featured: true,
        features: [
          'Weekly profile posts, photos & Q&A updates',
          'Local citation & review velocity strategy',
          'City & service-area landing pages',
          'Call, click & direction request reporting'
        ]
      },
      {
        label: 'Multi-Location',
        name: 'Regional Expansion',
        description: 'Scalable local SEO architecture for multi-city contractors, clinics, and regional service brands.',
        features: [
          'Unique city & suburb landing page hubs',
          'LocalBusiness JSON-LD schema per location',
          'Localized backlinks & regional PR',
          'Multi-branch GBP governance'
        ]
      }
    ],
    audiences: ['Home services & contractors', 'Medical & dental clinics', 'Law firms & solicitors', 'Local retail stores', 'Auto & rental businesses', 'Multi-location brands'],
    reasons: [
      { title: 'Google Map Pack #1 focus', description: 'Most local buyers call directly from the top 3 Map Pack results before ever scrolling to organic links.' },
      { title: 'Complete GBP optimization', description: 'Primary and secondary categories, services, posts, Q&As, and attributes are tuned to match buyer intent.' },
      { title: 'NAP & citation consistency', description: 'Clean business name, address, and phone signals across directories build strong local trust.' },
      { title: 'Non-template city pages', description: 'Location pages are built around real local proof and service details instead of thin duplicate copy.' },
      { title: 'Local schema markup', description: 'LocalBusiness, GeoCoordinates, and hasMap JSON-LD connect your website directly to your GBP.' },
      { title: 'Call & direction tracking', description: 'Reporting focuses on direct phone calls, quote requests, and navigation clicks.' }
    ],
    projects: [
      { title: 'CA Garage Doors | Emergency Service Lead Acceleration', description: '505 direct phone calls (+55%), +2,700% chat inquiry surge, and 1,022 total customer actions.' },
      { title: 'Elite Bath Solutions | Local Bathroom Remodeling Dominance', description: 'Ranked #1 across Woodstock and Cartersville, GA for high-ticket bathroom remodeling queries.' },
      { title: 'Vision Rent a Car Mykonos | Tourist Vehicle Bookings', description: '878 traveler interactions, 101 direct phone bookings, and 398 navigation direction requests.' }
    ],
    articles: ['Local SEO & Google Business Profile: Ranking in AI Maps (2026)', 'Zero-Click SEO Strategy: Turning AI Summaries Into Leads (2026)', 'Answer Engine Optimization (AEO): The Complete 2026 Checklist'],
    faqs: [
      { question: 'How long does local SEO take to improve Google Maps rankings?', answer: 'Most businesses see measurable improvements in Map Pack visibility, calls, and direction requests within 30 to 90 days.' },
      { question: 'Do I need a physical storefront for local SEO?', answer: 'No. Service-area businesses such as plumbers, mobile labs, and contractors can rank strongly using verified service-area GBP settings.' },
      { question: 'How do you connect my Google Business Profile to my website?', answer: 'Through matching NAP details, LocalBusiness schema with hasMap and sameAs properties, and dedicated location landing pages.' },
      { question: 'Do you handle Google Business Profile suspension recovery and spam fighting?', answer: 'Yes. I help resolve disabled or suspended GBP listings with clean compliance documentation and report spammy keyword-stuffed competitor listings.' },
      { question: 'Can local SEO help with voice search and AI Maps?', answer: 'Yes. Structured local FAQs and clean entity signals help voice assistants and AI summaries recommend your business.' }
    ],
    primary: false,
    meaning: [
      {
        term: 'Local SEO',
        definition: 'Ranks your Google Business Profile and city pages in the top 3 Map Pack for high-intent local searches.'
      },
      {
        term: 'Local AEO',
        definition: 'Structures hours, pricing, and service-area answers so voice assistants recommend your business first.'
      },
      {
        term: 'Local GEO',
        definition: 'Connects GBP, NAP citations, and LocalBusiness schema so AI Maps and ChatGPT verify your local authority.'
      }
    ],
    coreServices: [
      {
        num: '01',
        stage: 'Profile Core',
        title: 'Google Business Profile Optimization',
        deliverables: [
          'Primary & secondary category alignment for maximum local relevance',
          'Complete services, products, attributes, and verified service-area setup',
          'Q&A seeding and profile completeness matching buyer search intent'
        ]
      },
      {
        num: '02',
        stage: 'Engagement',
        title: 'Profile Posts, Photos & Review Management',
        deliverables: [
          'Consistent weekly profile updates highlighting seasonal offers and case wins',
          'Geo-relevant job-site, storefront, and team photo uploads',
          'Review velocity workflows and keyword-natural owner replies'
        ]
      },
      {
        num: '03',
        stage: 'On-Site Local',
        title: 'Location Landing Pages & Local Schema',
        deliverables: [
          'Unique city & service-area landing pages with real local project proof',
          'LocalBusiness, GeoCoordinates, and hasMap JSON-LD schema',
          'Voice-ready local FAQs for near-me and emergency queries'
        ]
      },
      {
        num: '04',
        stage: 'Authority',
        title: 'Local Citation With NAP Consistency',
        deliverables: [
          '100% Name, Address, Phone (NAP) alignment across Apple, Bing, Yelp & directories',
          'Duplicate listing suppression and outdated citation cleanup',
          'Industry-specific local directory and chamber placements'
        ]
      },
      {
        num: '05',
        stage: 'Geo Signals',
        title: 'Map Citation & Driving Direction',
        deliverables: [
          'Map embed, coordinate, and regional corridor relevance signals',
          'Driving-direction and click-to-call conversion path optimization',
          'Local landmark and service-radius reinforcement for Map Pack #1'
        ]
      }
    ]
  },
  {
    slug: 'technical-seo',
    name: 'Technical SEO',
    eyebrow: 'Crawlability • Schema • Core Web Vitals',
    title: 'Technical SEO & Site Architecture Optimization',
    description:
      'Fix indexing blockers, eliminate crawl bloat, implement structured schema, and optimize Core Web Vitals so search engines and AI crawlers index your best pages.',
    cta: 'Fix Technical SEO',
    metaTitle: 'Technical SEO Services & Schema Architecture | Muyeed',
    metaDescription:
      'Fix indexing errors, faceted crawl bloat, Core Web Vitals & schema markup with technical SEO services. Book your free tech audit now!',
    packages: [
      {
        label: 'One-Time',
        name: 'Technical SEO Sprint',
        description: 'Deep crawl diagnostics, canonical cleanup, sitemap/robots fixes, and schema deployment.',
        features: [
          'Search Console indexing & error resolution',
          'Canonical & redirect chain cleanup',
          'XML sitemap & robots.txt optimization',
          'JSON-LD schema implementation'
        ]
      },
      {
        label: 'E-Commerce',
        name: 'Catalog & Crawl Optimization',
        description: 'Built for Shopify, WooCommerce, and large catalogs suffering from faceted filter bloat.',
        featured: true,
        features: [
          'Faceted navigation indexation control',
          'Product, Offer & AggregateRating schema',
          'Internal link equity consolidation',
          'Core Web Vitals & LCP/CLS tuning'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Technical Retainer',
        description: 'Continuous monitoring against crawl regressions, site migrations, and search updates.',
        features: [
          'Monthly Ahrefs & GSC health monitoring',
          'Migration & URL restructure support',
          'Hreflang & multi-region governance',
          'Ongoing speed & schema maintenance'
        ]
      }
    ],
    audiences: ['E-commerce stores with filter bloat', 'Sites with GSC indexing errors', 'Businesses migrating domains', 'B2B manufacturers with PDF catalogs', 'Slow WordPress or Next.js sites', 'Multi-region brands'],
    reasons: [
      { title: 'Crawl budget efficiency', description: 'Stop search engines from wasting crawl budget on duplicate parameters, tags, and orphan pages.' },
      { title: 'Clean canonical & redirect paths', description: 'Eliminate redirect chains, 404s, and non-canonical URLs in sitemaps.' },
      { title: 'Rich JSON-LD schema', description: 'Implement Product, Service, LocalBusiness, FAQPage, and Article schema without validation errors.' },
      { title: 'Core Web Vitals speed', description: 'Improve LCP, INP, and CLS so mobile users convert instead of bouncing.' },
      { title: 'AI crawler readiness', description: 'Ensure clean HTML structure, sitemaps, and llms.txt so LLM crawlers ingest your site accurately.' },
      { title: 'Zero-guesswork verification', description: 'Every fix is verified in Google Search Console and Ahrefs Site Audit.' }
    ],
    projects: [
      { title: 'Tennis Equipment Dominance | E-Commerce Scaling & Revenue', description: 'Eliminated 40,000+ duplicate filter URLs, lifting crawl efficiency by 310% and scaling clicks 11x.' },
      { title: 'WordPress High-Conversion Landing Page & Speed Optimization', description: 'Achieved 99 mobile Core Web Vitals score and lifted mobile conversion rates by 22%.' },
      { title: "Hunt's Custom Cargo | AI SEO, AEO & GEO Growth", description: 'Converted unindexed PDF engineering specs into crawlable schema-enhanced pages.' }
    ],
    articles: ['E-Commerce Faceted Navigation SEO: Fixing Crawl Bloat in 2026', 'WordPress Core Web Vitals: Speed & Conversion Optimization (2026)', 'Generative Engine Optimization (GEO): How to Get Cited in 2026'],
    faqs: [
      { question: 'What does a technical SEO service fix first?', answer: 'We start with crawlability, Google Search Console indexing errors, canonical tags, redirect chains, and XML sitemap hygiene.' },
      { question: 'How does technical SEO help e-commerce stores?', answer: 'It stops faceted filters from generating thousands of duplicate URLs and adds Product schema for rich search snippets.' },
      { question: 'Do you work on Shopify, WordPress, and Next.js?', answer: 'Yes. Technical SEO fixes are tailored to your exact CMS or custom framework.' },
      { question: 'Will technical SEO improve my Ahrefs Health Score?', answer: 'Yes. Resolving sitemap, canonical, schema, and redirect issues directly raises your site audit health score.' }
    ],
    primary: false,
    meaning: [
      {
        term: 'Technical SEO',
        definition: 'Eliminates crawl bloat, broken links, and indexing errors so search engines prioritize your revenue pages.'
      },
      {
        term: 'Technical AEO',
        definition: 'Uses clean semantic HTML, FAQPage schema, and fast mobile rendering for instant answer extraction.'
      },
      {
        term: 'Technical GEO',
        definition: 'Deploys Organization, Product, and Service JSON-LD plus llms.txt so AI crawlers trust your entity data.'
      }
    ],
    coreServices: [
      {
        num: '01',
        stage: 'Indexation',
        title: 'Crawl Budget & Canonical Governance',
        deliverables: [
          'Google Search Console indexing fixes and faceted filter canonicalization',
          'XML sitemap hygiene (canonical-only URLs) & robots.txt optimization',
          'Redirect chain cleanup and 404/broken link resolution'
        ]
      },
      {
        num: '02',
        stage: 'Structured Data',
        title: 'Entity Schema & AI Crawler Readiness',
        deliverables: [
          'Zero-error JSON-LD markup for Product, Service, LocalBusiness & FAQPage',
          'LLMs.txt setup (a technical file that helps AI tools read your site correctly)',
          'Hreflang configuration for multi-region and multilingual catalogs'
        ]
      },
      {
        num: '03',
        stage: 'Performance',
        title: 'Core Web Vitals & Mobile Speed',
        deliverables: [
          'LCP, INP, and CLS optimization across landing pages and product templates',
          'Image compression, script deferral & render-blocking CSS cleanup',
          'Mobile-friendliness and layout shift verification'
        ]
      }
    ]
  },
  {
    slug: 'seo-audit',
    name: 'SEO & AI Audit',
    eyebrow: 'Website Audit • Tracking • Roadmap',
    title: 'Comprehensive SEO & AI Visibility Audit',
    description:
      'Uncover hidden technical blockers, tracking gaps, keyword cannibalization, and AI search opportunities with an actionable 90-day growth roadmap.',
    cta: 'Book Your SEO Audit',
    metaTitle: 'SEO Audit & AI Visibility Analysis | Muyeed Sifat',
    metaDescription:
      'Get an actionable SEO audit covering crawl health, GA4/GSC tracking, cannibalization & AI Overviews. Request your free audit today!',
    packages: [
      {
        label: 'Entry Point',
        name: 'Website & AI Visibility Audit',
        description: 'Full technical, on-page, off-page, and AEO/GEO readiness audit with prioritized fixes.',
        features: [
          'Technical & GSC indexing diagnostics',
          'On-page, meta & internal link audit',
          'AEO / GEO & AI citation readiness check',
          'Prioritized 90-day action roadmap'
        ]
      },
      {
        label: 'Audit + Setup',
        name: 'Audit & Tracking Foundation',
        description: 'Pairs the full website audit with GA4, GSC, GTM, Bing, and Clarity tracking setup.',
        featured: true,
        features: [
          'Complete 4-pillar website SEO audit',
          'GA4, GSC, GTM & Clarity configuration',
          'Competitor gap & keyword research',
          'Live walkthrough & implementation Q&A'
        ]
      },
      {
        label: 'Executive',
        name: 'Multi-Channel Growth Audit',
        description: 'Combined SEO, AI visibility, Google Ads, and Meta Ads account audit for scaling brands.',
        features: [
          'Organic SEO + AEO/GEO deep dive',
          'Google Ads & Meta Ads waste audit',
          'Landing page conversion review',
          'Cross-channel budget & ROI plan'
        ]
      }
    ],
    audiences: ['Brands experiencing traffic drops', 'Teams launching a new website', 'Businesses before hiring a retainer', 'Agencies needing technical diagnostics', 'E-commerce & B2B founders', 'Sites invisible in AI Overviews'],
    reasons: [
      { title: 'All 4 audit pillars covered', description: 'Technical SEO, On-Page SEO, Off-Page authority, and AI Visibility (AEO/GEO) reviewed together.' },
      { title: 'Clean tracking from day one', description: 'GSC, GA4, GTM, Bing Webmaster Tools, and Microsoft Clarity verified so data is trustworthy.' },
      { title: 'Cannibalization detection', description: 'Identifies competing pages and low-volume keyword traps holding back your core money pages.' },
      { title: 'Competitor reverse-engineering', description: 'Shows exactly where competitors win rankings, backlinks, and AI Overview citations.' },
      { title: 'Impact-prioritized roadmap', description: 'Actions are ranked by revenue impact and implementation effort—not generic automated checklists.' },
      { title: 'Zero lock-in', description: 'Your team can implement the roadmap in-house or transition seamlessly into an ongoing sprint.' }
    ],
    projects: [
      { title: 'Lunarnco.com | Turnaround Organic Search Optimization', description: 'Diagnosed indexation and content gaps to drive +570% click growth and 5x impression lift.' },
      { title: "Hunt's Custom Cargo | AI SEO, AEO & GEO Growth", description: 'Audit uncovered unindexed PDF specs and zero AEO blocks, leading to 12.6K organic clicks.' },
      { title: 'Tennis Equipment Dominance | E-Commerce Scaling & Revenue', description: 'Audit exposed 45,000 duplicate filter URLs, unlocking 11x organic traffic growth.' }
    ],
    articles: ['AI Search Tracking: How to Measure Brand Visibility in LLMs (2026)', 'Answer Engine Optimization (AEO): The Complete 2026 Checklist', 'Zero-Click SEO Strategy: Turning AI Summaries Into Leads (2026)'],
    faqs: [
      { question: 'What is included in your SEO & AI visibility audit?', answer: 'It covers technical SEO, on-page optimization, off-page authority, GA4/GSC tracking, keyword cannibalization, and AEO/GEO readiness.' },
      { question: 'Is this an automated PDF export or a manual audit?', answer: 'It is a 100% manual specialist audit backed by Ahrefs, Search Console, and live SERP/AI inspection.' },
      { question: 'How long does it take to receive the audit?', answer: 'Most audits and video walkthroughs are delivered within 3 to 5 business days.' },
      { question: 'Can my own developer or writer implement the audit?', answer: 'Yes. Every recommendation is documented with clear instructions and exact URLs for your team.' }
    ],
    primary: false,
    meaning: [
      {
        term: 'SEO Diagnostics',
        definition: 'Pinpoints technical blockers, cannibalization, and crawl waste holding back your organic rankings.'
      },
      {
        term: 'AEO Readiness',
        definition: 'Evaluates how well your headings, tables, and FAQs win featured snippets and voice answers.'
      },
      {
        term: 'GEO Citation Audit',
        definition: 'Benchmarks your brand visibility and entity clarity inside Google AI Overviews, ChatGPT, and Perplexity.'
      }
    ],
    coreServices: [
      {
        num: '01',
        stage: '4-Pillar Audit',
        title: 'Full Website & AI Visibility Audit',
        deliverables: [
          'Technical SEO Audit (crawlability, canonicals, schema, Core Web Vitals)',
          'On-Page SEO Audit (meta tags, H1-H4 hierarchy, internal linking, cannibalization)',
          'Off-Page & AI Visibility Audit (authority gaps, entity mentions, AEO/GEO readiness)'
        ]
      },
      {
        num: '02',
        stage: 'Analytics',
        title: 'Tracking & Measurement Foundation',
        deliverables: [
          'Google Search Console, GA4, Google Tag Manager & Bing Webmaster Tools audit/setup',
          'Microsoft Clarity heatmaps & conversion event verification',
          'Competitor reverse-engineering & commercial keyword opportunity mapping'
        ]
      },
      {
        num: '03',
        stage: 'Action Plan',
        title: '90-Day Prioritized Growth Roadmap',
        deliverables: [
          'Exact URL-by-URL fix list ranked by traffic and revenue impact',
          'Loom video walkthrough explaining every priority for your team',
          'Seamless handoff or transition into monthly execution'
        ]
      }
    ]
  },
  {
    slug: 'website-seo',
    name: 'Website SEO',
    eyebrow: 'Tracking • Research • AI SEO',
    title: 'Website SEO: Tracking, Research, On-Page, Technical & Off-Page',
    description:
      'Complete website SEO uniting analytics tracking setup, deep competitor and keyword research, on-page and technical SEO, commercial and blog content writing, and off-page authority.',
    cta: 'Optimize My Website SEO',
    metaTitle: 'Website SEO Services | Tracking, Research & AI SEO | Muyeed',
    metaDescription: 'Scale organic rankings with Website SEO covering tracking setup, competitor research, on-page, technical & off-page SEO. Book an audit!',
    packages: [
      {
        label: 'Foundation',
        name: 'Tracking & SEO Research',
        description: 'Full analytics setup plus competitor keyword, commercial page, blog, and backlink analysis.',
        features: [
          'GSC, GA4, GTM, Bing Webmaster & Clarity setup',
          'Competitor keyword, commercial & blog gap audit',
          'Backlink profile & anchor text analysis',
          'Prioritized keyword & content roadmap'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Full Website AI SEO',
        description: 'End-to-end on-page, technical SEO, commercial & blog content writing, and off-page growth.',
        featured: true,
        features: [
          'On-page & technical SEO (speed, schema, crawl)',
          'Commercial page & informational blog writing',
          'Off-page SEO & authority link building',
          'Monthly GSC, GA4 & AI citation reporting'
        ]
      },
      {
        label: 'Flexible',
        name: 'Custom Website SEO',
        description: 'Tailored scope combining tracking, technical fixes, content sprints, or link acquisition.',
        features: [
          'Custom technical & content deliverables',
          'Platform support (WordPress, Shopify, Webflow)',
          'Dedicated weekly progress walkthroughs'
        ]
      }
    ],
    audiences: [
      'Businesses needing clean GSC, GA4, GTM, Bing Webmaster & Clarity tracking',
      'Brands outranked by competitors on commercial and blog keywords',
      'Sites needing unified on-page, technical, content, and off-page SEO'
    ],
    reasons: [
      {
        title: 'Clean Measurement First',
        description: 'Every campaign starts with verified Google Search Console, GA4, Tag Manager, Bing Webmaster, and Microsoft Clarity tracking.'
      },
      {
        title: 'Deep Competitor Intelligence',
        description: 'We reverse-engineer competitor keywords, commercial money pages, blog clusters, and backlink profiles before writing a single word.'
      },
      {
        title: 'Full-Stack AI SEO Execution',
        description: 'On-page optimization, technical SEO, commercial and informational content writing, and off-page authority work together under one roof.'
      }
    ],
    projects: [
      { title: "Hunt's Custom Cargo AI SEO & GEO", description: '1,200+ Top 10 rankings, 12.6K clicks, and Google AI Overview citations.' },
      { title: 'Tennis Equipment E-Commerce SEO', description: '$91.2K in tracked sales and 1,000%+ organic click growth.' }
    ],
    articles: ['generative-engine-optimization-guide-2026', 'aeo-vs-geo-vs-seo', 'ecommerce-faceted-navigation-seo-2026'],
    faqs: [
      {
        question: 'What is included in the Tracking Setup?',
        answer: 'Full configuration and verification of Google Search Console, Google Analytics 4 (GA4), Google Tag Manager, Bing Webmaster Tools, and Microsoft Clarity.'
      },
      {
        question: 'How does your SEO Research & Competitor Analysis work?',
        answer: 'I audit competitor keyword rankings, top commercial landing pages, informational blog clusters, and backlink profiles to uncover high-intent gaps.'
      },
      {
        question: 'Do you handle both Commercial Page and Blog Content Writing?',
        answer: 'Yes. I write conversion-focused copy for commercial service/product pages as well as 1,000+ word informational blog posts built for SEO, AEO, and GEO.'
      },
      {
        question: 'Does Website SEO include On-Page, Technical, and Off-Page SEO?',
        answer: 'Yes. Technical crawlability, Core Web Vitals, schema markup, internal linking, and off-page authority building are all integrated.'
      }
    ],
    primary: false,
    coreServices: [
      {
        num: '01',
        stage: 'Measurement',
        title: 'SEO Tracking',
        deliverables: [
          'Google Search Console setup & sitemap verification',
          'Bing Webmaster Tools indexing & crawl monitoring',
          'Google Analytics 4 (GA4) conversion & funnel tracking',
          'Google Tag Manager (GTM) custom event triggers',
          'Microsoft Clarity heatmaps & session recordings'
        ]
      },
      {
        num: '02',
        stage: 'Intelligence',
        title: 'Competitor Analysis & Research',
        deliverables: [
          'Competitor keyword gap & ranking opportunity research',
          'Competitor commercial page structure & offer analysis',
          'Competitor blog post & topical cluster breakdown',
          'High-intent commercial & informational keyword research',
          'Backlink profile, anchor text & authority gap audit'
        ]
      },
      {
        num: '03',
        stage: 'Optimization',
        title: 'On-Page SEO',
        deliverables: [
          'Search-intent H1, H2 & H3 heading hierarchy',
          'Meta title (50-58 chars) & CTA meta description (130-135 chars)',
          'Contextual internal linking & keyword-focused anchors',
          'Image alt text optimization (<=120 chars) & table formatting',
          'Above-the-fold conversion & UX alignment'
        ]
      },
      {
        num: '04',
        stage: 'Architecture',
        title: 'Technical SEO',
        deliverables: [
          'Google Search Console Indexing Fix & crawl error cleanup',
          'SEMrush & Screaming Frog Issue Fix (broken links, redirects, duplicates)',
          'Canonical tags, schema markup implementation & faceted crawl control',
          'Core Web Vitals (LCP, INP, CLS) & mobile speed optimization',
          'Dynamic XML & HTML sitemaps plus robots.txt governance'
        ]
      },
      {
        num: '05',
        stage: 'Authority',
        title: 'Off-Page SEO',
        deliverables: [
          'High-authority editorial backlink acquisition',
          'Digital PR & industry publication placements',
          'Brand entity mentions across trusted directories',
          'Natural anchor text velocity & profile balance',
          'Toxic backlink audit & disavow cleanup'
        ]
      },
      {
        num: '06',
        stage: 'AI Visibility',
        title: 'Advance AEO & GEO',
        deliverables: [
          'Commercial page copywriting built for buyer conversion',
          '1,000+ word informational blog content writing for SEO & GEO',
          '45-word answer-first blocks & FAQs for voice & snippets',
          'Organization, Person, Service & FAQPage JSON-LD schema',
          'Google AI Overviews, ChatGPT & Perplexity citation optimization'
        ]
      }
    ]
  },
  {
    slug: 'ppc-marketing',
    name: 'PPC Marketing',
    eyebrow: 'Google Ads • Meta Ads • TikTok Ads',
    title: 'PPC Marketing Across Google, Meta & TikTok Ads',
    description:
      'Capture high-intent search demand and scale paid social acquisition across Google Ads, Meta Ads, and TikTok Ads with clean conversion tracking and creative testing.',
    cta: 'Scale Paid Acquisition',
    metaTitle: 'PPC Marketing Services | Google, Meta & TikTok Ads | Muyeed',
    metaDescription: 'Scale profitable pipeline with PPC Marketing across Google Ads, Meta Ads & TikTok Ads built on clean tracking. Book a free PPC audit!',
    packages: [
      {
        label: 'One-Time',
        name: 'PPC Account & Funnel Audit',
        description: 'Deep audit of wasted ad spend, tracking accuracy, bidding, and landing page conversion leaks.',
        features: [
          'Search term & placement waste analysis',
          'GTM, GA4, Meta CAPI & TikTok Pixel check',
          'Creative & landing page conversion review'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Multi-Channel PPC Growth',
        description: 'Full-funnel management across Google Search, Meta Ads, and TikTok Ads.',
        featured: true,
        features: [
          'Weekly bid, negative keyword & budget tuning',
          'Structured creative & hook testing sprints',
          'Value-based bidding & CRM revenue attribution'
        ]
      },
      {
        label: 'Flexible',
        name: 'Custom Paid Media',
        description: 'Launch or scale a single ad channel alongside landing page optimization.',
        features: [
          'Channel-specific campaign architecture',
          'Custom landing page speed & copy alignment',
          'Transparent weekly ROAS & CPA reporting'
        ]
      }
    ],
    audiences: [
      'Businesses tired of paying for low-intent clicks and junk leads',
      'E-commerce brands scaling across Google Shopping, Meta, and TikTok',
      'Service companies needing immediate inbound calls and qualified pipeline'
    ],
    reasons: [
      {
        title: 'Intent Meets Creative',
        description: 'Google Ads captures active buyers while Meta Ads and TikTok Ads generate scalable demand with disciplined creative testing.'
      },
      {
        title: 'Clean Tracking & Attribution',
        description: 'Every dollar is tied to real CRM leads, phone calls, and checkout revenue rather than vanity clicks.'
      },
      {
        title: 'Landing Page Alignment',
        description: 'Fast, message-matched landing pages ensure paid clicks convert into booked calls and orders.'
      }
    ],
    projects: [
      { title: 'Google Ads Search Restructure', description: '38% lower cost per acquisition with tighter intent and negative keywords.' },
      { title: 'Meta Ads Creative Testing Funnel', description: '3.4x ROAS achieved through modular hook testing and retargeting.' }
    ],
    articles: ['google-ads-value-based-bidding-2026', 'pmax-vs-search-campaigns-google-ads-2026', 'meta-ads-creative-testing-framework-2026'],
    faqs: [
      {
        question: 'Which PPC channels do you manage?',
        answer: 'I manage Google Ads (Search, Shopping, Performance Max), Meta Ads (Facebook & Instagram), and TikTok Ads.'
      },
      {
        question: 'Should I start with Google Ads, Meta Ads, or TikTok Ads?',
        answer: 'If buyers already search for your service, start with Google Ads. If you have a visual product or offer that benefits from discovery, pair Meta Ads and TikTok Ads.'
      },
      {
        question: 'Do you set up conversion tracking before launching?',
        answer: 'Yes. Enhanced Conversions, GA4, Meta Pixel/CAPI, and TikTok Events API are verified before scaling spend.'
      }
    ],
    primary: true,
    coreServices: [
      { num: '01', stage: 'Search Intent', title: 'Google Ads Management', deliverables: ['Exact & Phrase high-intent Search', 'Negative keyword sculpting & Value Bidding', 'Search vs. Performance Max governance'], href: '/services/google-ads', ctaLabel: 'Explore Google Ads' },
      { num: '02', stage: 'Paid Social', title: 'Meta Ads Management', deliverables: ['Creative hook & format testing sprints', 'Advantage+ & broad scaling', 'Warm retargeting & CAPI tracking'], href: '/services/meta-ads', ctaLabel: 'Explore Meta Ads' },
      { num: '03', stage: 'Short-Form Video', title: 'TikTok Ads Management', deliverables: ['Spark Ads & native UGC creative testing', 'TikTok Pixel & Events API setup', 'High-velocity hook iteration for lower CPA'], href: '/services/tiktok-ads', ctaLabel: 'Explore TikTok Ads' }
    ]
  },
  {
    slug: 'tiktok-ads',
    name: 'TikTok Ads',
    eyebrow: 'Short-Form Paid Social',
    title: 'TikTok Ads Management & Creative Testing',
    description:
      'Turn short-form video attention into measurable conversions with TikTok Ads, Spark Ads, native UGC hooks, and clean TikTok Pixel / Events API tracking.',
    cta: 'Launch TikTok Ads',
    metaTitle: 'TikTok Ads Management & Creative Testing | Muyeed Sifat',
    metaDescription: 'Scale e-commerce and lead gen with TikTok Ads creative testing, Spark Ads & Events API tracking for lower CPA. Book your free ad audit!',
    packages: [
      {
        label: 'Setup',
        name: 'TikTok Ads Launch Sprint',
        description: 'Account structure, Pixel/Events API tracking, and initial 3-second hook testing matrix.',
        features: [
          'TikTok Pixel & Events API verification',
          'Initial Spark Ads & In-Feed campaign setup',
          'Creative brief for 4 modular UGC hooks'
        ]
      },
      {
        label: 'Ongoing',
        name: 'Monthly TikTok Scaling',
        description: 'Continuous creative rotation, audience expansion, and CPA/ROAS optimization.',
        featured: true,
        features: [
          'Bi-weekly hook & creative fatigue refreshes',
          'Broad & lookalike scaling governance',
          'Cross-channel retargeting alignment'
        ]
      },
      {
        label: 'Flexible',
        name: 'TikTok + Meta Bundle',
        description: 'Repurpose winning short-form video creatives across both TikTok and Instagram Reels.',
        features: [
          'Unified short-form creative testing',
          'Side-by-side ROAS & CPA reporting',
          'Landing page mobile speed optimization'
        ]
      }
    ],
    audiences: [
      'DTC e-commerce brands with visual, demonstrable products',
      'Consumer apps and local brands targeting younger mobile buyers',
      'Advertisers looking to diversify beyond rising Meta Ads CPMs'
    ],
    reasons: [
      {
        title: 'Hook-First Creative Discipline',
        description: 'TikTok rewards native storytelling and strong first-2-second visual hooks rather than polished studio commercials.'
      },
      {
        title: 'Fast Fatigue Prevention',
        description: 'Modular video editing lets you swap opening hooks without reshooting entire videos every two weeks.'
      },
      {
        title: 'Accurate Conversion Signals',
        description: 'Clean TikTok Pixel and server-side Events API tracking feed the algorithm real purchase and lead events.'
      }
    ],
    projects: [
      { title: 'Meta & Short-Form Creative Funnel', description: '3.4x ROAS driven by structured short-form hook testing and retargeting.' }
    ],
    articles: ['meta-ads-creative-testing-framework-2026', 'meta-ads-audience-testing-framework'],
    faqs: [
      {
        question: 'What kind of creative works best on TikTok Ads?',
        answer: 'Native, fast-paced UGC videos, founder explainers, before/after demos, and Spark Ads that feel organic to the For You feed.'
      },
      { question: 'Do you manage TikTok Spark Codes and creator whitelisting?', answer: 'Yes. I handle Spark Code authorization and native UGC whitelisting so ads retain organic social proof and earn lower CPMs.' },
      {
        question: 'Can we reuse TikTok creatives on Instagram Reels?',
        answer: 'Yes. Testing short-form hooks on TikTok and deploying winners to Meta Reels maximizes return on every video shoot.'
      },
      {
        question: 'What budget is needed to test TikTok Ads?',
        answer: 'Most brands see clear creative learning signals starting at $1,000 to $2,500 per month in ad spend.'
      }
    ],
    primary: false
  },
  {
    slug: 'social-media-management',
    name: 'Social Media Management',
    eyebrow: 'Organic Social • Multi-Platform',
    title: 'Organic Social Media Management Across 6 Platforms',
    description:
      'Build consistent brand authority and organic community demand with strategic posting across Meta (Facebook & Instagram), LinkedIn, TikTok, YouTube, Reddit, and Quora.',
    cta: 'Grow Organic Social',
    metaTitle: 'Social Media Management | Meta, LinkedIn, Reddit & More | Muyeed',
    metaDescription: 'Build brand trust with organic Social Media Management across Meta, LinkedIn, TikTok, YouTube, Reddit & Quora. Book your strategy call!',
    packages: [
      {
        label: 'Starter',
        name: 'Core Authority Presence',
        description: 'Consistent weekly publishing across your top 2 to 3 highest-ROI platforms.',
        features: [
          'Content calendar & brand voice alignment',
          'LinkedIn & Meta (Facebook/Instagram) posting',
          'Monthly reach & engagement reporting'
        ]
      },
      {
        label: 'Full-Stack',
        name: '6-Platform Organic Growth',
        description: 'Full organic coverage across Meta, LinkedIn, TikTok, YouTube, Reddit, and Quora.',
        featured: true,
        features: [
          'Meta, LinkedIn, TikTok & YouTube Shorts/Video',
          'Authentic Reddit & Quora community answers',
          'Cross-web brand signals supporting AI SEO'
        ]
      },
      {
        label: 'Flexible',
        name: 'Custom Social & Community',
        description: 'Tailored posting cadence focused on B2B LinkedIn, Reddit/Quora, or short-form video.',
        features: [
          'Platform-native formatting & copywriting',
          'Repurposing blog & case study insights',
          'Profile & bio conversion optimization'
        ]
      }
    ],
    audiences: [
      'Founders and B2B brands building authority on LinkedIn and YouTube',
      'Brands wanting authentic, non-spammy visibility on Reddit and Quora',
      'Companies strengthening off-site brand mentions for AI Overviews & GEO'
    ],
    reasons: [
      {
        title: 'Platform-Native Storytelling',
        description: 'Each platform gets tailored formatting—insightful carousels on LinkedIn, short clips on TikTok/YouTube, and helpful answers on Reddit/Quora.'
      },
      {
        title: 'Fuels AI SEO & GEO Citations',
        description: 'Active brand presence on Reddit, Quora, YouTube, and LinkedIn reinforces the exact off-site consensus signals AI engines look for.'
      },
      {
        title: 'Consistent Without Generic Fluff',
        description: 'Posts are built from your real case studies, client questions, and industry updates rather than empty motivational quotes.'
      }
    ],
    projects: [
      { title: "Hunt's Custom Cargo Authority Growth", description: 'Cross-web brand signals supporting 1,200+ Top 10 rankings and AI Overviews.' }
    ],
    articles: ['generative-engine-optimization-guide-2026', 'zero-click-seo-strategy-2026'],
    faqs: [
      {
        question: 'Which platforms are included in Social Media Management?',
        answer: 'Organic posting and community engagement across Meta (Facebook & Instagram), LinkedIn, TikTok, YouTube, Reddit, and Quora.'
      },
      {
        question: 'How do you handle Reddit and Quora without getting flagged as spam?',
        answer: 'By contributing genuinely helpful, experience-backed answers to real user questions in relevant communities rather than dropping promotional links.'
      },
      {
        question: 'Does organic social media help with SEO and AI search?',
        answer: 'Yes. Consistent brand mentions and discussions across Reddit, Quora, YouTube, and LinkedIn strengthen entity trust in Google AI Overviews and ChatGPT.'
      }
    ],
    primary: true
  }
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
