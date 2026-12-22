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
      reply: `Hey! I'm ${authorName}. I help brands scale with AI SEO, Google Ads, Meta Ads, and WordPress/Shopify/Webflow. What are you hoping to grow first?`,
      followUpQuestion: 'Pick a focus area or connect below:',
      options: [
        'AI SEO, AEO & Google Rankings',
        'Google Ads & Lowering CPA',
        'Meta Ads & Scaling ROAS',
        'WordPress, Shopify & Site Speed'
      ]
    };
  }

  if (q.includes('ai overview') || q.includes('chatgpt') || q.includes('llm') || q.includes('citation') || q.includes('geo')) {
    return {
      reply: `I've helped brands like Hunt's Custom Cargo (1,200+ Top 10 rankings) and Black Magic Tan (+469% clicks) win Google AI Overviews. Are you trying to get cited for commercial keywords?`,
      followUpQuestion: 'Want to check your AI visibility?',
      options: [
        'Request an AI Visibility Audit',
        'Local SEO & Map Pack Calls',
        'Forward This Query on WhatsApp'
      ]
    };
  }

  if (q.includes('local seo') || q.includes('map pack') || q.includes('gbp') || q.includes('google business')) {
    return {
      reply: `My Local SEO and Google Business Profile work lifted phone calls by +128% for County Asphalt and +44% for US Mobile Lab. Which city or service area are you targeting?`,
      followUpQuestion: 'What would help most right now?',
      options: [
        'Audit My Google Business Profile',
        'Technical SEO & Local Schema',
        'Forward This Query on WhatsApp'
      ]
    };
  }

  if (q.includes('technical seo') || q.includes('crawl') || q.includes('schema') || q.includes('faceted')) {
    return {
      reply: `I fix crawl bloat, Shopify/WooCommerce faceted navigation, and entity schema so Google indexes your money pages cleanly. Want me to take a quick look at your site?`,
      followUpQuestion: 'Where should we start?',
      options: [
        'Full Technical SEO Audit',
        'WordPress & Core Web Vitals Speed',
        'Forward This Query on WhatsApp'
      ]
    };
  }

  if (q.includes('value-based') || q.includes('tracking') || q.includes('crm') || q.includes('offline conversion') || q.includes('pmax') || q.includes('performance max') || q.includes('google ad') || q.includes('ppc') || q.includes('cpa')) {
    return pickUnique([
      {
        reply: `I structure Google Ads with strict negative keywords, Value-Based Bidding, and CRM offline tracking so your budget stops going to wasted clicks. What's your current monthly ad spend?`,
        followUpQuestion: 'What is your main Google Ads goal?',
        options: [
          'Lower Cost Per Lead (CPA)',
          'Search vs. Performance Max Split',
          'Forward This Query on WhatsApp'
        ]
      },
      {
        reply: `I can audit your search terms and Search vs. PMax split to spot wasted spend right away. Would you like me to review your account?`,
        followUpQuestion: 'Ready for a quick account check?',
        options: [
          'Get a Google Ads Audit',
          'Forward This Query on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('creative') || q.includes('hook') || q.includes('retargeting') || q.includes('meta ad') || q.includes('facebook') || q.includes('instagram') || q.includes('roas')) {
    return pickUnique([
      {
        reply: `On Meta Ads, I run structured creative testing sprints to scale ROAS across Facebook and Instagram. Are you focused on e-commerce sales or lead generation?`,
        followUpQuestion: 'Which part of your funnel needs a lift?',
        options: [
          'Creative Testing & Ad Hooks',
          'Scaling Budget Profitably',
          'Forward This Query on WhatsApp'
        ]
      },
      {
        reply: `Pairing fresh video hooks with fast landing pages usually drops CPA quickly. What product or offer are you running right now?`,
        followUpQuestion: 'Want me to review your Meta funnel?',
        options: [
          'Review My Meta Ad Account',
          'Forward This Query on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('seo') || q.includes('aeo') || q.includes('search') || q.includes('rank') || q.includes('organic')) {
    return pickUnique([
      {
        reply: `I blend classic SEO, AEO, and GEO, like the +900% click lift we drove in healthcare, so you rank on Google and AI search. Are you launching a new site or scaling an existing one?`,
        followUpQuestion: 'Which SEO priority fits best?',
        options: [
          'Google AI Overviews & Citations',
          'Local SEO & Map Pack Calls',
          'Forward This Query on WhatsApp'
        ]
      },
      {
        reply: `I handle technical audits, entity schema, and content clusters hands-on without agency handoffs. Want me to look at your domain?`,
        followUpQuestion: 'How should we start?',
        options: [
          'Request a Free SEO Audit',
          'Forward This Query on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('price') || q.includes('cost') || q.includes('pricing') || q.includes('rate') || q.includes('quote') || q.includes('budget') || q.includes('retainer') || q.includes('hire') || q.includes('upwork') || q.includes('fiverr')) {
    return {
      reply: `I offer one-time audits, website sprints, and monthly growth retainers directly or via Upwork and Fiverr. Which channel or project scope do you need pricing for?`,
      followUpQuestion: 'Pick an option or message me directly:',
      options: [
        'One-Time Audit or Sprint',
        'Monthly Growth Retainer',
        'Forward This Query on WhatsApp'
      ]
    };
  }

  if (q.includes('wordpress') || q.includes('shopify') || q.includes('wix') || q.includes('webflow') || q.includes('website') || q.includes('speed') || q.includes('core web vitals') || q.includes('landing page')) {
    return {
      reply: `I build and speed-optimize WordPress, Shopify, Wix, and Webflow sites so Core Web Vitals stay green and paid clicks convert. Which platform is your site built on?`,
      followUpQuestion: 'What needs fixing on your site?',
      options: [
        'Core Web Vitals & Mobile Speed',
        'Landing Page Conversion Rate',
        'Forward This Query on WhatsApp'
      ]
    };
  }

  return {
    reply: `I handle AI SEO, Local SEO, Google Ads, Meta Ads, and Web Development personally for e-commerce, healthcare, home services, and B2B brands. What's your main goal this quarter?`,
    followUpQuestion: 'Pick a topic or reach out directly:',
    options: [
      'AI SEO & Search Traffic',
      'Google & Meta Ads ROAS',
      'WordPress, Shopify & Audits',
      'Forward This Query on WhatsApp'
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
    const contextual = getContextualData(userMessage, authorName, safeHistory);
    let reply = '';

    if (apiKey) {
      const configuredModel = settings.geminiModel && settings.geminiModel !== 'gemini-1.5-flash'
        ? settings.geminiModel
        : 'gemini-2.5-flash';
      const candidateModels = Array.from(new Set([configuredModel, 'gemini-2.5-flash', 'gemini-2.0-flash']));

      const systemInstruction = `You are ${authorName}, a Digital Marketer & Web Developer.
Your services: AI SEO (AEO & GEO), Local SEO & Google Business Profile, Technical SEO, SEO Audits, Google Ads (Search, Value-Based Bidding, PMax), Meta Ads (Creative Testing, Retargeting), and Web Development (WordPress, Shopify, Wix, Webflow, Core Web Vitals).
Verified client wins: Hunt's Custom Cargo (1,200+ Top 10 rankings, 400K impressions), Global Tennis Equipment ($91.2K sales, +1,000% clicks), Mental Health Counseling (+900% clicks), County Asphalt (+128% calls), CA Garage Doors (+2,700% chats), US Mobile Lab (+44% calls), Black Magic Tan (+469% clicks, AI Overviews), Vision Rent a Car Mykonos (878 traveler interactions).
Current page visitor is viewing: ${pagePath || '/'}.

CONSTRAINTS:
1. Speak in FIRST PERSON ("I", "my") like a friendly, real human.
2. Keep replies VERY SHORT (1 to 2 short sentences, under 30 words) and end with a natural follow-up question where it fits.
3. NEVER write out raw email addresses, phone numbers, or LinkedIn URLs in the text. Clickable WhatsApp, LinkedIn, and Email icons appear right below your message.
4. NEVER use em-dashes (—) or en-dashes (–). Zero emojis, zero bullet lists.`;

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
                  maxOutputTokens: 85,
                  temperature: 0.5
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

    reply = reply.replace(/—/g, ', ').replace(/–/g, '-');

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
      reply: "What growth channel are you focusing on right now? Feel free to message me directly using the icons below.",
      followUpQuestion: 'Or pick a topic:',
      options: ['AI SEO & Search Visibility', 'Google & Meta Ads', 'Forward This Query on WhatsApp'],
      whatsappForwardUrl: 'https://wa.me/8801576624428',
      ok: true
    });
  }
}
