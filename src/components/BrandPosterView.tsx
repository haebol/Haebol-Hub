import { Download, Moon } from 'lucide-react';
import { downloadCanvasAsPng } from '../utils/canvasCharacters';
import { renderBrandPosterToCanvas } from '../utils/generateBrandPosterImage';
import { HaebolManduWarm, JollaManPink } from './HaebolCharacters';

interface BrandServiceEntry {
  name: string;
  tag: string;
  desc: string;
  cardClass: string;
  tagClass: string;
}

const BRAND_SERVICES: BrandServiceEntry[] = [
  {
    name: 'HAEBOL',
    tag: '통합 허브',
    desc: '다양한 교육 서비스와 콘텐츠를 연결하는 통합 허브',
    cardClass: 'border-slate-200/90 bg-slate-50/70',
    tagClass: 'text-slate-600',
  },
  {
    name: '해볼한국어',
    tag: '한국어 학습',
    desc: '다국어로 배우는 쉬운 한국어',
    cardClass: 'border-blue-100 bg-blue-50/50',
    tagClass: 'text-blue-600',
  },
  {
    name: '해볼수학',
    tag: '수학 학습',
    desc: '잊을 틈 없는 누적연산',
    cardClass: 'border-emerald-100 bg-emerald-50/50',
    tagClass: 'text-emerald-600',
  },
  {
    name: 'J-man한글',
    tag: '한글 콘텐츠',
    desc: '한글 학습 시뮬레이션',
    cardClass: 'border-orange-100 bg-orange-50/50',
    tagClass: 'text-orange-600',
  },
  {
    name: 'J-man수학',
    tag: '수학 포카',
    desc: '수학 포카, 어디까지 모아봤니?',
    cardClass: 'border-violet-100 bg-violet-50/50',
    tagClass: 'text-violet-600',
  },
  {
    name: '해볼클래스',
    tag: '유튜브',
    desc: '한글부터 수학까지, 재미있게 배우는 교육 콘텐츠',
    cardClass: 'border-rose-100 bg-rose-50/50',
    tagClass: 'text-rose-600',
  },
  {
    name: '해볼의 기록생활',
    tag: '블로그',
    desc: '배우고, 기록하고, 만들어나가는 일상',
    cardClass: 'border-green-100 bg-green-50/50',
    tagClass: 'text-green-600',
  },
];

const BRAND_DOMAINS = [
  { host: 'haebol.com', label: '통합 허브' },
  { host: 'ko.haebol.com', label: '해볼한국어' },
  { host: 'math.haebol.com', label: '해볼수학' },
  { host: 'jk.haebol.com', label: 'J-man한글' },
  { host: 'jm.haebol.com', label: 'J-man수학' },
];

const BRAND_ROLES = [
  {
    title: '해볼',
    text: '해볼은 체계적인 학습 시스템과 교육자료를 만든다.',
  },
  {
    title: 'J-man',
    text: 'J-man은 캐릭터를 중심으로 재미있는 학습 콘텐츠를 선보인다.',
  },
  {
    title: '해볼 유튜브',
    text: '해볼 유튜브는 해볼과 J-man의 교육 콘텐츠를 영상으로 확장한다.',
  },
  {
    title: '해볼의 기록생활',
    text: '해볼의 기록생활은 콘텐츠 제작 과정과 교육 경험을 기록하고 축적하는 공간이다.',
  },
];

const ORIGIN_PARAGRAPHS = [
  '한국어를 갑자기 배우게 된 외국인 및 다문화 학습자를 위한 자료를 만들기 시작.',
  '한글, 필수 교실 한국어 나아가 한국어로 교과학습을 해야 하는 학생을 위한 자료를 만들기 시작했다.',
  '기초학력 및 협력강사, 초등 한국어 강사의 경험을 살려, 현장 밀착형 쉽고 재미있는 교육자료를 만들어가는 중이다.',
];

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mb-3.5 flex items-center gap-2">
      <Moon
        className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400"
        aria-hidden="true"
      />
      <h2 className="text-[16px] font-bold tracking-[-0.02em] text-slate-900 sm:text-[17px]">
        {title}
      </h2>
    </div>
  );
}

export function BrandPosterView() {
  const handleDownloadPng = () => {
    const offscreen = document.createElement('canvas');
    renderBrandPosterToCanvas(offscreen);
    downloadCanvasAsPng(offscreen, 'haebol-brand-guide.png');
  };

  return (
    <div className="mx-auto w-full max-w-[920px] select-text pb-8">
      {/* Top helper bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-2.5">
        <p className="text-[12.5px] text-slate-500">
          모든 문구를 마우스·터치로 바로 드래그해 복사할 수 있습니다.
        </p>
        <button
          type="button"
          onClick={handleDownloadPng}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[12px] font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>PNG 이미지 저장</span>
        </button>
      </div>

      {/* Live, fully draggable & responsive Brand Poster Sheet */}
      <article className="rounded-3xl border border-slate-200/85 bg-white p-5 shadow-[0_14px_40px_-20px_rgba(15,23,42,0.1)] sm:p-9">
        {/* Header Banner */}
        <header className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/75 bg-[#FAFBFD] px-4 py-5 sm:px-8 sm:py-6">
          <HaebolManduWarm className="h-12 w-auto shrink-0 sm:h-16" />

          <div className="min-w-0 text-center">
            <h1 className="font-display text-[26px] font-extrabold tracking-[0.06em] text-slate-950 sm:text-[34px]">
              HAEBOL
            </h1>
            <p className="mt-1 text-[13px] font-medium text-slate-500 sm:text-[15px]">
              배우고, 만들고, 성장하는 교육 콘텐츠
            </p>
          </div>

          <JollaManPink className="h-12 w-auto shrink-0 sm:h-16" />
        </header>

        {/* 1. 전체 서비스 구성 */}
        <section className="mt-7 sm:mt-8">
          <SectionTitle title="전체 서비스 구성" />
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
            {BRAND_SERVICES.map((item) => (
              <div
                key={item.name}
                className={`rounded-2xl border px-4 py-3.5 ${item.cardClass}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[15px] font-bold text-slate-900">
                    {item.name}
                  </span>
                  <span className={`text-[12px] font-semibold ${item.tagClass}`}>
                    {item.tag}
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 도메인 구성 */}
        <section className="mt-7 sm:mt-8">
          <SectionTitle title="도메인 구성" />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {BRAND_DOMAINS.map((d) => (
              <div
                key={d.host}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5"
              >
                <span className="font-mono text-[13px] font-semibold text-slate-800">
                  {d.host}
                </span>
                <span className="text-[12.5px] font-medium text-slate-500">
                  {d.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 브랜드 역할 구분 */}
        <section className="mt-7 sm:mt-8">
          <SectionTitle title="브랜드 역할 구분" />
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white px-4">
            {BRAND_ROLES.map((role) => (
              <div
                key={role.title}
                className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[136px_1fr] sm:items-baseline sm:gap-3"
              >
                <span className="text-[13.5px] font-bold text-slate-900">
                  {role.title}
                </span>
                <p className="text-[13.5px] leading-relaxed text-slate-600">
                  {role.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 시작 배경 */}
        <section className="mt-7 sm:mt-8">
          <SectionTitle title="시작 배경" />
          <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-200/80 bg-[#FAFBFD] p-5 text-[13.5px] leading-relaxed text-slate-700 sm:p-6 sm:text-[14px]">
            {ORIGIN_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
