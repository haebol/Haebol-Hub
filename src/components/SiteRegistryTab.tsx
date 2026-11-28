import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  ClipboardList,
  Copy,
  Globe,
  History,
  Lock,
  Palette,
  Plus,
  RotateCcw,
  Server,
  Trash2,
} from 'lucide-react';
import {
  INITIAL_SITE_REGISTRY,
  SITE_REGISTRY_STORAGE_KEY,
  SUBDOMAIN_AUDIT_PROMPT,
  SYNC_STATUS_META,
  formatRegistryAsMarkdown,
  loadSiteRegistry,
  saveSiteRegistry,
  type SiteColorTokens,
  type SiteRegistryState,
  type SiteSpecRecord,
  type SyncStatus,
} from '../data/siteRegistry';

const STATUS_OPTIONS: SyncStatus[] = ['done', 'in_progress', 'not_started', 'unknown'];

function isValidHex(value: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value.trim());
}

function EditableRow({
  label,
  value,
  placeholder,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (next: string) => void;
  multiline?: boolean;
}) {
  return (
    <div
      className={[
        'grid grid-cols-1 gap-1 border-b border-slate-100 py-2.5 last:border-b-0 sm:grid-cols-[164px_1fr] sm:gap-3',
        multiline ? 'sm:items-start' : 'sm:items-center',
      ].join(' ')}
    >
      <label
        className={[
          'text-[12.5px] font-semibold text-slate-600',
          multiline ? 'sm:pt-1.5' : '',
        ].join(' ')}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full resize-y rounded-lg border border-transparent bg-slate-50/80 px-3 py-2 text-[12.5px] leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-200 focus:border-slate-400 focus:bg-white focus:outline-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-transparent bg-slate-50/80 px-3 py-1.5 text-[13px] text-slate-900 placeholder:text-slate-400 transition-colors hover:border-slate-200 focus:border-slate-400 focus:bg-white focus:outline-none"
        />
      )}
    </div>
  );
}

function ColorSwatchField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
}) {
  const validHex = isValidHex(value);
  return (
    <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3">
      <span className="text-[12px] font-semibold text-slate-600">{label}</span>
      <div className="flex items-center gap-2">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0 rounded-md border border-slate-200"
          aria-hidden="true"
        >
          <rect
            width="24"
            height="24"
            fill={validHex ? value.trim() : '#FFFFFF'}
          />
          {!validHex && (
            <path d="M4 20L20 4" stroke="#E2E8F0" strokeWidth="1.5" />
          )}
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#HEX 미입력"
          className="min-w-0 flex-1 rounded-md border border-slate-200/80 bg-white px-2.5 py-1 font-mono text-[12.5px] text-slate-800 placeholder:font-sans placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
        />
      </div>
    </div>
  );
}

export function SiteRegistryTab() {
  const [registry, setRegistry] = useState<SiteRegistryState>(() => loadSiteRegistry());
  const [selectedSiteId, setSelectedSiteId] = useState<string>('hub');
  const [copiedTarget, setCopiedTarget] = useState<'spec' | 'prompt' | null>(null);

  const [logSite, setLogSite] = useState('HAEBOL 허브');
  const [logSummary, setLogSummary] = useState('');

  useEffect(() => {
    saveSiteRegistry(registry);
  }, [registry]);

  const activeSite =
    registry.sites.find((s) => s.id === selectedSiteId) ?? registry.sites[0];

  const updateSiteField = <K extends keyof SiteSpecRecord>(
    field: K,
    value: SiteSpecRecord[K]
  ) => {
    setRegistry((prev) => ({
      ...prev,
      sites: prev.sites.map((site) =>
        site.id === activeSite.id ? { ...site, [field]: value } : site
      ),
    }));
  };

  const updateColorField = (key: keyof SiteColorTokens, value: string) => {
    setRegistry((prev) => ({
      ...prev,
      sites: prev.sites.map((site) =>
        site.id === activeSite.id
          ? { ...site, colors: { ...site.colors, [key]: value } }
          : site
      ),
    }));
  };

  const handleAddLog = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = logSummary.trim();
    if (!cleaned) return;
    const today = new Date().toISOString().slice(0, 10);
    setRegistry((prev) => ({
      ...prev,
      logs: [
        {
          id: `log-${Date.now()}`,
          date: today,
          site: logSite,
          summary: cleaned,
        },
        ...prev.logs,
      ],
    }));
    setLogSummary('');
  };

  const handleDeleteLog = (id: string) => {
    setRegistry((prev) => ({
      ...prev,
      logs: prev.logs.filter((item) => item.id !== id),
    }));
  };

  const copyText = async (target: 'spec' | 'prompt', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((prev) => (prev === target ? null : prev));
      }, 1800);
    } catch {
      // Ignore restricted clipboard environments
    }
  };

  const handleReset = () => {
    try {
      window.localStorage.removeItem(SITE_REGISTRY_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setRegistry(INITIAL_SITE_REGISTRY);
  };

  return (
    <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-5 pb-10">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3">
        <p className="text-[12.5px] leading-snug text-slate-500">
          실무 웹개발·유지보수에 꼭 필요한 항목만 추린 최종 명세표입니다. 칸을 클릭해 수정하면 자동 저장됩니다.
        </p>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => copyText('prompt', SUBDOMAIN_AUDIT_PROMPT)}
            className="inline-flex h-8.5 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-[12px] font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-950 whitespace-nowrap cursor-pointer"
          >
            {copiedTarget === 'prompt' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>프롬프트 복사됨</span>
              </>
            ) : (
              <>
                <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                <span>하위웹 정보요청 프롬 복사</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => copyText('spec', formatRegistryAsMarkdown(registry))}
            className="inline-flex h-8.5 items-center gap-1.5 rounded-lg bg-slate-900 px-3 text-[12px] font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
          >
            {copiedTarget === 'spec' ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>명세 복사됨</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>전체 명세 복사</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="초기값 복원"
            className="inline-flex h-8.5 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[12px] font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>초기화</span>
          </button>
        </div>
      </div>

      {/* Site selector tabs */}
      <div className="flex flex-wrap gap-1.5">
        {registry.sites.map((site) => {
          const active = site.id === activeSite.id;
          return (
            <button
              key={site.id}
              type="button"
              onClick={() => setSelectedSiteId(site.id)}
              className={[
                'rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer',
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900',
              ].join(' ')}
            >
              {site.id === 'hub' ? 'HAEBOL 허브' : site.title}
            </button>
          );
        })}
      </div>

      {/* Top 2-column grid on desktop: Brand Basics + Color Tokens */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Section 1: 브랜드 · 기본정보 */}
        <section className="rounded-2xl border border-slate-200/85 bg-white p-5">
          <div className="mb-2 flex items-center gap-2">
            <Globe className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <h3 className="text-[14px] font-bold text-slate-900">
              1. 브랜드 · 기본정보
            </h3>
          </div>
          <div className="flex flex-col">
            <EditableRow
              label="웹 타이틀"
              value={activeSite.title}
              placeholder="브라우저 탭 · 메인 타이틀"
              onChange={(v) => updateSiteField('title', v)}
            />
            <EditableRow
              label="도메인"
              value={activeSite.domain}
              placeholder="예: math.haebol.com"
              onChange={(v) => updateSiteField('domain', v)}
            />
            <EditableRow
              label="한줄 설명 (허브용)"
              value={activeSite.shortDesc}
              placeholder="예: 다국어 한국어 학습"
              onChange={(v) => updateSiteField('shortDesc', v)}
            />
            <EditableRow
              label="대표 슬로건"
              value={activeSite.slogan}
              placeholder="예: 다국어로 배우는 쉬운 한국어"
              onChange={(v) => updateSiteField('slogan', v)}
            />
          </div>
        </section>

        {/* Section 2: 대표 컬러 시스템 */}
        <section className="rounded-2xl border border-slate-200/85 bg-white p-5">
          <div className="mb-3 flex items-center gap-2">
            <Palette className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <h3 className="text-[14px] font-bold text-slate-900">
              2. 대표 컬러 시스템 (HEX)
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ColorSwatchField
              label="제일 진한 색 (메인/텍스트)"
              value={activeSite.colors.primary}
              onChange={(v) => updateColorField('primary', v)}
            />
            <ColorSwatchField
              label="중간 톤 (보조/서브)"
              value={activeSite.colors.secondary}
              onChange={(v) => updateColorField('secondary', v)}
            />
            <ColorSwatchField
              label="바탕 색 (배경)"
              value={activeSite.colors.background}
              onChange={(v) => updateColorField('background', v)}
            />
            <ColorSwatchField
              label="강조 포인트 색"
              value={activeSite.colors.accent}
              onChange={(v) => updateColorField('accent', v)}
            />
          </div>
        </section>
      </div>

      {/* Section 3: 다국어 · 패밀리 도메인 연동 규격 */}
      <section className="rounded-2xl border border-slate-200/85 bg-white p-5">
        <div className="mb-2 flex items-center gap-2">
          <Globe className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <h3 className="text-[14px] font-bold text-slate-900">
            3. 다국어 · 패밀리 연동 규격
          </h3>
        </div>

        <EditableRow
          label="지원 언어 목록(코드)"
          value={activeSite.languages}
          placeholder="예: 8개 국어 (ko · en · vi · bn · zh · ru · ja · mn)"
          onChange={(v) => updateSiteField('languages', v)}
        />

        <div className="grid grid-cols-1 gap-2 border-b border-slate-100 py-3 sm:grid-cols-[164px_1fr] sm:items-center sm:gap-3">
          <span className="text-[12.5px] font-semibold text-slate-600">
            브라우저 언어 자동감지
          </span>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_OPTIONS.map((status) => {
              const selected = activeSite.browserSyncStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => updateSiteField('browserSyncStatus', status)}
                  className={[
                    'rounded-md border px-2.5 py-1 text-[12px] font-semibold transition-colors cursor-pointer',
                    selected
                      ? SYNC_STATUS_META[status].className
                      : 'border-slate-200 bg-white text-slate-400 hover:text-slate-700',
                  ].join(' ')}
                >
                  {SYNC_STATUS_META[status].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 border-b border-slate-100 py-3 sm:grid-cols-[164px_1fr] sm:items-center sm:gap-3">
          <span className="text-[12.5px] font-semibold text-slate-600">
            패밀리링크 언어자동연결
          </span>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_OPTIONS.map((status) => {
              const selected = activeSite.familyLangLinkStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => updateSiteField('familyLangLinkStatus', status)}
                  className={[
                    'rounded-md border px-2.5 py-1 text-[12px] font-semibold transition-colors cursor-pointer',
                    selected
                      ? SYNC_STATUS_META[status].className
                      : 'border-slate-200 bg-white text-slate-400 hover:text-slate-700',
                  ].join(' ')}
                >
                  {SYNC_STATUS_META[status].label}
                </button>
              );
            })}
          </div>
        </div>

        <EditableRow
          label="저장 키 · 쿠키 · 파라미터"
          value={activeSite.storageAndKeys}
          placeholder="예: 쿠키 haebol_lang (.haebol.com), ?lang=, localStorage 키"
          onChange={(v) => updateSiteField('storageAndKeys', v)}
          multiline
        />
        <EditableRow
          label="허브 복귀 · 링크 방식"
          value={activeSite.hubReturnPath}
          placeholder="예: 푸터 haebol.com 링크 (현재 탭 / 새 탭)"
          onChange={(v) => updateSiteField('hubReturnPath', v)}
          multiline
        />
      </section>

      {/* Section 4: 개발 · 아키텍처 · 배포 필수정보 */}
      <section className="rounded-2xl border border-slate-200/85 bg-white p-5">
        <div className="mb-2 flex items-center gap-2">
          <Server className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <h3 className="text-[14px] font-bold text-slate-900">
            4. 개발 · 아키텍처 · 운영 필수정보
          </h3>
        </div>
        <div className="flex flex-col">
          <EditableRow
            label="기술 스택 · 라우팅"
            value={activeSite.techAndRouting}
            placeholder="예: React 19 · Vite · Tailwind v4 · SPA / 단일 HTML"
            onChange={(v) => updateSiteField('techAndRouting', v)}
          />
          <EditableRow
            label="폰트 · 아이콘 라이브러리"
            value={activeSite.fontsAndIcons}
            placeholder="예: Pretendard · Noto Sans KR · lucide-react"
            onChange={(v) => updateSiteField('fontsAndIcons', v)}
            multiline
          />
          <EditableRow
            label="메타 · 파비콘 · OG 이미지"
            value={activeSite.metaAndOg}
            placeholder="파비콘, <title>, SNS 공유 썸네일(og:image) 적용 여부"
            onChange={(v) => updateSiteField('metaAndOg', v)}
            multiline
          />
          <EditableRow
            label="모바일 · 인쇄(A4/PDF)"
            value={activeSite.responsiveAndPrint}
            placeholder="모바일 반응형 점검 및 학습지/포카 @media print 대응 상태"
            onChange={(v) => updateSiteField('responsiveAndPrint', v)}
            multiline
          />
          <EditableRow
            label="외부 API · DB · 인증"
            value={activeSite.backendAndApi}
            placeholder="예: 순수 정적 프론트 / Firebase / TTS / Gemini API 유무"
            onChange={(v) => updateSiteField('backendAndApi', v)}
            multiline
          />
          <EditableRow
            label="GitHub · 호스팅 · DNS"
            value={activeSite.deployPipeline}
            placeholder="저장소 URL · Cloudflare Pages/Vercel · 연결 브랜치/CNAME"
            onChange={(v) => updateSiteField('deployPipeline', v)}
          />
          <EditableRow
            label="SEO · 방문자 분석"
            value={activeSite.seoAndAnalytics}
            placeholder="Google/Naver 서치콘솔 · GA4 / Cloudflare Analytics 여부"
            onChange={(v) => updateSiteField('seoAndAnalytics', v)}
          />
          <EditableRow
            label="핵심 메모 · 현재 과제"
            value={activeSite.notes}
            placeholder="리브랜딩 잔여 작업, 관리자 비번, 수정 시 주의사항 등"
            onChange={(v) => updateSiteField('notes', v)}
            multiline
          />
        </div>
      </section>

      {/* Section 5: 단원 해금 전략 & 출력(PDF·인쇄) 공개 규칙 */}
      <section className="rounded-2xl border border-slate-200/85 bg-white p-5">
        <div className="mb-2 flex items-center gap-2">
          <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <h3 className="text-[14px] font-bold text-slate-900">
            5. 단원 해금 전략 · 출력(PDF/인쇄) 공개 규칙
          </h3>
        </div>
        <div className="flex flex-col">
          <EditableRow
            label="단원 해금 · 공개 규칙"
            value={activeSite.unlockRule}
            placeholder="예: 완성 단원 순차 공개 / 블로그 연계 해금 / 미리보기 범위"
            onChange={(v) => updateSiteField('unlockRule', v)}
            multiline
          />
          <EditableRow
            label="PDF 저장 · 인쇄 범위"
            value={activeSite.pdfPrintPolicy}
            placeholder="예: 현재 페이지만 / 전체 묶음 저장·인쇄 / 골라담아 선택 인쇄 여부"
            onChange={(v) => updateSiteField('pdfPrintPolicy', v)}
            multiline
          />
        </div>
      </section>

      {/* Section 6: 웹사이트 변화 기록 (Change Log) */}
      <section className="rounded-2xl border border-slate-200/85 bg-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <History className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <h3 className="text-[14px] font-bold text-slate-900">
            6. 웹사이트 변화 기록 (요약 로그)
          </h3>
        </div>

        <form onSubmit={handleAddLog} className="mb-4 flex flex-col gap-2 sm:flex-row">
          <select
            value={logSite}
            onChange={(e) => setLogSite(e.target.value)}
            aria-label="대상 웹 선택"
            className="h-9.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-[13px] font-medium text-slate-700 focus:border-slate-400 focus:bg-white focus:outline-none sm:w-[144px]"
          >
            <option value="HAEBOL 허브">HAEBOL 허브</option>
            <option value="해볼한국어">해볼한국어</option>
            <option value="해볼수학">해볼수학</option>
            <option value="J-man한글">J-man한글</option>
            <option value="J-man수학">J-man수학</option>
            <option value="패밀리 공통">패밀리 공통</option>
          </select>
          <input
            type="text"
            value={logSummary}
            onChange={(e) => setLogSummary(e.target.value)}
            placeholder="변경 사항 한 줄 요약 (예: J-man수학 포카 워터마크 수정)"
            className="h-9.5 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-9.5 items-center justify-center gap-1 rounded-lg bg-slate-900 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>기록 추가</span>
          </button>
        </form>

        <div className="flex flex-col divide-y divide-slate-100">
          {registry.logs.map((entry) => (
            <div
              key={entry.id}
              className="group flex items-start justify-between gap-2 py-2.5"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11.5px] font-medium text-slate-400">
                    {entry.date}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11.5px] font-semibold text-slate-700">
                    {entry.site}
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-700">
                  {entry.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteLog(entry.id)}
                aria-label="기록 삭제"
                className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-rose-50 hover:text-rose-500 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
