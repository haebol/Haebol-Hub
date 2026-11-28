import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Globe } from 'lucide-react';
import {
  HUB_LANGUAGES,
  HUB_UI_COPY,
  type HubLang,
} from '../data/i18n';

interface LanguageSwitcherProps {
  lang: HubLang;
  onChange: (nextLang: HubLang) => void;
}

/**
 * Crisp circular vector flags so Windows PC, macOS, iOS, and Android
 * all render identical, clean flags (no Windows "KR/VN/BD" text fallback).
 */
function CircularFlag({ code }: { code: HubLang }) {
  switch (code) {
    case 'ko':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 rounded-full ring-1 ring-slate-200/90" aria-hidden="true">
          <rect width="24" height="24" fill="#FFFFFF" />
          {/* Taegeuk */}
          <circle cx="12" cy="12" r="5" fill="#CD2E3A" />
          <path d="M7 12a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0Z" fill="#0047A0" />
          {/* Simplified crisp corner trigrams */}
          <g stroke="#1E293B" strokeWidth="1.1" strokeLinecap="round">
            <path d="M4.6 7.4L7.2 4.8M5.8 8.6L8.4 6" />
            <path d="M16.8 4.8L19.4 7.4M15.6 6L18.2 8.6" />
            <path d="M4.6 16.6L7.2 19.2M5.8 15.4L8.4 18" />
            <path d="M16.8 19.2L19.4 16.6M15.6 18L18.2 15.4" />
          </g>
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 rounded-full ring-1 ring-slate-200/90" aria-hidden="true">
          <rect width="24" height="24" fill="#FFFFFF" />
          <rect y="0" width="24" height="3.2" fill="#DC2626" />
          <rect y="6.4" width="24" height="3.2" fill="#DC2626" />
          <rect y="12.8" width="24" height="3.2" fill="#DC2626" />
          <rect y="19.2" width="24" height="3.2" fill="#DC2626" />
          <rect width="11.5" height="12.8" fill="#1D4ED8" />
          <g fill="#FFFFFF">
            <circle cx="3.2" cy="3.2" r="0.9" />
            <circle cx="6.2" cy="3.2" r="0.9" />
            <circle cx="9.2" cy="3.2" r="0.9" />
            <circle cx="4.7" cy="6.4" r="0.9" />
            <circle cx="7.7" cy="6.4" r="0.9" />
            <circle cx="3.2" cy="9.6" r="0.9" />
            <circle cx="6.2" cy="9.6" r="0.9" />
            <circle cx="9.2" cy="9.6" r="0.9" />
          </g>
        </svg>
      );
    case 'vi':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 rounded-full ring-1 ring-black/8" aria-hidden="true">
          <rect width="24" height="24" fill="#DA251D" />
          <path
            d="M12 6.2L13.45 10.35L17.85 10.45L14.35 13.05L15.62 17.25L12 14.75L8.38 17.25L9.65 13.05L6.15 10.45L10.55 10.35L12 6.2Z"
            fill="#FFDE00"
          />
        </svg>
      );
    case 'bn':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 rounded-full ring-1 ring-black/8" aria-hidden="true">
          <rect width="24" height="24" fill="#006A4E" />
          <circle cx="11" cy="12" r="5.3" fill="#F42A41" />
        </svg>
      );
    case 'zh':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 rounded-full ring-1 ring-black/8" aria-hidden="true">
          <rect width="24" height="24" fill="#DE2910" />
          {/* Main yellow star */}
          <path
            d="M7.6 5.4L8.4 7.7L10.8 7.75L8.9 9.2L9.6 11.5L7.6 10.1L5.6 11.5L6.3 9.2L4.4 7.75L6.8 7.7L7.6 5.4Z"
            fill="#FFDE00"
          />
          {/* Four small arc stars */}
          <circle cx="12.6" cy="5.5" r="0.95" fill="#FFDE00" />
          <circle cx="14.3" cy="7.6" r="0.95" fill="#FFDE00" />
          <circle cx="14.3" cy="10.4" r="0.95" fill="#FFDE00" />
          <circle cx="12.6" cy="12.5" r="0.95" fill="#FFDE00" />
        </svg>
      );
    case 'ru':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 rounded-full ring-1 ring-slate-200/90" aria-hidden="true">
          <rect width="24" height="8" y="0" fill="#FFFFFF" />
          <rect width="24" height="8" y="8" fill="#0039A6" />
          <rect width="24" height="8" y="16" fill="#D52B1E" />
        </svg>
      );
    case 'ja':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 rounded-full ring-1 ring-slate-200/90" aria-hidden="true">
          <rect width="24" height="24" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="5.4" fill="#BC002D" />
        </svg>
      );
    case 'mn':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0 rounded-full ring-1 ring-black/8" aria-hidden="true">
          <rect width="8" height="24" x="0" fill="#DA2032" />
          <rect width="8" height="24" x="8" fill="#0066B3" />
          <rect width="8" height="24" x="16" fill="#DA2032" />
          {/* Minimalist Soyombo emblem */}
          <g fill="#FFD900">
            <circle cx="4.5" cy="8.2" r="1.15" />
            <rect x="3.5" y="10.1" width="2" height="5.2" rx="0.6" />
            <rect x="2.5" y="10.5" width="0.7" height="4.4" rx="0.3" />
            <rect x="5.8" y="10.5" width="0.7" height="4.4" rx="0.3" />
          </g>
        </svg>
      );
  }
}

export function LanguageSwitcher({ lang, onChange }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="absolute top-0.5 right-0 z-30 sm:top-1"
    >
      {/* Keep the exact clean white + light-gray globe button untouched */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={HUB_UI_COPY[lang].languageMenuAria}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        title={HUB_UI_COPY[lang].languageMenuAria}
        className={[
          'flex h-8 w-8 items-center justify-center rounded-full border transition-[background-color,border-color,color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 focus-visible:ring-offset-2 sm:h-9 sm:w-9 cursor-pointer',
          isOpen || lang !== 'ko'
            ? 'border-slate-300 bg-slate-50 text-slate-600 shadow-[0_1px_4px_rgba(15,23,42,0.06)]'
            : 'border-slate-200/85 bg-white text-slate-400 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-slate-300 hover:bg-slate-50/80 hover:text-slate-600',
        ].join(' ')}
      >
        <Globe
          className="h-[17px] w-[17px] stroke-[1.75] sm:h-[18px] sm:w-[18px]"
          aria-hidden="true"
        />
      </button>

      {/* Clean, compact 2-column dropdown for all 8 languages (desktop & mobile friendly) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="listbox"
            aria-label={HUB_UI_COPY[lang].languageMenuAria}
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-2 w-[268px] origin-top-right rounded-2xl border border-slate-200/90 bg-white/98 p-1.5 shadow-[0_16px_38px_-12px_rgba(15,23,42,0.16)] backdrop-blur-md sm:w-[296px]"
          >
            <div className="grid grid-cols-2 gap-1">
              {HUB_LANGUAGES.map((item) => {
                const selected = item.code === lang;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(item.code);
                      setIsOpen(false);
                    }}
                    className={[
                      'flex h-9 w-full items-center justify-between gap-1.5 rounded-xl px-2.5 text-left transition-colors duration-120 whitespace-nowrap cursor-pointer',
                      selected
                        ? 'bg-slate-100/95 text-slate-950 font-semibold'
                        : 'text-slate-600 font-medium hover:bg-slate-50 hover:text-slate-900',
                    ].join(' ')}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CircularFlag code={item.code} />
                      <span className="truncate text-[12.5px] tracking-[-0.01em] sm:text-[13px]">
                        {item.nativeLabel}
                      </span>
                    </span>

                    {selected && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-slate-700"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
