'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';

interface AuditReport {
  url: string;
  httpStatus: number;
  score: number;
  title: { text: string; length: number };
  description: { text: string; length: number };
  h1: { count: number; text: string };
  canonical: string;
  schemaTypes: string[];
  hasLlmsTxt: boolean;
  robotsFound: boolean;
  blockedAiBots: string[];
}

export function AiSeoCheckerTool() {
  const [url, setUrl] = useState('https://muyeedsifat.vercel.app');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [report, setReport] = useState<AuditReport | null>(null);

  async function runCheck(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ai-seo-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Audit failed.');
        setReport(null);
      } else {
        setReport(data);
      }
    } catch {
      setError('Network error while checking URL.');
      setReport(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="toolShell card">
      <form onSubmit={runCheck} className="toolFormRow">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yourdomain.com"
          aria-label="Website URL to audit"
          required
        />
        <button type="submit" className="btn btnPrimary" disabled={loading}>
          {loading ? 'Scanning Site...' : 'Run Free AI SEO Check'}
        </button>
      </form>

      {error && <p className="statusMessage" role="alert" style={{ marginTop: 14, color: '#dc2626' }}>{error}</p>}

      {report && (
        <div className="toolResults">
          <div className="toolScoreBanner">
            <div>
              <span className="eyebrow" style={{ marginBottom: 4 }}>Live Audit Result</span>
              <h2 style={{ margin: 0, fontSize: '1.35rem', wordBreak: 'break-all' }}>{report.url}</h2>
              <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--muted)' }}>
                HTTP Status: {report.httpStatus} • Schema Entities: {report.schemaTypes.length}
              </p>
            </div>
            <div className="toolScoreBadge" aria-label={`AI SEO Readiness Score ${report.score} out of 100`}>
              <strong>{report.score}</strong>
              <span>/ 100</span>
            </div>
          </div>

          <div className="toolChecksGrid">
            <div className="toolCheckCard">
              <div className="toolCheckTop">
                <strong>llms.txt Readiness</strong>
                <span className={`toolPill ${report.hasLlmsTxt ? 'isPass' : 'isWarn'}`}>
                  {report.hasLlmsTxt ? 'Found' : 'Missing'}
                </span>
              </div>
              <p>
                {report.hasLlmsTxt
                  ? 'Your domain serves a valid /llms.txt guide for ChatGPT, Claude, and Perplexity agents.'
                  : 'No /llms.txt detected. Adding one helps AI agents discover your core services and pricing cleanly.'}
              </p>
            </div>

            <div className="toolCheckCard">
              <div className="toolCheckTop">
                <strong>AI Crawler Access (robots.txt)</strong>
                <span className={`toolPill ${report.blockedAiBots.length === 0 ? 'isPass' : 'isFail'}`}>
                  {report.blockedAiBots.length === 0 ? 'Open' : 'Blocked'}
                </span>
              </div>
              <p>
                {report.blockedAiBots.length === 0
                  ? 'OAI-SearchBot, GPTBot, PerplexityBot, and Google-Extended are not blocked.'
                  : `Blocked bots detected: ${report.blockedAiBots.join(', ')}.`}
              </p>
            </div>

            <div className="toolCheckCard">
              <div className="toolCheckTop">
                <strong>JSON-LD Schema Graph</strong>
                <span className={`toolPill ${report.schemaTypes.length > 0 ? 'isPass' : 'isFail'}`}>
                  {report.schemaTypes.length > 0 ? `${report.schemaTypes.length} Types` : 'None'}
                </span>
              </div>
              <p>
                {report.schemaTypes.length > 0
                  ? `Detected: ${report.schemaTypes.join(', ')}.`
                  : 'No JSON-LD structured data found. Schema is essential for Google Rich Results and AI Overviews.'}
              </p>
            </div>

            <div className="toolCheckCard">
              <div className="toolCheckTop">
                <strong>Meta Title &amp; Description</strong>
                <span className={`toolPill ${report.title.length > 0 && report.description.length > 0 ? 'isPass' : 'isWarn'}`}>
                  {report.title.length} / {report.description.length} chars
                </span>
              </div>
              <p>
                <strong>Title:</strong> {report.title.text || 'Missing'}
                <br />
                <strong>Description:</strong> {report.description.text || 'Missing'}
              </p>
            </div>

            <div className="toolCheckCard">
              <div className="toolCheckTop">
                <strong>H1 Structure</strong>
                <span className={`toolPill ${report.h1.count === 1 ? 'isPass' : 'isWarn'}`}>
                  {report.h1.count} H1 Found
                </span>
              </div>
              <p>{report.h1.text || 'No H1 heading detected on this URL.'}</p>
            </div>

            <div className="toolCheckCard">
              <div className="toolCheckTop">
                <strong>Canonical URL</strong>
                <span className={`toolPill ${report.canonical ? 'isPass' : 'isWarn'}`}>
                  {report.canonical ? 'Configured' : 'Missing'}
                </span>
              </div>
              <p style={{ wordBreak: 'break-all' }}>{report.canonical || 'No canonical tag found.'}</p>
            </div>
          </div>

          <div className="toolNextCta">
            <div>
              <strong>Want me to fix these issues &amp; build your AI SEO roadmap?</strong>
              <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--muted)' }}>
                Start with a full manual audit from $50 (5,000 BDT) or book a free 30-minute strategy call.
              </p>
            </div>
            <div className="btnRow" style={{ marginTop: 0 }}>
              <Link href="/contact#schedule" className="btn btnPrimary">Book Free Call</Link>
              <Link href="/pricing" className="btn btnSecondary">View Pricing</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
