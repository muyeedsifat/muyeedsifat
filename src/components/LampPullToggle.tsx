'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type ThemeMode = 'light' | 'dim' | 'dark';
const MODES: ThemeMode[] = ['light', 'dim', 'dark'];

export function LampPullToggle() {
  const [mode, setMode] = useState<ThemeMode>('light');
  const [pulling, setPulling] = useState(false);
  const pathname = usePathname();
  const isBangla = pathname === '/bn' || pathname.startsWith('/bn/');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('muyeed-lamp-mode') as ThemeMode | null;
      if (saved && MODES.includes(saved)) {
        setMode(saved);
        document.documentElement.setAttribute('data-theme', saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handlePull = () => {
    const next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    setPulling(true);
    setMode(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('muyeed-lamp-mode', next);
    } catch {
      // ignore
    }
    setTimeout(() => setPulling(false), 380);
  };

  const label = mode === 'light' ? 'Light' : mode === 'dim' ? 'Dim' : 'Dark';

  return (
    <div className={`lampSwitchWrap lampMode-${mode}`} aria-live="polite">
      {/* Subtle overhead lamplight cone glow in Dim & Dark modes */}
      <div className="lampLightCone" aria-hidden="true" />
      <div className="lampControlsRow">
        <Link
          href={isBangla ? '/' : '/bn'}
          className="lampLangToggle"
          aria-label={isBangla ? 'Switch language to English' : 'বাংলা সংস্করণ দেখুন'}
          title={isBangla ? 'Switch to English' : 'Switch to Bangla (বাংলা)'}
        >
          <span className={!isBangla ? 'isLangActive' : ''}>EN</span>
          <span className="lampLangSep">/</span>
          <span className={isBangla ? 'isLangActive' : ''}>বাং</span>
        </Link>
        <button
          type="button"
          onClick={handlePull}
          className={`lampPullBtn ${pulling ? 'isPulling' : ''}`}
          aria-label={`Pull lamplight cord to switch theme. Current mode: ${label}`}
          title={`Lamplight: ${label} Mode (Click to pull)`}
        >
          {/* Minimalist Brass/Charcoal Desk Lamp Shade */}
          <svg className="lampShadeIcon" width="28" height="20" viewBox="0 0 28 20" fill="none" aria-hidden="true">
            <path d="M9 3H19L25 14H3L9 3Z" fill="currentColor" opacity="0.92" />
            <ellipse cx="14" cy="14" rx="10.5" ry="2.2" fill="#F97316" opacity={mode === 'light' ? 0.35 : 0.95} />
            <line x1="14" y1="0" x2="14" y2="3" stroke="currentColor" strokeWidth="2" />
          </svg>
          {/* Pullable Cord & Orange Tassel */}
          <span className="lampCordLine" aria-hidden="true" />
          <span className="lampTassel" aria-hidden="true" />
          <span className="lampModeBadge">{label}</span>
        </button>
      </div>
    </div>
  );
}
