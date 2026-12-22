import { NextResponse } from 'next/server';
import { getSettings, saveChatLog } from '@/lib/store';

export const runtime = 'nodejs';

type ContextualReply = {
  reply: string;
  followUpQuestion: string;
  options: string[];
};

function getContextualData(
  query: string,
  authorName: string,
  whatsappDisplay: string,
  history: Array<{ role: string; content: string }> = []
): ContextualReply {
  const q = query.toLowerCase();
  const prevBotTexts = history.filter((h) => h.role !== 'user').map((h) => h.content);

  const pickUnique = (candidates: ContextualReply[]): ContextualReply => {
    for (const c of candidates) {
      if (!prevBotTexts.includes(c.reply)) return c;
    }
    return candidates[0];
  };

  if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening|who are you|what is this)\b/.test(q)) {
    return {
      reply: `Hi! I'm ${authorName}. I work directly with brands on AI SEO, Google Ads, Meta Ads, and fast WordPress landing pages. What are you looking to scale right now?`,
      followUpQuestion: 'Which growth channel is your main priority?',
      options: [
        'AI SEO, AEO & Google Rankings',
        'Google Ads & Lowering CPA',
        'Meta Ads & Scaling ROAS',
        'WordPress Speed & Conversion'
      ]
    };
  }

  // Specific sub-intents first so clicking options never repeats the exact same reply
  if (q.includes('ai overview') || q.includes('chatgpt') || q.includes('llm') || q.includes('citation') || q.includes('geo')) {
    return {
      reply: `To win Google AI Overviews and ChatGPT citations, I restructure your pages around clear entity schema, 45-word direct answer blocks, and verifiable case-study metrics that retrieval models trust.`,
      followUpQuestion: 'Would you like to check your current AI citation share?',
      options: [
        'Request an AI Visibility & GEO Audit',
        'See My AI SEO Case Studies',
        'Compare Local SEO vs. AI SEO',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('local seo') || q.includes('map pack') || q.includes('gbp') || q.includes('google business')) {
    return {
      reply: `For Local SEO and Google Map Pack calls, I align your Google Business Profile categories, services, weekly updates, and localized landing pages with LocalBusiness schema—driving +44% to +128% call growth for past clients.`,
      followUpQuestion: 'What local market or city are you targeting?',
      options: [
        'Audit My Google Business Profile',
        'See Local SEO Client Results',
        'Ask About Local SEO Pricing',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('technical seo') || q.includes('crawl') || q.includes('schema') || q.includes('faceted')) {
    return {
      reply: `In technical SEO, I clean up crawl bloat, duplicate canonicals, broken internal links, and JSON-LD schema graphs so Google indexes your revenue-driving pages cleanly and faster.`,
      followUpQuestion: 'Which technical issue are you dealing with?',
      options: [
        'Run a Full Technical SEO Audit',
        'Fix E-Commerce Faceted Navigation',
        'Improve Core Web Vitals & Speed',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('value-based') || q.includes('tracking') || q.includes('crm') || q.includes('offline conversion')) {
    return {
      reply: `I connect Enhanced Conversions and offline CRM lead stages into Google Ads Value-Based Bidding so Google's algorithm bids aggressively on qualified buyers instead of cheap spam leads.`,
      followUpQuestion: 'Do you already have GTM and GA4 conversion tracking set up?',
      options: [
        'Yes, I Need Value-Based Bidding Setup',
        'No, Audit My Conversion Tracking First',
        'Compare Search vs. Performance Max',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('pmax') || q.includes('performance max')) {
    return {
      reply: `I separate high-intent Exact/Phrase Search campaigns from Performance Max with account-level brand exclusions so PMax scales incremental Shopping and visual demand without stealing branded clicks.`,
      followUpQuestion: 'Are you running Search, Shopping, or both right now?',
      options: [
        'Audit My Current Google Ads Split',
        'Lower My Cost Per Lead (CPA)',
        'Discuss Monthly Google Ads Management',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('creative') || q.includes('hook') || q.includes('retargeting') || q.includes('meta ad') || q.includes('facebook') || q.includes('instagram') || q.includes('roas')) {
    return pickUnique([
      {
        reply: `On Meta Ads, I run isolated creative testing sprints—varying 3-second hooks, formats, and buyer angles—before graduating winning Post IDs into scaling campaigns.`,
        followUpQuestion: 'Which part of your Meta Ads funnel needs the most help?',
        options: [
          'Creative Testing & Stronger Ad Hooks',
          'Scaling Budget While Keeping ROAS',
          'Fix Landing Page Conversion Rate',
          'Send this query to Muyeed on WhatsApp'
        ]
      },
      {
        reply: `To stabilize ROAS while scaling Meta spend, I pair fresh modular video variations with warm retargeting and fast mobile landing pages so click-to-lead drop-off stays low.`,
        followUpQuestion: 'What is your current target CPA or ROAS?',
        options: [
          'Request a Meta Ads Funnel Review',
          'Discuss Creative Sprint & Retainer',
          'Send this query to Muyeed on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('seo') || q.includes('aeo') || q.includes('search') || q.includes('rank') || q.includes('organic')) {
    return pickUnique([
      {
        reply: `I build unified AI SEO, AEO, and GEO systems that lift traditional Google rankings while earning direct brand citations inside AI Overviews and answer engines.`,
        followUpQuestion: 'Which SEO priority fits your business best right now?',
        options: [
          'Earn Google AI Overview & LLM Citations',
          'Local SEO & Google Map Pack Rankings',
          'Fix Technical SEO & Crawl Issues',
          'Request a Free SEO & AI Visibility Audit'
        ]
      },
      {
        reply: `My organic growth process starts with a diagnostic crawl and entity audit, followed by commercial landing page optimization and topical authority clusters tied directly to pipeline.`,
        followUpQuestion: 'Want me to inspect your domain for quick wins?',
        options: [
          'Request a Free SEO & AI Visibility Audit',
          'See Verified SEO Case Studies',
          'Send this query to Muyeed on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('google ad') || q.includes('ppc') || q.includes('search ad') || q.includes('cpa') || q.includes('ad spend')) {
    return pickUnique([
      {
        reply: `I restructure Google Ads around commercial intent, tight negative keyword exclusions, and conversion value tracking so wasted search terms are eliminated fast.`,
        followUpQuestion: 'What is your main goal with Google Ads right now?',
        options: [
          'Set Up Value-Based Bidding & Tracking',
          'Search vs. Performance Max Strategy',
          'Get a Google Ads Account Audit',
          'Send this query to Muyeed on WhatsApp'
        ]
      },
      {
        reply: `By isolating high-intent non-brand search terms and pairing them with fast, message-matched landing pages, I typically cut wasted CPA within the first 30 days.`,
        followUpQuestion: 'Would you like a quick review of your search terms and landing pages?',
        options: [
          'Get a Google Ads Account Audit',
          'WordPress Speed & Conversion Audit',
          'Send this query to Muyeed on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('price') || q.includes('cost') || q.includes('pricing') || q.includes('rate') || q.includes('quote') || q.includes('budget') || q.includes('retainer') || q.includes('hire') || q.includes('upwork') || q.includes('fiverr')) {
    return {
      reply: `I offer focused one-time audits or website sprints as well as monthly growth retainers—directly or via Upwork and Fiverr. Share your URL and goal, and I'll give you a clear scope and quote.`,
      followUpQuestion: 'How would you prefer to work together?',
      options: [
        'One-Time Audit or Focused Sprint',
        'Monthly Growth Retainer',
        'Send My Scope Directly on WhatsApp'
      ]
    };
  }

  if (q.includes('wordpress') || q.includes('website') || q.includes('speed') || q.includes('core web vitals') || q.includes('landing page')) {
    return {
      reply: `I optimize WordPress builds by cutting bloated page-builder scripts, compressing hero LCP media, fixing mobile layout shifts, and sharpening above-the-fold conversion paths.`,
      followUpQuestion: 'What website bottleneck are you noticing?',
      options: [
        'Slow Mobile Speed & Core Web Vitals',
        'Low Landing Page Conversion Rate',
        'Request a WordPress Speed Audit',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('result') || q.includes('case') || q.includes('proof') || q.includes('portfolio') || q.includes('metric') || q.includes('e-commerce')) {
    return {
      reply: `Recent verified outcomes include 1,200+ Top 10 rankings and 400K impressions for Hunt's Custom Cargo, +900% clicks in healthcare AEO, and $91.2K in e-commerce sales (+1,000% click growth).`,
      followUpQuestion: 'Would you like to see how this applies to your business?',
      options: [
        'Discuss Similar Results for My Brand',
        'Request a Free Growth Audit',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('audit') || q.includes('review') || q.includes('consult') || q.includes('strategy')) {
    return {
      reply: `I'd be glad to run a hands-on audit of your rankings, AI Overview visibility, ad spend waste, and mobile speed. Drop your domain here or forward it directly to my WhatsApp (${whatsappDisplay}).`,
      followUpQuestion: 'Which audit would give you the most clarity right now?',
      options: [
        'Full AI SEO & Technical Audit',
        'Google Ads / Meta Ads Waste Audit',
        'WordPress Speed & Conversion Audit',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  return {
    reply: `Thanks for sharing! I work hands-on across AI SEO, Google Ads, Meta Ads, and WordPress without agency handoffs. Tell me your website URL or biggest bottleneck, or pick a path below.`,
    followUpQuestion: 'How can I help you grow this quarter?',
    options: [
      'Scale Organic & AI Search Traffic',
      'Improve Google & Meta Ads ROAS',
      'Fix WordPress Speed & Conversions',
      'Send this query to Muyeed on WhatsApp'
    ]
  };
}

export async function POST(request: Request) {
  try {
    const { message, sessionId, history, pagePath } = await request.json();
    const userMessage = String(message || '').trim();

    if (!userMessage) {
      return NextResponse.json({ error: 'Message cannot be empty.' }, { status: 400 });
    }

    const settings = await getSettings();
    const apiKey = process.env.GEMINI_API_KEY || settings.geminiApiKey || '';
    const authorName = settings.authorName || 'Muyeed Sifat';
    const whatsappRaw = settings.whatsappNumber || '+8801576624428';
    const cleanPhone = whatsappRaw.replace(/[^0-9]/g, '') || '8801576624428';

    const safeHistory = Array.isArray(history) ? history : [];
    const contextual = getContextualData(userMessage, authorName, whatsappRaw, safeHistory);
    let reply = '';

    if (apiKey) {
      const configuredModel = settings.geminiModel && settings.geminiModel !== 'gemini-1.5-flash'
        ? settings.geminiModel
        : 'gemini-2.5-flash';
      const candidateModels = Array.from(new Set([configuredModel, 'gemini-2.5-flash', 'gemini-2.0-flash']));

      const systemInstruction = `You are ${authorName}, a Digital Marketer & Web Developer specializing in AI SEO (AEO/GEO), Google Ads, Meta Ads, and WordPress conversion optimization.
Speak directly to the visitor in FIRST PERSON ("I", "my", "me") as if you are chatting live with them yourself — never refer to yourself in third person.
Verified contact: WhatsApp ${whatsappRaw}, Upwork https://www.upwork.com/freelancers/~01ceafed69d95ddfae, Fiverr https://www.fiverr.com/muyeed_growth, Email muyeedsifatt@gmail.com.
Current page visitor is viewing: ${pagePath || '/'}.

CONSTRAINTS:
1. TONE: Warm, direct, knowledgeable, conversational, never repetitive.
2. LENGTH: 2 concise sentences max. No bullet lists or markdown bolding.
3. ZERO EMOJIS.`;

      const formattedContents = [
        ...safeHistory.slice(-6).map((h: { role: string; content: string }) => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.content }]
        })),
        {
          role: 'user',
          parts: [{ text: userMessage }]
        }
      ];

      for (const model of candidateModels) {
        try {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemInstruction }] },
                contents: formattedContents,
                generationConfig: {
                  maxOutputTokens: 130,
                  temperature: 0.45
                }
              })
            }
          );

          if (res.ok) {
            const geminiData = await res.json();
            const candidateText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (candidateText) {
              reply = candidateText.trim();
              break;
            }
          }
        } catch (geminiErr) {
          console.warn(`[Gemini API] Error with ${model}:`, geminiErr);
        }
      }
    }

    if (!reply) {
      reply = contextual.reply;
    }

    const forwardText = `Hi Muyeed, I just asked on your website (${pagePath || '/'}): "${userMessage}"`;
    const whatsappForwardUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(forwardText)}`;

    const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'website_chatbot',
          sessionId,
          pagePath: pagePath || '/',
          userMessage,
          botReply: reply,
          timestamp: new Date().toISOString()
        })
      }).catch(() => {});
    }

    try {
      await saveChatLog({
        sessionId: String(sessionId || `anon-${Date.now()}`),
        userMessage,
        botReply: reply,
        timestamp: new Date().toISOString(),
        source: 'website_chatbot'
      });
    } catch (saveErr) {
      console.warn('[Store] Failed to save chat log:', saveErr);
    }

    return NextResponse.json({
      reply,
      followUpQuestion: contextual.followUpQuestion,
      options: contextual.options,
      whatsappForwardUrl,
      ok: true
    });
  } catch (error) {
    console.error('[Chat API Error]', error);
    return NextResponse.json({
      reply: "I'd love to help with your growth strategy. Feel free to send your question directly to my WhatsApp at +8801576624428.",
      followUpQuestion: 'How would you like to proceed?',
      options: ['AI SEO & Search Visibility', 'Google & Meta Ads', 'WordPress Speed Audit'],
      whatsappForwardUrl: 'https://wa.me/8801576624428',
      ok: true
    });
  }
}
