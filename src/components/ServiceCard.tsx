import { ArrowUpRight } from 'lucide-react';
import { HUB_UI_COPY, buildSubdomainUrl, type HubLang } from '../data/i18n';
import type { HaebolService, PastelAccent, ServiceIconKey } from '../data/services';
import {
  HaebolManduWarm,
  HaebolManduWhite,
  JollaManPink,
  JollaManPurple,
} from './HaebolCharacters';

interface ServiceCardProps {
  service: HaebolService;
  lang: HubLang;
}

const ACCENT_STYLES: Record<
  PastelAccent,
  {
    cardHover: string;
    arrowHover: string;
  }
> = {
  sky: {
    cardHover: 'hover:border-[#BFDBFE] hover:bg-[#FCFEFF]',
    arrowHover: 'group-hover:text-[#2563EB]',
  },
  mint: {
    cardHover: 'hover:border-[#A7F3D0] hover:bg-[#FBFFFD]',
    arrowHover: 'group-hover:text-[#059669]',
  },
  peach: {
    cardHover: 'hover:border-[#FED7AA] hover:bg-[#FFFDFB]',
    arrowHover: 'group-hover:text-[#EA580C]',
  },
  lavender: {
    cardHover: 'hover:border-[#DDD6FE] hover:bg-[#FDFCFF]',
    arrowHover: 'group-hover:text-[#7C3AED]',
  },
};

function ServiceCharacter({ iconKey }: { iconKey: ServiceIconKey }) {
  switch (iconKey) {
    case 'korean':
      return <HaebolManduWarm className="h-7 w-auto shrink-0 sm:h-9" />;
    case 'math':
      return <HaebolManduWhite className="h-7 w-auto shrink-0 sm:h-9" />;
    case 'hangulSim':
      return <JollaManPink className="h-8 w-auto shrink-0 sm:h-9" />;
    case 'mathCard':
      return <JollaManPurple className="h-8 w-auto shrink-0 sm:h-9" />;
  }
}

export function ServiceCard({ service, lang }: ServiceCardProps) {
  const accent = ACCENT_STYLES[service.accent];
  const { title, description } = service.localized[lang];
  const uiCopy = HUB_UI_COPY[lang];
  const targetHref = buildSubdomainUrl(service.href, lang);
  const isCompactScript = lang === 'ko' || lang === 'zh' || lang === 'ja';

  return (
    <a
      href={targetHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} — ${description} (${uiCopy.opensInNewTabSuffix})`}
      className={[
        'group relative flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/85 bg-white px-3 py-3.5 sm:p-5',
        'transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out',
        'hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.12)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 focus-visible:ring-offset-2',
        'motion-reduce:transform-none',
        accent.cardHover,
      ].join(' ')}
    >
      {/* Top row: Character mascot + external link cue */}
      <div className="flex items-start justify-between gap-1.5 sm:gap-3">
        <div className="flex h-8 items-center transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transform-none sm:h-9">
          <ServiceCharacter iconKey={service.icon} />
        </div>

        <div className="flex items-center shrink-0">
          {service.comingSoon ? (
            <span className="inline-flex items-center rounded-md border border-slate-200/80 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium tracking-tight text-slate-500 whitespace-nowrap shrink-0 sm:px-2 sm:text-[11px]">
              {uiCopy.comingSoonLabel}
            </span>
          ) : (
            <ArrowUpRight
              className={[
                'h-3.5 w-3.5 text-slate-300 transition-[transform,color] duration-200 ease-out sm:h-4 sm:w-4',
                'group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                accent.arrowHover,
              ].join(' ')}
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      {/* Text block (single-line mobile-safe sizing across all 8 scripts) */}
      <div className="mt-2.5 min-w-0 sm:mt-3.5">
        <div className="flex items-center justify-between gap-1">
          <h2
            className={[
              'truncate whitespace-nowrap font-bold text-slate-900',
              isCompactScript
                ? 'text-[14.5px] tracking-[-0.03em] sm:text-[19px] sm:tracking-[-0.02em]'
                : 'text-[12.5px] tracking-[-0.035em] sm:text-[18.5px] sm:tracking-[-0.02em]',
            ].join(' ')}
          >
            {title}
          </h2>
          {service.comingSoon && (
            <ArrowUpRight
              className={[
                'hidden h-4 w-4 shrink-0 text-slate-300 opacity-0 transition-[opacity,transform,color] duration-200 ease-out sm:block',
                'group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                accent.arrowHover,
              ].join(' ')}
              aria-hidden="true"
            />
          )}
        </div>
        <p
          className={[
            'mt-1 truncate whitespace-nowrap leading-snug font-normal text-slate-500',
            isCompactScript
              ? 'text-[11.5px] tracking-[-0.02em] sm:text-[14.5px] sm:tracking-[-0.01em]'
              : 'text-[10.5px] tracking-[-0.025em] sm:text-[14px] sm:tracking-[-0.01em]',
          ].join(' ')}
        >
          {description}
        </p>
      </div>
    </a>
  );
}
