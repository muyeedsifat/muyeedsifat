'use client';

import { FormEvent, useState } from 'react';
import { siteConfig } from '@/lib/site';

const TIME_SLOTS = [
  '11:00 AM BD (BST)',
  '03:00 PM BD (BST)',
  '07:00 PM BD (9:00 AM EST)',
  '09:00 PM BD (11:00 AM EST)',
  '10:30 PM BD (12:30 PM EST)',
];

function getUpcomingDays() {
  const days: { label: string; value: string }[] = [];
  const base = new Date();
  for (let i = 1; i <= 6; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const label = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    days.push({ label, value: d.toISOString().split('T')[0] });
  }
  return days;
}

export function CallScheduler({ compact = false }: { compact?: boolean }) {
  const days = getUpcomingDays();
  const [selectedDay, setSelectedDay] = useState(days[0]?.label || 'Tomorrow');
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[2]);
  const [focus, setFocus] = useState('AI SEO & Search Growth');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [website, setWebsite] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  async function handleBook(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    setStatus('');
    const payload = {
      name,
      email,
      website: website || 'Not provided',
      service: `30-Min Strategy Call (${focus})`,
      message: `Requested 30-Min Strategy Call\nPreferred Date: ${selectedDay}\nTime Slot: ${selectedSlot}\nWhatsApp / Phone: ${whatsapp || 'Not provided'}\nPrimary Goal: ${focus}`,
    };
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setSending(false);
    if (res.ok) {
      setStatus(`Confirmed! Your ${selectedDay} at ${selectedSlot} request is in. I will send the Google Meet invite shortly.`);
      setName('');
      setEmail('');
      setWhatsapp('');
      setWebsite('');
    } else {
      setStatus(data.error || 'Could not book automatically. Please use the WhatsApp button below.');
    }
  }

  return (
    <div id="schedule" className="card schedulerCard">
      <div className="schedulerHead">
        <div>
          <span className="eyebrow">Inline Strategy Call Scheduler</span>
          <h2 style={{ fontSize: compact ? '1.45rem' : '1.75rem', marginBottom: 6 }}>
            Book a Free 30-Minute Growth Call
          </h2>
          <p className="lead" style={{ fontSize: '0.96rem', margin: 0 }}>
            Pick a date and time slot that works for Dhaka (BST) or US/UK/EU time zones. No agency hand-offs, direct with Muyeed.
          </p>
        </div>
      </div>

      <form onSubmit={handleBook} className="schedulerForm">
        <div className="schedulerStep">
          <label className="schedulerLabel">1. Select Day</label>
          <div className="schedulerChips">
            {days.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => setSelectedDay(d.label)}
                className={`schedulerChip ${selectedDay === d.label ? 'isSelected' : ''}`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="schedulerStep">
          <label className="schedulerLabel">2. Select Time Slot</label>
          <div className="schedulerChips">
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={`schedulerChip ${selectedSlot === slot ? 'isSelected' : ''}`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className="schedulerInputs">
          <div className="field">
            <label htmlFor="sched-name">Your Name</label>
            <input id="sched-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
          </div>
          <div className="field">
            <label htmlFor="sched-email">Email for Meet Invite</label>
            <input id="sched-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
          </div>
          <div className="field">
            <label htmlFor="sched-wa">WhatsApp / Phone (Optional)</label>
            <input id="sched-wa" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+880..." />
          </div>
          <div className="field">
            <label htmlFor="sched-focus">Primary Focus</label>
            <select id="sched-focus" value={focus} onChange={(e) => setFocus(e.target.value)}>
              <option value="AI SEO & Search Growth">AI SEO &amp; Search Growth</option>
              <option value="Local SEO & Google Maps">Local SEO &amp; Google Maps</option>
              <option value="Google, Meta & TikTok Ads">Google, Meta &amp; TikTok Ads</option>
              <option value="WordPress Website & Speed">WordPress Website &amp; Speed</option>
              <option value="Starter Audit ($50 / 5,000 BDT)">Starter Audit ($50 / 5,000 BDT)</option>
            </select>
          </div>
          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor="sched-web">Website URL (Optional)</label>
            <input id="sched-web" type="url" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://yourdomain.com" />
          </div>
        </div>

        <div className="btnRow" style={{ marginTop: 14 }}>
          <button type="submit" className="btn btnPrimary" disabled={sending}>
            {sending ? 'Booking Slot...' : `Confirm ${selectedDay} • ${selectedSlot.split(' ')[0]} ${selectedSlot.split(' ')[1]}`}
          </button>
          <a
            className="btn btnSecondary"
            href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi Muyeed, I'd like to book a 30-min strategy call on ${selectedDay} (${selectedSlot}) for ${focus}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Confirm via WhatsApp
          </a>
        </div>
        {status && <p className="statusMessage" role="status" style={{ marginTop: 12 }}>{status}</p>}
      </form>
    </div>
  );
}
