'use client';

import React, { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon, ChatBotIcon, UpworkIcon, LinkedInIcon } from '@/components/Icons';

type Message = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  isFinalStep?: boolean;
};

type Requirements = {
  service?: string;
  goal?: string;
  timeline?: string;
  notes?: string;
};

const SERVICE_OPTIONS = [
  'AI SEO, AEO & GEO',
  'Local SEO & Google Business Profile',
  'Google Ads & PPC',
  'Meta Ads (Facebook & Instagram)',
  'Web Development (WordPress / Shopify / Wix / Webflow)'
];

const GOAL_BY_SERVICE: Record<string, { question: string; options: string[] }> = {
  'AI SEO, AEO & GEO': {
    question: 'What is your main SEO goal?',
    options: [
      'Rank Higher in Google Search',
      'Get Cited in AI Overviews & ChatGPT',
      'Fix Technical SEO & Indexing',
      'Full SEO & AI Visibility Audit'
    ]
  },
  'Local SEO & Google Business Profile': {
    question: 'What do you need most for local growth?',
    options: [
      'Top 3 Google Map Pack Rankings',
      'More Phone Calls & Direction Clicks',
      'GBP Optimization & Review Strategy',
      'Multi-Location Local Pages'
    ]
  },
  'Google Ads & PPC': {
    question: 'What is your main Google Ads priority?',
    options: [
      'Lower Cost Per Lead (CPA)',
      'Value-Based Bidding & CRM Tracking',
      'Search vs. Performance Max Audit',
      'Launch New High-Intent Campaigns'
    ]
  },
  'Meta Ads (Facebook & Instagram)': {
    question: 'What is your main Meta Ads goal?',
    options: [
      'Creative Testing & Better Hooks',
      'Scale ROAS Profitably',
      'Full-Funnel Retargeting',
      'Fix Pixel & Landing Page Conversion'
    ]
  },
  'Web Development (WordPress / Shopify / Wix / Webflow)': {
    question: 'Which platform & improvement do you need?',
    options: [
      'WordPress Speed & Core Web Vitals',
      'Shopify Store & Conversion Rate',
      'Wix / Webflow Redesign',
      'High-Converting Landing Page'
    ]
  }
};

const TIMELINE_OPTIONS = [
  'One-Time Audit or Quick Fix',
  'Dedicated Project Sprint (2 to 4 Weeks)',
  'Ongoing Monthly Growth Retainer',
  'Not Sure Yet, Need Advice'
];

export function AiChatbot({
  whatsappNumber = '+8801576624428',
  whatsappPrompt = 'Hi Muyeed, I visited your website and would like to discuss a digital marketing project.'
}: {
  whatsappNumber?: string;
  whatsappPrompt?: string;
}) {
  const pathname = usePathname() || '/';
  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '') || '8801576624428';
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(whatsappPrompt)}`;

  const [isOpen, setIsOpen] = useState(false);
  const [optionsMinimized, setOptionsMinimized] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [reqs, setReqs] = useState<Requirements>({});
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedNote, setCopiedNote] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: "Hi! I'm Muyeed Sifat. Let's pinpoint what you need in 3 quick steps so I can help right away. Which service are you looking for?",
      time: 'Just now'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionIdRef = useRef<string>('');

  useEffect(() => {
    if (!sessionIdRef.current) {
      sessionIdRef.current = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, optionsMinimized, step]);

  function nowTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function buildRequirementsText(r: Requirements) {
    const parts = [
      `Hi Muyeed, here are my project requirements (from ${pathname}):`,
      r.service ? `Service: ${r.service}` : null,
      r.goal ? `Goal: ${r.goal}` : null,
      r.timeline ? `Timeline: ${r.timeline}` : null,
      r.notes ? `Notes: ${r.notes}` : null
    ].filter(Boolean);
    return parts.join('\n');
  }

  function handleSelectOption(option: string) {
    if (loading) return;
    const t = nowTime();
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'user', text: option, time: t }
    ]);
    setOptionsMinimized(false);

    if (step === 1) {
      const nextReqs = { ...reqs, service: option };
      setReqs(nextReqs);
      setStep(2);
      const nextQ = GOAL_BY_SERVICE[option]?.question || 'What is your main goal?';
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now() + 1}`, sender: 'bot', text: nextQ, time: t }
      ]);
      return;
    }

    if (step === 2) {
      const nextReqs = { ...reqs, goal: option };
      setReqs(nextReqs);
      setStep(3);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          text: 'What kind of timeline or engagement works best for you?',
          time: t
        }
      ]);
      return;
    }

    if (step === 3) {
      const finalReqs = { ...reqs, timeline: option };
      setReqs(finalReqs);
      setStep(4);
      const summaryLine = `Got it! You need ${finalReqs.service} focused on ${finalReqs.goal} (${finalReqs.timeline}). Where would you like to send these requirements?`;
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          text: summaryLine,
          time: t,
          isFinalStep: true
        }
      ]);

      // Log completed requirements silently to backend /admin/chats
      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: buildRequirementsText(finalReqs),
          sessionId: sessionIdRef.current,
          pagePath: pathname
        })
      }).catch(() => {});
    }
  }

  async function handleCustomMessage(e: React.FormEvent) {
    e.preventDefault();
    const query = input.trim();
    if (!query || loading) return;

    const t = nowTime();
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'user', text: query, time: t }
    ]);
    setInput('');

    const updatedReqs: Requirements = {
      ...reqs,
      notes: reqs.notes ? `${reqs.notes}; ${query}` : query
    };
    setReqs(updatedReqs);

    if (step < 4) {
      setLoading(true);
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: query,
            sessionId: sessionIdRef.current,
            pagePath: pathname,
            history: messages.slice(-4).map((m) => ({
              role: m.sender === 'user' ? 'user' : 'assistant',
              content: m.text
            }))
          })
        });
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now() + 1}`,
            sender: 'bot',
            text: data.reply || 'Noted! Pick an option below or send your requirements directly.',
            time: nowTime()
          }
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now() + 1}`,
            sender: 'bot',
            text: 'Got your note! Choose an option below or send your requirements directly.',
            time: nowTime()
          }
        ]);
      } finally {
        setLoading(false);
      }
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          text: 'Added to your requirements! Choose WhatsApp, Email, or LinkedIn below to send it over.',
          time: nowTime(),
          isFinalStep: true
        }
      ]);
    }
  }

  function handleReset() {
    setStep(1);
    setReqs({});
    setCopiedNote('');
    setOptionsMinimized(false);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: "Let's start fresh! Which service are you looking for?",
        time: nowTime()
      }
    ]);
  }

  const reqSummaryText = buildRequirementsText(reqs);
  const waDispatchUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(reqSummaryText)}`;
  const emailDispatchUrl = `mailto:muyeedsifatt@gmail.com?subject=${encodeURIComponent(
    `Project Inquiry: ${reqs.service || 'Digital Marketing'}`
  )}&body=${encodeURIComponent(reqSummaryText)}`;

  const currentQuestionTitle =
    step === 1
      ? 'Step 1 of 3: Select Service'
      : step === 2
        ? 'Step 2 of 3: Select Goal'
        : step === 3
          ? 'Step 3 of 3: Select Timeline'
          : 'Send Requirements To Muyeed';

  const currentOptions =
    step === 1
      ? SERVICE_OPTIONS
      : step === 2
        ? (reqs.service && GOAL_BY_SERVICE[reqs.service]?.options) || GOAL_BY_SERVICE['AI SEO, AEO & GEO'].options
        : step === 3
          ? TIMELINE_OPTIONS
          : [];

  return (
    <div className="chatbotWrapper">
      {!isOpen && (
        <button
          className="chatbotFloatingTrigger"
          onClick={() => setIsOpen(true)}
          aria-label="Chat directly with Muyeed Sifat"
          type="button"
        >
          <span className="chatbotTriggerPulse" aria-hidden="true" />
          <span className="chatbotTriggerIcon">
            <ChatBotIcon size={22} />
          </span>
          <span className="chatbotTriggerText">Chat with Muyeed</span>
        </button>
      )}

      {isOpen && (
        <div className="chatbotWindow" role="dialog" aria-modal="true" aria-label="Chat with Muyeed Sifat">
          <div className="chatbotHeader">
            <div className="chatbotHeaderUser">
              <div className="chatbotAvatarBox">
                <span className="chatbotAvatarM">M</span>
                <span className="chatbotStatusDot" aria-label="Online" />
              </div>
              <div className="chatbotHeaderTitles">
                <strong>Muyeed Sifat</strong>
                <span className="chatbotStatusText">Direct Growth Chat • Online</span>
              </div>
            </div>

            <div className="chatbotHeaderActions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chatbotWhatsappHeaderBtn"
                title="Message on WhatsApp"
                aria-label="Open WhatsApp"
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp</span>
              </a>

              <button
                className="chatbotCloseBtn"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                type="button"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="chatbotMessages">
            {messages.map((m) => (
              <div key={m.id} className={`chatBubbleWrap ${m.sender === 'user' ? 'bubbleUser' : 'bubbleBot'}`}>
                <div className="chatBubble">
                  <p>{m.text}</p>
                  {m.isFinalStep && (
                    <div className="chatSocialRow" style={{ marginTop: 12 }}>
                      <a
                        href={waDispatchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chatSocialIconBtn"
                        aria-label="Send requirements on WhatsApp"
                      >
                        <WhatsAppIcon size={14} />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={emailDispatchUrl}
                        className="chatSocialIconBtn"
                        aria-label="Send requirements via Email"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <span>Email</span>
                      </a>
                      <a
                        href="https://www.linkedin.com/in/muyeedsifat/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chatSocialIconBtn"
                        aria-label="Send requirements on LinkedIn"
                        onClick={() => {
                          if (navigator.clipboard) {
                            navigator.clipboard.writeText(reqSummaryText).catch(() => {});
                            setCopiedNote('Summary copied! Paste it into LinkedIn.');
                          }
                        }}
                      >
                        <LinkedInIcon size={14} />
                        <span>LinkedIn</span>
                      </a>
                    </div>
                  )}
                </div>
                <span className="chatBubbleTime">{m.time}</span>
              </div>
            ))}

            {copiedNote && (
              <div style={{ fontSize: '0.76rem', color: '#F97316', fontWeight: 600, paddingLeft: 4 }}>
                {copiedNote}
              </div>
            )}

            {!loading && step < 4 && (
              <div className="chatOptionsCard">
                <div className="chatOptionsHeader">
                  <span className="chatOptionsTitle">{currentQuestionTitle}</span>
                  <button
                    type="button"
                    className="chatOptionsToggle"
                    onClick={() => setOptionsMinimized((prev) => !prev)}
                    aria-expanded={!optionsMinimized}
                  >
                    {optionsMinimized ? 'Show Options' : 'Minimize'}
                  </button>
                </div>

                {!optionsMinimized && (
                  <div className="chatOptionsGrid">
                    {currentOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className="chatOptionBtn"
                        onClick={() => handleSelectOption(opt)}
                      >
                        <span>{opt}</span>
                        <span className="chatOptionArrow" aria-hidden="true">›</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!loading && step === 4 && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <button
                  type="button"
                  onClick={handleReset}
                  className="chatOptionsToggle"
                >
                  Start Over / Change Requirements
                </button>
              </div>
            )}

            {loading && (
              <div className="chatBubbleWrap bubbleBot">
                <div className="chatBubble typingIndicator">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chatbotInputArea" onSubmit={handleCustomMessage}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={step === 4 ? 'Add extra note or website URL…' : 'Or type your URL / question…'}
              aria-label="Your message"
              disabled={loading}
            />
            <button
              type="submit"
              className="chatbotSendBtn"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>

          <div className="chatbotFooterLinks">
            <a href="https://www.upwork.com/freelancers/~01ceafed69d95ddfae" target="_blank" rel="noopener noreferrer" aria-label="Upwork">
              <UpworkIcon size={14} /> <span>Upwork</span>
            </a>
            <span>•</span>
            <a href="https://www.linkedin.com/in/muyeedsifat/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={14} /> <span>LinkedIn</span>
            </a>
            <span>•</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon size={14} /> <span>WhatsApp</span>
            </a>
            <span>•</span>
            <a href="mailto:muyeedsifatt@gmail.com" aria-label="Email">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>Email</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
