import { NextResponse } from 'next/server';
import { getSettings, saveChatLog } from '@/lib/store';

export const runtime = 'nodejs';

type ContextualReply = {
  reply: string;
  followUpQuestion: string;
  options: string[];
};

function getContextualData(query: string, authorName: string, whatsappDisplay: string): ContextualReply {
  const q = query.toLowerCase();

  if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening|who are you|what is this)\b/.test(q)) {
    return {
      reply: `Hi! I'm ${authorName}. I work hands-on with brands on AI SEO, Google Ads, Meta Ads, and high-converting WordPress sites. What are you looking to improve right now?`,
      followUpQuestion: 'Which growth channel is your main priority?',
      options: [
        'AI SEO, AEO & Google Rankings',
        'Google Ads & Lowering CPA',
        'Meta Ads & Scaling ROAS',
        'WordPress Speed & Conversion'
      ]
    };
  }

  if (q.includes('seo') || q.includes('aeo') || q.includes('geo') || q.includes('search') || q.includes('rank') || q.includes('organic') || q.includes('chatgpt') || q.includes('perplexity')) {
    return {
      reply: `I build AI SEO, AEO, and GEO systems that help your brand rank in Google Search and get cited directly inside Google AI Overviews, ChatGPT, and Perplexity.`,
      followUpQuestion: 'Which SEO area do you want to focus on first?',
      options: [
        'Earn Google AI Overview & LLM Citations',
        'Local SEO & Google Map Pack Rankings',
        'Fix Technical SEO & Crawl Issues',
        'Request a Free SEO & AI Visibility Audit'
      ]
    };
  }

  if (q.includes('google ad') || q.includes('ppc') || q.includes('search ad') || q.includes('adwords') || q.includes('cpa') || q.includes('cpc') || q.includes('ad spend')) {
    return {
      reply: `I structure Google Ads around high-intent search terms, strict negative keyword lists, offline CRM conversion tracking, and Value-Based Bidding so your budget goes to buyers rather than wasted clicks.`,
      followUpQuestion: 'What is your main goal with Google Ads right now?',
      options: [
        'Cut Wasted Ad Spend & Lower CPA',
        'Set Up Value-Based Bidding & Tracking',
        'Search vs. Performance Max Strategy',
        'Get a Google Ads Account Audit'
      ]
    };
  }

  if (q.includes('meta ad') || q.includes('facebook') || q.includes('instagram') || q.includes('roas') || q.includes('social ad') || q.includes('retargeting') || q.includes('funnel')) {
    return {
      reply: `On Meta Ads, I focus on structured creative testing sprints, clear 3-second video hooks, and full-funnel retargeting so you can scale Facebook and Instagram profitably.`,
      followUpQuestion: 'Where is your Meta Ads funnel getting stuck?',
      options: [
        'Creative Testing & Stronger Ad Hooks',
        'Scaling Budget While Keeping ROAS',
        'Retargeting & Landing Page Conversion',
        'Review My Current Meta Ad Account'
      ]
    };
  }

  if (q.includes('price') || q.includes('cost') || q.includes('pricing') || q.includes('rate') || q.includes('rates') || q.includes('how much') || q.includes('quote') || q.includes('budget') || q.includes('fee') || q.includes('fees') || q.includes('retainer')) {
    return {
      reply: `I offer focused one-time audits/projects as well as ongoing monthly growth retainers tailored to your scope and channels. Share your domain or goals and I can give you a clear estimate.`,
      followUpQuestion: 'Which engagement model fits your team best?',
      options: [
        'One-Time Audit or Website Sprint',
        'Monthly Multi-Channel Growth Retainer',
        'Hire Me via Upwork or Fiverr',
        'Send My Scope Directly on WhatsApp'
      ]
    };
  }

  if (q.includes('wordpress') || q.includes('website') || q.includes('speed') || q.includes('dev') || q.includes('core web vitals') || q.includes('landing page')) {
    return {
      reply: `I optimize WordPress websites and landing pages for sub-second speed, green Core Web Vitals, clean schema markup, and higher mobile conversion rates so your SEO and ad traffic convert better.`,
      followUpQuestion: 'What website bottleneck are you noticing?',
      options: [
        'Slow Mobile Speed & Core Web Vitals',
        'Low Landing Page Conversion Rate',
        'Schema Markup & Technical Structure',
        'Request a WordPress Speed Audit'
      ]
    };
  }

  if (q.includes('result') || q.includes('case') || q.includes('proof') || q.includes('track record') || q.includes('portfolio') || q.includes('metric') || q.includes('roi')) {
    return {
      reply: `My recent client results include 1,200+ Top 10 rankings and 400K impressions for Hunt's Custom Cargo, +900% clicks in healthcare AEO, and $91.2K in e-commerce sales (+1,000% click growth).`,
      followUpQuestion: 'Which type of case study would you like to explore?',
      options: [
        'AI SEO & Local SEO Case Studies',
        'E-Commerce Growth & Revenue Results',
        'Google Ads & Meta Ads Performance',
        'Discuss Similar Results for My Brand'
      ]
    };
  }

  if (q.includes('audit') || q.includes('review') || q.includes('consult') || q.includes('consultation') || q.includes('call') || q.includes('meeting') || q.includes('check my site')) {
    return {
      reply: `I'd be happy to run a practical audit of your rankings, AI Overview visibility, ad account waste, and landing page speed. You can share your URL right here or message me directly on WhatsApp (${whatsappDisplay}).`,
      followUpQuestion: 'What would you like me to audit first?',
      options: [
        'Full AI SEO & Technical Audit',
        'Google Ads / Meta Ads Waste Audit',
        'WordPress Speed & Conversion Audit',
        'Forward My Site URL on WhatsApp'
      ]
    };
  }

  return {
    reply: `Thanks for reaching out! I handle AI SEO, Google Ads, Meta Ads, and WordPress conversion optimization personally without agency handoffs. Tell me a bit about your business or pick an option below.`,
    followUpQuestion: 'How can I help you grow this quarter?',
    options: [
      'Scale Organic & AI Search Traffic',
      'Improve Google & Meta Ads ROAS',
      'Fix WordPress Speed & Conversions',
      'Message Me Directly on WhatsApp'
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

    const contextual = getContextualData(userMessage, authorName, whatsappRaw);
    let reply = '';

    if (apiKey) {
      try {
        const systemInstruction = `You are ${authorName}, a Digital Marketer & Web Developer specializing in AI SEO (AEO/GEO), Google Ads, Meta Ads, and WordPress conversion optimization.
Speak directly to the visitor in FIRST PERSON ("I", "my", "me") as if you are chatting with them yourself — never refer to yourself in the third person.
Verified contact: WhatsApp ${whatsappRaw}, Upwork https://www.upwork.com/freelancers/~01ceafed69d95ddfae, Fiverr https://www.fiverr.com/muyeed_growth, Email muyeedsifatt@gmail.com.
Current page visitor is viewing: ${pagePath || '/'}.

CONSTRAINTS:
1. TONE: Warm, direct, knowledgeable, conversational, and practical.
2. LENGTH: 2 short sentences max. No bullet lists or markdown bolding.
3. ZERO EMOJIS.`;

        const formattedContents = [
          ...(Array.isArray(history)
            ? history.slice(-4).map((h: { role: string; content: string }) => ({
                role: h.role === 'user' ? 'user' : 'model',
                parts: [{ text: h.content }]
              }))
            : []),
          {
            role: 'user',
            parts: [{ text: userMessage }]
          }
        ];

        const model = settings.geminiModel || 'gemini-1.5-flash';
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents: formattedContents,
              generationConfig: {
                maxOutputTokens: 110,
                temperature: 0.35
              }
            })
          }
        );

        if (res.ok) {
          const geminiData = await res.json();
          const candidateText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (candidateText) {
            reply = candidateText.trim();
          }
        }
      } catch (geminiErr) {
        console.warn('[Gemini API] Error contacting Gemini:', geminiErr);
      }
    }

    if (!reply) {
      reply = contextual.reply;
    }

    // Build pre-filled WhatsApp forwarding URL containing the exact visitor query
    const forwardText = `Hi Muyeed, I just asked on your website (${pagePath || '/'}): "${userMessage}"`;
    const whatsappForwardUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(forwardText)}`;

    // Optional server-side webhook notification if configured in environment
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
