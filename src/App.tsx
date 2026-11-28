/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { AdminPanelModal } from './components/AdminPanelModal';
import { BrandGuideModal } from './components/BrandGuideModal';
import { NaverBlogBrandIcon, YoutubeBrandIcon } from './components/BrandIcons';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { ServiceCard } from './components/ServiceCard';
import { YouTubeStudioModal } from './components/YouTubeStudioModal';
import {
  HUB_UI_COPY,
  detectInitialHubLang,
  persistHubLang,
  type HubLang,
} from './data/i18n';
import { HAEBOL_SERVICES } from './data/services';

const YOUTUBE_URL = 'https://www.youtube.com/@haebolclass';
const NAVER_BLOG_URL = 'https://blog.naver.com/do_mandu';

export default function App() {
  const [lang, setLang] = useState<HubLang>(() => detectInitialHubLang());
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isBrandGuideOpen, setIsBrandGuideOpen] = useState(false);
  const [isYoutubeStudioOpen, setIsYoutubeStudioOpen] = useState(false);
  const lastTitleTapRef = useRef<number>(0);

  const uiCopy = HUB_UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = uiCopy.pageTitle;
    persistHubLang(lang);
  }, [lang, uiCopy.pageTitle]);

  const handleLangChange = (nextLang: HubLang) => {
    setLang(nextLang);
    persistHubLang(nextLang);
  };

  const handleTitleTap = () => {
    const now = Date.now();
    if (now - lastTitleTapRef.current < 350) {
      lastTitleTapRef.current = 0;
      setIsAdminOpen(true);
    } else {
      lastTitleTapRef.current = now;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-white px-0 py-0 text-slate-900 sm:bg-[#F5F7FA] sm:px-6 sm:py-8">
        {/* Subtle pastel ambient washes on desktop/tablet canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 hidden overflow-hidden sm:block"
        >
          <div className="absolute -top-32 left-1/4 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-[#DCEEFF]/45 blur-3xl" />
          <div className="absolute -bottom-32 right-1/4 h-[360px] w-[360px] translate-x-1/2 rounded-full bg-[#EDE7FF]/40 blur-3xl" />
        </div>

        {/* Main Hub Container (edge-to-edge on mobile, centered card on sm+) */}
        <motion.main
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full bg-white px-3 py-6 sm:max-w-[820px] sm:rounded-[28px] sm:border sm:border-slate-200/80 sm:px-10 sm:py-9 sm:shadow-[0_18px_48px_-24px_rgba(15,23,42,0.08)]"
        >
          {/* Top Brand Header with Right-Aligned Globe Language Dropdown */}
          <header className="relative text-center">
            <LanguageSwitcher lang={lang} onChange={handleLangChange} />

            <h1
              onClick={handleTitleTap}
              onDoubleClick={() => setIsAdminOpen(true)}
              className="font-display inline-block select-none text-[28px] font-extrabold tracking-[0.04em] text-slate-950 touch-manipulation sm:text-[34px]"
            >
              HAEBOL
            </h1>
            <p className="mt-2.5 text-[14px] leading-relaxed font-normal tracking-[-0.01em] text-slate-500 sm:mt-3 sm:text-[15.5px]">
              {uiCopy.taglineBefore}
              <span className="font-medium text-[#E4BD4C]">
                {uiCopy.taglineHighlight}
              </span>
              {uiCopy.taglineAfter}
            </p>
          </header>

          {/* Center 2x2 Service Card Grid (2-column on both mobile & PC) */}
          <section
            aria-label={uiCopy.servicesAria}
            className="mt-8 sm:mt-10"
          >
            <div className="grid grid-cols-2 gap-x-2.5 gap-y-4 sm:gap-x-4 sm:gap-y-6">
              {HAEBOL_SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} lang={lang} />
              ))}
            </div>
          </section>

          {/* Bottom Divider & Footer */}
          <footer className="mt-7 border-t border-slate-200/80 pt-5 text-center sm:mt-8 sm:pt-6">
            <nav
              aria-label={uiCopy.channelsAria}
              className="flex items-center justify-center gap-x-3 text-[13.5px] font-medium text-slate-600 sm:gap-x-5 sm:text-[14.5px]"
            >
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2 py-1 text-slate-600 transition-colors duration-150 hover:bg-slate-100/80 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 whitespace-nowrap shrink-0 sm:gap-2 sm:px-2.5"
              >
                <YoutubeBrandIcon className="h-[18px] w-[18px] text-slate-400 transition-colors duration-150 group-hover:text-slate-600" />
                <span>{uiCopy.youtubeLabel}</span>
              </a>

              <span
                aria-hidden="true"
                className="select-none text-slate-300"
              >
                ·
              </span>

              <a
                href={NAVER_BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2 py-1 text-slate-600 transition-colors duration-150 hover:bg-slate-100/80 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 whitespace-nowrap shrink-0 sm:gap-2 sm:px-2.5"
              >
                <NaverBlogBrandIcon className="h-[18px] w-[18px] text-slate-400 transition-colors duration-150 group-hover:text-slate-600" />
                <span>{uiCopy.blogLabel}</span>
              </a>
            </nav>
          </footer>
        </motion.main>
      </div>

      <AdminPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onOpenBrandGuide={() => setIsBrandGuideOpen(true)}
        onOpenYoutubeStudio={() => setIsYoutubeStudioOpen(true)}
      />

      <BrandGuideModal
        isOpen={isBrandGuideOpen}
        onClose={() => setIsBrandGuideOpen(false)}
      />

      <YouTubeStudioModal
        isOpen={isYoutubeStudioOpen}
        onClose={() => setIsYoutubeStudioOpen(false)}
      />
    </MotionConfig>
  );
}
