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
      reply: `Hey! I'm ${authorName}. Drop me a quick message on WhatsApp, LinkedIn, or email (muyeedsifatt@gmail.com) and let's talk about growing your traffic or ads.`,
      followUpQuestion: 'What are you focused on right now?',
      options: [
        'AI SEO & Google Rankings',
        'Google Ads & Lowering CPA',
        'Meta Ads & Scaling ROAS',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('ai overview') || q.includes('chatgpt') || q.includes('llm') || q.includes('citation') || q.includes('geo')) {
    return {
      reply: `I help brands get cited directly inside Google AI Overviews and ChatGPT with clean entity schema and real proof. Message me on WhatsApp or LinkedIn with your URL and I'll check where you stand.`,
      followUpQuestion: 'Want me to review your site?',
      options: [
        'Request an AI Visibility Audit',
        'See AI SEO Case Studies',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('local seo') || q.includes('map pack') || q.includes('gbp') || q.includes('google business')) {
    return {
      reply: `I've helped local businesses boost Map Pack calls by +44% to +128% through clean GBP and local SEO work. Ping me on WhatsApp (${whatsappDisplay}) or email muyeedsifatt@gmail.com and we can look at your listing.`,
      followUpQuestion: 'Which area are you targeting?',
      options: [
        'Audit My Google Business Profile',
        'See Local SEO Results',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('technical seo') || q.includes('crawl') || q.includes('schema') || q.includes('faceted')) {
    return {
      reply: `I fix crawl bloat, canonicals, and schema so Google indexes your money pages cleanly. Reach out on WhatsApp, LinkedIn, or muyeedsifatt@gmail.com and I'll run a quick check for you.`,
      followUpQuestion: 'What should we look at first?',
      options: [
        'Full Technical SEO Audit',
        'Core Web Vitals & Speed',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('value-based') || q.includes('tracking') || q.includes('crm') || q.includes('offline conversion') || q.includes('pmax') || q.includes('performance max') || q.includes('google ad') || q.includes('ppc') || q.includes('cpa')) {
    return pickUnique([
      {
        reply: `I structure Google Ads around high-intent search terms and clean conversion tracking so your budget stops going to wasted clicks. Send me a quick note on WhatsApp or LinkedIn to review your account.`,
        followUpQuestion: 'What is your main Google Ads goal?',
        options: [
          'Lower Cost Per Lead (CPA)',
          'Search vs. Performance Max Split',
          'Send this query to Muyeed on WhatsApp'
        ]
      },
      {
        reply: `I can audit your search terms, negative keywords, and bidding setup in a day. Feel free to message me directly on WhatsApp (${whatsappDisplay}) or email muyeedsifatt@gmail.com.`,
        followUpQuestion: 'Ready for a quick account look?',
        options: [
          'Get a Google Ads Audit',
          'Send this query to Muyeed on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('creative') || q.includes('hook') || q.includes('retargeting') || q.includes('meta ad') || q.includes('facebook') || q.includes('instagram') || q.includes('roas')) {
    return pickUnique([
      {
        reply: `I run structured Meta Ads creative testing sprints so you know exactly which hooks and angles scale ROAS. Let's chat on WhatsApp, LinkedIn, or email so I can check your current funnel.`,
        followUpQuestion: 'Where do you need the biggest lift?',
        options: [
          'Creative Testing & Hooks',
          'Scaling Budget Profitably',
          'Send this query to Muyeed on WhatsApp'
        ]
      },
      {
        reply: `Pairing fresh video hooks with clean landing pages usually drops CPA fast. Message me on WhatsApp (${whatsappDisplay}) or LinkedIn and tell me what you're promoting.`,
        followUpQuestion: 'Want to review your Meta funnel?',
        options: [
          'Review My Meta Ad Account',
          'Send this query to Muyeed on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('seo') || q.includes('aeo') || q.includes('search') || q.includes('rank') || q.includes('organic')) {
    return pickUnique([
      {
        reply: `I combine classic SEO with AEO and GEO so your brand ranks on Google and gets recommended by AI tools. Shoot me your domain on WhatsApp, LinkedIn, or muyeedsifatt@gmail.com and I'll share quick wins.`,
        followUpQuestion: 'Which SEO area matters most to you?',
        options: [
          'Google AI Overviews & Citations',
          'Local SEO & Map Pack Calls',
          'Send this query to Muyeed on WhatsApp'
        ]
      },
      {
        reply: `I handle everything hands-on—from technical fixes to high-intent content clusters. Reach out on WhatsApp (${whatsappDisplay}) or LinkedIn anytime to get started.`,
        followUpQuestion: 'Want me to look at your site?',
        options: [
          'Request a Free SEO Audit',
          'Send this query to Muyeed on WhatsApp'
        ]
      }
    ]);
  }

  if (q.includes('price') || q.includes('cost') || q.includes('pricing') || q.includes('rate') || q.includes('quote') || q.includes('budget') || q.includes('retainer') || q.includes('hire') || q.includes('upwork') || q.includes('fiverr')) {
    return {
      reply: `I work on both focused one-time projects and monthly retainers, directly or via Upwork and Fiverr. Message me on WhatsApp (${whatsappDisplay}), LinkedIn, or email muyeedsifatt@gmail.com for a quick quote.`,
      followUpQuestion: 'How would you like to connect?',
      options: [
        'One-Time Audit or Sprint',
        'Monthly Growth Retainer',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  if (q.includes('wordpress') || q.includes('website') || q.includes('speed') || q.includes('core web vitals') || q.includes('landing page')) {
    return {
      reply: `I speed up WordPress sites and tighten landing pages so your SEO and ad traffic actually converts. Send me your URL on WhatsApp or muyeedsifatt@gmail.com and I'll take a look.`,
      followUpQuestion: 'What needs fixing on your site?',
      options: [
        'Core Web Vitals & Mobile Speed',
        'Landing Page Conversion Rate',
        'Send this query to Muyeed on WhatsApp'
      ]
    };
  }

  return {
    reply: `I'd love to help with your growth! Message me directly on WhatsApp (${whatsappDisplay}), LinkedIn, or email muyeedsifatt@gmail.com and let's chat through your goals.`,
    followUpQuestion: 'Or pick a topic below:',
    options: [
      'AI SEO & Search Traffic',
      'Google & Meta Ads ROAS',
      'WordPress Speed & Audits',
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

      const systemInstruction = `You are ${authorName}, a Digital Marketer & Web Developer (AI SEO, Google Ads, Meta Ads, WordPress).
Speak in FIRST PERSON ("I", "my") like a friendly, real human—never robotic or corporate.
Keep every reply VERY SHORT (1 to 2 short sentences max, under 30 words) and naturally encourage the visitor to reach out on WhatsApp (${whatsappRaw}), LinkedIn (linkedin.com/in/muyeedsifat), or email (muyeedsifatt@gmail.com).
Zero emojis, zero bullet lists.`;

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
      reply: "Feel free to message me directly on WhatsApp (+8801576624428), LinkedIn, or email muyeedsifatt@gmail.com!",
      followUpQuestion: 'How would you like to proceed?',
      options: ['AI SEO & Search Visibility', 'Google & Meta Ads', 'Send this query to Muyeed on WhatsApp'],
      whatsappForwardUrl: 'https://wa.me/8801576624428',
      ok: true
    });
  }
}
