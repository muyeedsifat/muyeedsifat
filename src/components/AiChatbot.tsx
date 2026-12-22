'use client';

import React, { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon, ChatBotIcon, UpworkIcon, LinkedInIcon } from '@/components/Icons';

type Message = {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  followUpQuestion?: string;
  options?: string[];
  whatsappForwardUrl?: string;
};

function getInitialContextualMessage(pathname: string, cleanPhone: string): Message {
  let text =
    "Hi! I'm Muyeed Sifat. I help brands grow with AI SEO, Google Ads, Meta Ads, and fast WordPress landing pages. What are you looking to scale right now?";
  let followUpQuestion = 'Pick a topic below or type your question:';
  let options = [
    'Scale AI SEO & Google Rankings',
    'Lower Google Ads CPA & Boost ROAS',
    'Optimize Meta Ads Creative & Funnel',
    'Audit My Website Speed & Conversions'
  ];

  if (pathname.includes('/services/ai-seo') || pathname.includes('/services/local-seo') || pathname.includes('/services/technical-seo')) {
    text = "Hi! I'm Muyeed Sifat. Since you're checking out my SEO services, are you looking to rank higher in Google, win AI Overview citations, or fix technical crawl issues?";
    followUpQuestion = 'Which SEO goal matches your priority?';
    options = [
      'Rank in Google AI Overviews & ChatGPT',
      'Boost Local SEO & Map Pack Calls',
      'Fix Technical SEO & Schema',
      'Request an SEO & AI Visibility Audit'
    ];
  } else if (pathname.includes('/services/google-ads') || pathname.includes('/services/meta-ads')) {
    text = "Hi! I'm Muyeed Sifat. Looking to cut wasted ad spend or scale your paid acquisition ROAS? Tell me a bit about your campaigns.";
    followUpQuestion = 'Which paid media challenge can I help with?';
    options = [
      'Restructure Google Ads & Lower CPA',
      'Scale Meta Ads Creative & ROAS',
      'Fix Conversion & Offline CRM Tracking',
      'Book a Paid Ads Account Review'
    ];
  } else if (pathname.includes('/projects')) {
    text = "Hi! I'm Muyeed Sifat. Want to know how I achieved these client case study metrics, or see what's realistic for your niche?";
    followUpQuestion = 'What would you like to explore?';
    options = [
      'How You Scale AI SEO & Traffic',
      'E-Commerce & Local Lead Results',
      'Request a Custom Strategy for My Site'
    ];
  }

  return {
    id: 'welcome-1',
    sender: 'bot',
    text,
    time: 'Just now',
    followUpQuestion,
    options,
    whatsappForwardUrl: `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hi Muyeed, I'm messaging from ${pathname || '/'}.`)}`
  };
}

export function AiChatbot({
  whatsappNumber = '+8801576624428',
  whatsappPrompt = 'Hi Muyeed, I visited your website and would like to discuss a digital marketing project.'
}: {
  whatsappNumber?: string;
  whatsappPrompt?: string;
}) {
  const pathname = usePathname() || '/';
  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, '') || '8801576624428';
  const encodedPrompt = encodeURIComponent(whatsappPrompt);
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedPrompt}`;

  const [isOpen, setIsOpen] = useState(false);
  const [optionsMinimized, setOptionsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [
    getInitialContextualMessage(pathname, cleanPhone)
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
  }, [messages, isOpen, optionsMinimized]);

  async function handleSend(textToSend?: string) {
    const query = (textToSend || input).trim();
    if (!query || loading) return;

    // If user clicks a WhatsApp forwarding option directly
    if (query.toLowerCase().includes('whatsapp')) {
      const lastUserQuery = [...messages].reverse().find((m) => m.sender === 'user')?.text;
      const forwardMsg = lastUserQuery
        ? `Hi Muyeed, I asked on your website (${pathname}): "${lastUserQuery}"`
        : `Hi Muyeed, I'm reaching out from your website (${pathname}) regarding: ${query}`;
      window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(forwardMsg)}`, '_blank', 'noopener,noreferrer');
      return;
    }

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);
    setOptionsMinimized(false);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          sessionId: sessionIdRef.current,
          pagePath: pathname,
          history: messages.slice(-6).map((m) => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.text
          }))
        })
      });

      const data = await res.json();
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply || "I'd be happy to help with your AI SEO, Google Ads, Meta Ads, or WordPress goals. You can also send this directly to my WhatsApp!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        followUpQuestion: data.followUpQuestion,
        options: Array.isArray(data.options) ? data.options : undefined,
        whatsappForwardUrl: data.whatsappForwardUrl
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const fallbackForward = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hi Muyeed, I asked on your website (${pathname}): "${query}"`)}`;
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: `I'm available directly for strategy discussions. Click below to send your query straight to my WhatsApp (${whatsappNumber}).`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          whatsappForwardUrl: fallbackForward
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  const latestBotWithOptions = [...messages]
    .reverse()
    .find((m) => m.sender === 'bot' && m.options && m.options.length > 0);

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
                title="Forward chat to Muyeed on WhatsApp"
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
                  {m.sender === 'bot' && m.id !== 'welcome-1' && (
                    <div className="chatSocialRow">
                      {m.whatsappForwardUrl && (
                        <a
                          href={m.whatsappForwardUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="chatSocialIconBtn"
                          aria-label="Send query on WhatsApp"
                          title="Send query on WhatsApp"
                        >
                          <WhatsAppIcon size={14} />
                          <span>WhatsApp</span>
                        </a>
                      )}
                      <a
                        href="https://www.linkedin.com/in/muyeedsifat/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chatSocialIconBtn"
                        aria-label="Message on LinkedIn"
                        title="Message on LinkedIn"
                      >
                        <LinkedInIcon size={14} />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={`mailto:muyeedsifatt@gmail.com?subject=${encodeURIComponent('Growth Inquiry from Website Chat')}`}
                        className="chatSocialIconBtn"
                        aria-label="Send Email"
                        title="Send Email"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <span>Email</span>
                      </a>
                    </div>
                  )}
                </div>
                <span className="chatBubbleTime">{m.time}</span>
              </div>
            ))}

            {/* Contextual Multiple-Choice Options inside the chat display box (minimizable) */}
            {!loading && latestBotWithOptions && latestBotWithOptions.options && (
              <div className="chatOptionsCard">
                <div className="chatOptionsHeader">
                  <span className="chatOptionsTitle">
                    {latestBotWithOptions.followUpQuestion || 'Suggested Next Steps'}
                  </span>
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
                    {latestBotWithOptions.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className="chatOptionBtn"
                        onClick={() => handleSend(opt)}
                      >
                        <span>{opt}</span>
                        <span className="chatOptionArrow" aria-hidden="true">›</span>
                      </button>
                    ))}
                  </div>
                )}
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

          <form
            className="chatbotInputArea"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question for Muyeed…"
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
