import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  CheckSquare,
  Copy,
  Download,
  FileText,
  Image as ImageIcon,
  LayoutTemplate,
  RotateCcw,
  Square,
  UserCircle2,
  X,
} from 'lucide-react';
import {
  downloadCanvasAsPng,
  type MascotVariant,
} from '../utils/canvasCharacters';
import {
  PROFILE_BG_MAP,
  renderYoutubeBanner,
  renderYoutubeProfile,
  renderYoutubeThumbnail,
  type BannerConfig,
  type BannerMascotLayout,
  type BannerThemeId,
  type ProfileConfig,
  type ThumbnailConfig,
  type ThumbnailThemeId,
} from '../utils/youtubeStudioCanvas';

interface YouTubeStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  embedded?: boolean;
}

type StudioTabId = 'banner' | 'profile' | 'copy' | 'thumbnail' | 'checklist';

const STUDIO_TABS: { id: StudioTabId; label: string; icon: typeof ImageIcon }[] = [
  { id: 'banner', label: '상단 배너', icon: ImageIcon },
  { id: 'profile', label: '프로필 · 워터마크', icon: UserCircle2 },
  { id: 'copy', label: '소개글 · 설정 템플릿', icon: FileText },
  { id: 'thumbnail', label: '첫 영상 썸네일', icon: LayoutTemplate },
  { id: 'checklist', label: '개설 체크리스트', icon: CheckSquare },
];

const PROFILE_SWATCH_CLASSES: Record<ProfileConfig['bgId'], string> = {
  cream: 'bg-[#FDF7EC]',
  sky: 'bg-[#ECF5FF]',
  mint: 'bg-[#EBFBF4]',
  peach: 'bg-[#FFF2EB]',
  lavender: 'bg-[#F4F0FF]',
  white: 'bg-white',
  navy: 'bg-[#111B2E]',
};

const CHECKLIST_STORAGE_KEY = 'haebol_youtube_launch_checklist_v1';

const LAUNCH_CHECKLIST: {
  phase: string;
  items: { id: string; title: string; tip: string }[];
}[] = [
  {
    phase: '1단계 · 채널 기본 세팅',
    items: [
      {
        id: 'brand-account',
        title: 'YouTube 브랜드 계정 생성',
        tip: '개인 계정이 아닌 브랜드 계정으로 개설하면 추후 관리자 추가 및 채널 관리가 수월합니다.',
      },
      {
        id: 'handle-claim',
        title: '채널명(해볼클래스) 및 핸들(@haebolclass) 설정',
        tip: '기억하기 쉽고 haebol.com 도메인과 통일되는 영문 핸들을 먼저 선점하세요.',
      },
      {
        id: 'upload-profile',
        title: '프로필 이미지(800×800) 업로드',
        tip: '원형으로 잘리므로 중앙 여백이 충분한 해볼만두/J-man 이미지를 등록합니다.',
      },
      {
        id: 'upload-banner',
        title: '상단 배너 이미지(2560×1440) 업로드',
        tip: '모바일 안전영역(1546×423) 안에 채널명과 핵심 슬로건이 깔끔하게 들어가야 합니다.',
      },
      {
        id: 'channel-desc-links',
        title: '채널 소개글 및 외부 링크(haebol.com · 네이버 블로그) 등록',
        tip: 'YouTube 스튜디오 → 맞춤설정 → 프로필에서 링크를 추가하면 배너/정보란에 바로 노출됩니다.',
      },
    ],
  },
  {
    phase: '2단계 · 스튜디오 필수 설정',
    items: [
      {
        id: 'phone-verify',
        title: '중급 기능 활성화 (전화번호 인증)',
        tip: '인증해야 15분 이상 영상 업로드 및 맞춤 썸네일 등록 기능이 열립니다.',
      },
      {
        id: 'video-watermark',
        title: '동영상 워터마크(150×150) 등록',
        tip: '맞춤설정 → 브랜딩에서 ‘전체 동영상’으로 설정하면 구독 유도 버튼 역할을 합니다.',
      },
      {
        id: 'channel-keywords',
        title: '채널 키워드(태그) 및 국가(대한민국) 설정',
        tip: '스튜디오 → 설정 → 채널 → 기본 정보에 추천 키워드를 붙여넣으세요.',
      },
      {
        id: 'upload-defaults',
        title: '업로드 기본값(영상 설명란 템플릿) 저장',
        tip: '매 영상마다 haebol.com 링크와 블로그 주소, 해시태그가 자동으로 들어가게 세팅합니다.',
      },
      {
        id: 'playlists',
        title: '기본 재생목록 4개 생성',
        tip: '해볼한국어 · 해볼수학 · J-man한글 · J-man수학 재생목록을 미리 만들어두면 체계적입니다.',
      },
    ],
  },
  {
    phase: '3단계 · 첫 영상 & 허브 연결',
    items: [
      {
        id: 'first-video',
        title: '채널 소개 또는 첫 수업 영상 업로드 + 맞춤 썸네일 적용',
        tip: '1~2분 분량의 가벼운 첫 영상과 고정 댓글로 초기 시청자와의 대화를 시작하세요.',
      },
      {
        id: 'connect-hub',
        title: 'haebol.com 하단 유튜브 링크 & 네이버 블로그 상호 연결',
        tip: '개설 완료된 채널 URL을 블로그와 통합 허브에 연결해 유입 경로를 완성합니다.',
      },
    ],
  },
];

const THUMBNAIL_PRESETS: { label: string; config: ThumbnailConfig }[] = [
  {
    label: '해볼한국어 첫 수업',
    config: {
      seriesTag: '해볼한국어 EP.01',
      headline: '처음 배우는\n필수 교실 한국어',
      subline: '다국어 학습자를 위한 쉬운 한국어 첫걸음',
      theme: 'sky',
      mascot: 'manduWarm',
      badgeText: '무료 학습자료',
    },
  },
  {
    label: '해볼수학 연산',
    config: {
      seriesTag: '해볼수학 기초연산',
      headline: '잊을 틈 없는\n매일 5분 누적연산',
      subline: '기초학력 탄탄하게 잡는 하루 루틴',
      theme: 'mint',
      mascot: 'manduWhite',
      badgeText: '초등 기초',
    },
  },
  {
    label: 'J-man한글 시뮬레이션',
    config: {
      seriesTag: 'J-man한글',
      headline: '캐릭터와 함께하는\n한글 학습 시뮬레이션',
      subline: 'J-man과 재미있게 익히는 자음·모음',
      theme: 'cream',
      mascot: 'jollaPink',
      badgeText: '캐릭터 한글',
    },
  },
  {
    label: 'J-man수학 포카',
    config: {
      seriesTag: 'J-man수학',
      headline: '수학 개념 포카\n어디까지 모았니?',
      subline: '카드로 외우는 핵심 개념 정리',
      theme: 'lavender',
      mascot: 'jollaPurple',
      badgeText: '개념 포카',
    },
  },
];

export function YouTubeStudioModal({
  isOpen,
  onClose,
  embedded = false,
}: YouTubeStudioModalProps) {
  const [activeTab, setActiveTab] = useState<StudioTabId>('banner');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // 1. Banner State
  const [bannerConfig, setBannerConfig] = useState<BannerConfig>({
    channelName: '해볼클래스',
    tagline: '한글부터 수학까지, 재미있게 배우는 교육 콘텐츠',
    subInfo: '해볼한국어 · 해볼수학 · J-man한글 · J-man수학  |  haebol.com',
    theme: 'pastel',
    mascotLayout: 'both',
    showMoon: true,
  });
  const [showSafeGuides, setShowSafeGuides] = useState(true);
  const bannerCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 2. Profile & Watermark State
  const [profileConfig, setProfileConfig] = useState<ProfileConfig>({
    subject: 'manduWarm',
    bgId: 'cream',
    labelText: 'HAEBOL',
    scale: 0.92,
  });
  const profileCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 3. Channel Copy & Metadata State
  const [copyMeta, setCopyMeta] = useState({
    channelName: '해볼클래스',
    handle: '@haebolclass',
    audience: '외국인·다문화 학습자, 초등 기초학력 학생 및 학부모·선생님',
    schedule: '매주 화·금요일 새로운 교육 영상 업로드',
    email: 'contact@haebol.com',
    blogUrl: 'https://blog.naver.com/do_mandu',
    hubUrl: 'https://haebol.com',
    tone: 'friendly' as 'friendly' | 'official' | 'short',
  });

  // 4. Thumbnail State
  const [thumbConfig, setThumbConfig] = useState<ThumbnailConfig>(
    THUMBNAIL_PRESETS[0].config
  );
  const thumbCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 5. Launch Checklist State (persisted to localStorage)
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota/privacy mode errors
    }
  }, [checkedIds]);

  // Escape key close
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Live render Banner Canvas
  useEffect(() => {
    if (!isOpen || activeTab !== 'banner') return;
    const draw = () => {
      if (!bannerCanvasRef.current) return;
      renderYoutubeBanner(bannerCanvasRef.current, bannerConfig, showSafeGuides);
    };
    const raf = window.requestAnimationFrame(draw);
    if ('fonts' in document) {
      document.fonts.ready.then(draw).catch(() => {});
    }
    return () => window.cancelAnimationFrame(raf);
  }, [isOpen, activeTab, bannerConfig, showSafeGuides]);

  // Live render Profile Canvas
  useEffect(() => {
    if (!isOpen || activeTab !== 'profile') return;
    const draw = () => {
      if (!profileCanvasRef.current) return;
      renderYoutubeProfile(profileCanvasRef.current, profileConfig, 800);
    };
    const raf = window.requestAnimationFrame(draw);
    if ('fonts' in document) {
      document.fonts.ready.then(draw).catch(() => {});
    }
    return () => window.cancelAnimationFrame(raf);
  }, [isOpen, activeTab, profileConfig]);

  // Live render Thumbnail Canvas
  useEffect(() => {
    if (!isOpen || activeTab !== 'thumbnail') return;
    const draw = () => {
      if (!thumbCanvasRef.current) return;
      renderYoutubeThumbnail(thumbCanvasRef.current, thumbConfig);
    };
    const raf = window.requestAnimationFrame(draw);
    if ('fonts' in document) {
      document.fonts.ready.then(draw).catch(() => {});
    }
    return () => window.cancelAnimationFrame(raf);
  }, [isOpen, activeTab, thumbConfig]);

  // Dynamic Copy Templates
  const generatedCopies = useMemo(() => {
    const { channelName, handle, audience, schedule, email, blogUrl, hubUrl, tone } =
      copyMeta;

    let channelDescription = '';
    if (tone === 'friendly') {
      channelDescription = `안녕하세요! 배우고, 만들고, 성장하는 교육 콘텐츠 채널 [${channelName}]입니다. 🌙

한국어를 처음 배우는 외국인·다문화 학습자부터 기초 연산과 한글을 탄탄히 다지고 싶은 학생들까지, 현장에서 바로 쓸 수 있는 쉽고 재미있는 수업 영상을 만들고 있어요.

✨ 이런 콘텐츠를 함께해요
• 해볼한국어 — 다국어로 배우는 쉬운 한글 & 필수 교실 한국어
• 해볼수학 — 잊을 틈 없는 누적연산
• J-man한글 — 캐릭터와 함께하는 한글 학습 시뮬레이션
• J-man수학 — 카드로 모으는 재미있는 수학 개념 포카

📅 업로드 안내
${schedule}

🔗 해볼(HAEBOL) 바로가기
• 통합 허브: ${hubUrl}
• 제작 기록 블로그(해볼의 기록생활): ${blogUrl}

📩 협업 및 교육자료 문의: ${email}`;
    } else if (tone === 'official') {
      channelDescription = `HAEBOL | ${channelName} (${handle})
배우고, 만들고, 성장하는 현장 밀착형 교육 콘텐츠 채널입니다.

■ 주요 대상
${audience}

■ 콘텐츠 구성
- 해볼한국어: 다국어 한국어 학습 및 교실 한국어 · 교과학습 기초
- 해볼수학: 기초학력 향상을 위한 매일 누적연산 학습
- J-man한글 / J-man수학: 캐릭터 기반 한글 시뮬레이션 및 수학 개념 포카

■ 운영 일정
${schedule}

■ 공식 채널
- 통합 허브: ${hubUrl}
- 해볼의 기록생활(블로그): ${blogUrl}
- 문의: ${email}`;
    } else {
      channelDescription = `🌙 ${channelName} | 한글부터 수학까지, 재미있게 배우는 교육 콘텐츠

기초학력·초등 한국어 강사의 현장 경험을 담아, 외국인·다문화 학습자와 학생들을 위한 쉽고 체계적인 학습 영상을 만듭니다.

• 통합 허브: ${hubUrl}
• 제작 기록: ${blogUrl}
• 문의: ${email}`;
    }

    const keywords =
      '해볼, HAEBOL, 해볼클래스, 해볼한국어, 해볼수학, J-man한글, J-man수학, J-man, 다문화 한국어, 외국인 한국어, 초등 한국어, 교실 한국어, 기초학력, 초등 연산, 한글 공부, 수학 개념, 교육 콘텐츠';

    const uploadDefaultTemplate = `🌙 배우고, 만들고, 성장하는 교육 콘텐츠 — ${channelName}

오늘 영상에서는 [여기에 오늘 수업 핵심 주제를 1~2줄로 적어주세요] 내용을 함께 배워봅니다.

⏱️ 타임스탬프
00:00 인트로 및 오늘의 학습 목표
00:30 핵심 개념 익히기
02:00 함께 연습해 보기
04:00 오늘의 정리

🔗 해볼(HAEBOL) 학습 허브 & 자료
• 통합 허브: ${hubUrl}
• 해볼한국어: https://ko.haebol.com
• 해볼의 기록생활(제작 기록 블로그): ${blogUrl}

📩 문의: ${email}

#해볼 #해볼클래스 #HAEBOL #해볼한국어 #해볼수학 #Jman한글 #Jman수학 #기초학력`;

    const pinnedComment = `안녕하세요! ${channelName}에 오신 것을 환영합니다 🌙
영상을 보며 궁금한 점이나 "이런 한글·수학 자료도 만들어주세요!" 하는 아이디어가 있다면 편하게 댓글로 남겨주세요.
함께 배우고 성장할 수 있도록 꼼꼼히 읽어보고 다음 콘텐츠에 반영하겠습니다!`;

    return {
      channelDescription,
      keywords,
      uploadDefaultTemplate,
      pinnedComment,
    };
  }, [copyMeta]);

  const handleCopyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Fallback copy
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    }
  };

  const handleDownloadBanner = () => {
    const offscreen = document.createElement('canvas');
    // Always export WITHOUT red/blue guide lines!
    renderYoutubeBanner(offscreen, bannerConfig, false);
    downloadCanvasAsPng(offscreen, 'haebol-youtube-banner-2560x1440.png');
  };

  const handleDownloadProfile = (size: 800 | 150) => {
    const offscreen = document.createElement('canvas');
    renderYoutubeProfile(offscreen, profileConfig, size);
    const filename =
      size === 800
        ? 'haebol-youtube-profile-800x800.png'
        : 'haebol-youtube-watermark-150x150.png';
    downloadCanvasAsPng(offscreen, filename);
  };

  const handleDownloadThumbnail = () => {
    const offscreen = document.createElement('canvas');
    renderYoutubeThumbnail(offscreen, thumbConfig);
    downloadCanvasAsPng(offscreen, 'haebol-youtube-thumbnail-1280x720.png');
  };

  const totalChecklistCount = LAUNCH_CHECKLIST.reduce(
    (sum, group) => sum + group.items.length,
    0
  );
  const completedCount = Object.values(checkedIds).filter(Boolean).length;

  const studioContent = (
    <>
      {!embedded && (
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200/80 bg-white px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <h2 className="truncate text-[16px] font-bold tracking-[-0.02em] text-slate-900 sm:text-[17px]">
              HAEBOL 유튜브 개설 스튜디오
            </h2>
            <p className="mt-0.5 hidden text-[12.5px] text-slate-500 sm:block">
              상단 배너 · 프로필 · 워터마크 · 소개글 · 첫 썸네일 · 체크리스트까지 한 번에 준비
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="스튜디오 닫기"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/20 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Studio Segmented Tabs */}
      <div className="shrink-0 overflow-x-auto border-b border-slate-200/80 bg-white px-4 py-2.5 sm:px-6">
              <div
                role="tablist"
                aria-label="유튜브 개설 도구 탭"
                className="inline-flex min-w-max items-center gap-1 rounded-xl bg-slate-100/90 p-1"
              >
                {STUDIO_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={[
                        'inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        active
                          ? 'bg-white text-slate-900 shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                          : 'text-slate-600 hover:text-slate-900',
                      ].join(' ')}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                      {tab.id === 'checklist' && (
                        <span className="ml-0.5 text-[11px] font-semibold tabular-nums text-slate-400">
                          {completedCount}/{totalChecklistCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Studio Content Body */}
            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
              {/* TAB 1: CHANNEL BANNER */}
              {activeTab === 'banner' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr]">
                  {/* Live Preview Stage */}
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-[13px] text-slate-500">
                        <span className="font-semibold text-slate-800">채널 상단 배너</span>
                        <span className="mx-1.5 text-slate-300">·</span>
                        <span className="tabular-nums">2560 × 1440 px</span>
                      </div>

                      <label className="inline-flex items-center gap-2 text-[12.5px] font-medium text-slate-600 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={showSafeGuides}
                          onChange={(e) => setShowSafeGuides(e.target.checked)}
                          className="h-3.5 w-3.5 rounded border-slate-300 accent-slate-900"
                        />
                        <span>안전 영역 가이드 보기 (저장 시 자동 제외)</span>
                      </label>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs">
                      <canvas
                        ref={bannerCanvasRef}
                        aria-label="유튜브 채널 배너 미리보기"
                        className="block aspect-video w-full rounded-xl bg-slate-100"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-[12.5px] text-slate-500">
                      <span>
                        빨간 점선(1546×423) 안의 요소는 모바일·태블릿·PC 어디서나 잘리지 않습니다.
                      </span>
                      <button
                        type="button"
                        onClick={handleDownloadBanner}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>배너 PNG 저장 (2560×1440)</span>
                      </button>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-slate-700">
                        채널명
                      </label>
                      <input
                        type="text"
                        value={bannerConfig.channelName}
                        onChange={(e) =>
                          setBannerConfig((prev) => ({
                            ...prev,
                            channelName: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-[14px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-semibold text-slate-700">
                        메인 슬로건
                      </label>
                      <input
                        type="text"
                        value={bannerConfig.tagline}
                        onChange={(e) =>
                          setBannerConfig((prev) => ({
                            ...prev,
                            tagline: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-[14px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-semibold text-slate-700">
                        하단 안내 문구 / 도메인
                      </label>
                      <input
                        type="text"
                        value={bannerConfig.subInfo}
                        onChange={(e) =>
                          setBannerConfig((prev) => ({
                            ...prev,
                            subInfo: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="block text-[12.5px] font-semibold text-slate-700">
                        배경 테마
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'pastel', label: '화이트 파스텔' },
                            { id: 'cream', label: '따뜻한 크림' },
                            { id: 'mint', label: '산뜻한 민트' },
                            { id: 'moonlight', label: '밤하늘 초승달' },
                          ] as { id: BannerThemeId; label: string }[]
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              setBannerConfig((prev) => ({
                                ...prev,
                                theme: item.id,
                              }))
                            }
                            className={[
                              'h-9 rounded-lg border px-3 text-[13px] font-medium transition-colors cursor-pointer',
                              bannerConfig.theme === item.id
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                            ].join(' ')}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[12.5px] font-semibold text-slate-700">
                        캐릭터 배치
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'both', label: '해볼만두 + J-man' },
                            { id: 'mandu', label: '해볼만두 듀오' },
                            { id: 'jollaman', label: 'J-man 듀오' },
                            { id: 'minimal', label: '텍스트 미니멀' },
                          ] as { id: BannerMascotLayout; label: string }[]
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              setBannerConfig((prev) => ({
                                ...prev,
                                mascotLayout: item.id,
                              }))
                            }
                            className={[
                              'h-9 rounded-lg border px-3 text-[12.5px] font-medium transition-colors cursor-pointer',
                              bannerConfig.mascotLayout === item.id
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                            ].join(' ')}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="mt-1 inline-flex items-center gap-2 text-[13px] font-medium text-slate-700 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={bannerConfig.showMoon}
                        onChange={(e) =>
                          setBannerConfig((prev) => ({
                            ...prev,
                            showMoon: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 rounded border-slate-300 accent-slate-900"
                      />
                      <span>채널명 옆 초승달 심볼 표시</span>
                    </label>
                  </div>
                </div>
              )}

              {/* TAB 2: PROFILE & WATERMARK */}
              {activeTab === 'profile' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
                  {/* Preview Stage */}
                  <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200/80 bg-white p-6">
                    <div className="flex w-full items-center justify-between text-[13px] text-slate-500">
                      <span className="font-semibold text-slate-800">
                        원형 크롭 미리보기 (YouTube 표시 기준)
                      </span>
                      <span className="tabular-nums">800 × 800 / 150 × 150</span>
                    </div>

                    {/* Circular crop preview + small comment-size preview */}
                    <div className="flex flex-col items-center gap-5 py-2">
                      <div className="relative h-60 w-60 overflow-hidden rounded-full border-4 border-slate-100 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.22)] sm:h-64 sm:w-64">
                        <canvas
                          ref={profileCanvasRef}
                          aria-label="유튜브 프로필 이미지 미리보기"
                          className="block h-full w-full"
                        />
                      </div>

                      <div className="flex items-center gap-4 text-[12.5px] text-slate-500">
                        <span>정사각형 파일로 저장되며 유튜브에서 원형으로 표시됩니다.</span>
                      </div>
                    </div>

                    <div className="flex w-full flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => handleDownloadProfile(800)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>프로필 PNG 저장 (800×800)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadProfile(150)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-[13px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>영상 워터마크 저장 (150×150)</span>
                      </button>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-5">
                    <div>
                      <span className="block text-[12.5px] font-semibold text-slate-700">
                        메인 캐릭터 / 심볼
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'manduWarm', label: '해볼만두 (따뜻한 해)' },
                            { id: 'manduWhite', label: '해볼만두 (화이트)' },
                            { id: 'jollaPink', label: 'J-man (분홍 신발)' },
                            { id: 'jollaPurple', label: 'J-man (보라 신발)' },
                            { id: 'duo', label: '만두 & J-man 함께' },
                            { id: 'monogram', label: 'HAEBOL 달 모노그램' },
                          ] as { id: ProfileConfig['subject']; label: string }[]
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              setProfileConfig((prev) => ({
                                ...prev,
                                subject: item.id,
                              }))
                            }
                            className={[
                              'h-9 rounded-lg border px-3 text-[12.5px] font-medium transition-colors cursor-pointer',
                              profileConfig.subject === item.id
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                            ].join(' ')}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[12.5px] font-semibold text-slate-700">
                        배경 컬러
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {(
                          Object.keys(PROFILE_BG_MAP) as ProfileConfig['bgId'][]
                        ).map((bgKey) => {
                          const info = PROFILE_BG_MAP[bgKey];
                          const selected = profileConfig.bgId === bgKey;
                          return (
                            <button
                              key={bgKey}
                              type="button"
                              onClick={() =>
                                setProfileConfig((prev) => ({
                                  ...prev,
                                  bgId: bgKey,
                                }))
                              }
                              className={[
                                'inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-[12.5px] font-medium transition-colors cursor-pointer',
                                selected
                                  ? 'border-slate-900 bg-slate-900 text-white'
                                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                              ].join(' ')}
                            >
                              <span
                                className={[
                                  'h-3.5 w-3.5 rounded-full border border-slate-300/80',
                                  PROFILE_SWATCH_CLASSES[bgKey],
                                ].join(' ')}
                              />
                              <span>{info.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12.5px] font-semibold text-slate-700">
                        하단 텍스트 (비워두면 캐릭터만 중앙 배치)
                      </label>
                      <input
                        type="text"
                        value={profileConfig.labelText}
                        onChange={(e) =>
                          setProfileConfig((prev) => ({
                            ...prev,
                            labelText: e.target.value,
                          }))
                        }
                        placeholder="예: HAEBOL 또는 해볼"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-[14px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[12.5px]">
                        <label
                          htmlFor="profile-scale-slider"
                          className="font-semibold text-slate-700"
                        >
                          캐릭터 크기
                        </label>
                        <span className="font-medium tabular-nums text-slate-500">
                          {Math.round(profileConfig.scale * 100)}%
                        </span>
                      </div>
                      <input
                        id="profile-scale-slider"
                        type="range"
                        min={0.7}
                        max={1.15}
                        step={0.01}
                        value={profileConfig.scale}
                        onChange={(e) =>
                          setProfileConfig((prev) => ({
                            ...prev,
                            scale: Number(e.target.value),
                          }))
                        }
                        className="mt-2 w-full accent-slate-900 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: CHANNEL COPY & STUDIO TEMPLATES */}
              {activeTab === 'copy' && (
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[0.9fr_1.35fr]">
                  {/* Editable Basic Info */}
                  <div className="flex flex-col gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5">
                    <h3 className="text-[14px] font-bold text-slate-900">
                      채널 기본 정보 입력
                    </h3>
                    <p className="text-[12.5px] text-slate-500">
                      아래 항목을 수정하면 오른쪽 소개글과 템플릿이 실시간으로 반영됩니다.
                    </p>

                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700">
                        채널명
                      </label>
                      <input
                        type="text"
                        value={copyMeta.channelName}
                        onChange={(e) =>
                          setCopyMeta((p) => ({ ...p, channelName: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700">
                        추천 핸들 (@)
                      </label>
                      <input
                        type="text"
                        value={copyMeta.handle}
                        onChange={(e) =>
                          setCopyMeta((p) => ({ ...p, handle: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700">
                        업로드 주기 안내
                      </label>
                      <input
                        type="text"
                        value={copyMeta.schedule}
                        onChange={(e) =>
                          setCopyMeta((p) => ({ ...p, schedule: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700">
                        문의 이메일
                      </label>
                      <input
                        type="email"
                        value={copyMeta.email}
                        onChange={(e) =>
                          setCopyMeta((p) => ({ ...p, email: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="block text-[12px] font-semibold text-slate-700">
                        소개글 톤 선택
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { id: 'friendly', label: '친근한 쌤' },
                            { id: 'official', label: '공식 브랜드' },
                            { id: 'short', label: '짧은 요약' },
                          ] as const
                        ).map((tone) => (
                          <button
                            key={tone.id}
                            type="button"
                            onClick={() =>
                              setCopyMeta((p) => ({ ...p, tone: tone.id }))
                            }
                            className={[
                              'h-8 rounded-lg border text-[12px] font-medium transition-colors cursor-pointer',
                              copyMeta.tone === tone.id
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                            ].join(' ')}
                          >
                            {tone.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Copyable Cards */}
                  <div className="flex flex-col gap-4">
                    {/* 1. Channel Description */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-[13.5px] font-bold text-slate-900">
                          채널 소개글 (유튜브 정보란)
                          <span className="ml-2 text-[12px] font-normal tabular-nums text-slate-400">
                            {generatedCopies.channelDescription.length} / 1,000자
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText('desc', generatedCopies.channelDescription)
                          }
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedKey === 'desc' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span className="text-emerald-700">복사됨</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>복사하기</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-3 max-h-52 overflow-y-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-3.5 font-sans text-[13px] leading-relaxed text-slate-700">
                        {generatedCopies.channelDescription}
                      </pre>
                    </div>

                    {/* 2. Channel Keywords */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-[13.5px] font-bold text-slate-900">
                          채널 키워드 (스튜디오 → 설정 → 채널 → 기본 정보)
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText('keywords', generatedCopies.keywords)
                          }
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedKey === 'keywords' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span className="text-emerald-700">복사됨</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>복사하기</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-2.5 rounded-xl bg-slate-50 p-3 text-[13px] leading-relaxed text-slate-700">
                        {generatedCopies.keywords}
                      </p>
                    </div>

                    {/* 3. Upload Default Description */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-[13.5px] font-bold text-slate-900">
                          업로드 기본값 (영상 설명란 템플릿)
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              'uploadDefault',
                              generatedCopies.uploadDefaultTemplate
                            )
                          }
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedKey === 'uploadDefault' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span className="text-emerald-700">복사됨</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>복사하기</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-2.5 max-h-44 overflow-y-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-3.5 font-sans text-[13px] leading-relaxed text-slate-700">
                        {generatedCopies.uploadDefaultTemplate}
                      </pre>
                    </div>

                    {/* 4. First Pinned Comment */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-[13.5px] font-bold text-slate-900">
                          첫 영상 고정 댓글 템플릿
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText('pinned', generatedCopies.pinnedComment)
                          }
                          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[12px] font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedKey === 'pinned' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span className="text-emerald-700">복사됨</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>복사하기</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-2.5 whitespace-pre-wrap rounded-xl bg-slate-50 p-3.5 font-sans text-[13px] leading-relaxed text-slate-700">
                        {generatedCopies.pinnedComment}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: FIRST VIDEO THUMBNAIL */}
              {activeTab === 'thumbnail' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
                  {/* Preview */}
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-[13px] text-slate-500">
                        <span className="font-semibold text-slate-800">영상 썸네일</span>
                        <span className="mx-1.5 text-slate-300">·</span>
                        <span className="tabular-nums">1280 × 720 px (16:9)</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {THUMBNAIL_PRESETS.map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => setThumbConfig(preset.config)}
                            className="h-7 rounded-md border border-slate-200 bg-white px-2.5 text-[11.5px] font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-xs">
                      <canvas
                        ref={thumbCanvasRef}
                        aria-label="유튜브 썸네일 미리보기"
                        className="block aspect-video w-full rounded-xl bg-slate-100"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-[12.5px] text-slate-500">
                      <span>시리즈별로 통일된 HAEBOL 썸네일 포맷을 바로 저장하세요.</span>
                      <button
                        type="button"
                        onClick={handleDownloadThumbnail}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>썸네일 PNG 저장 (1280×720)</span>
                      </button>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[12px] font-semibold text-slate-700">
                          시리즈 라벨
                        </label>
                        <input
                          type="text"
                          value={thumbConfig.seriesTag}
                          onChange={(e) =>
                            setThumbConfig((p) => ({ ...p, seriesTag: e.target.value }))
                          }
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-slate-700">
                          우측 상단 포인트
                        </label>
                        <input
                          type="text"
                          value={thumbConfig.badgeText}
                          onChange={(e) =>
                            setThumbConfig((p) => ({ ...p, badgeText: e.target.value }))
                          }
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700">
                        메인 제목 (줄바꿈 지원)
                      </label>
                      <textarea
                        rows={2}
                        value={thumbConfig.headline}
                        onChange={(e) =>
                          setThumbConfig((p) => ({ ...p, headline: e.target.value }))
                        }
                        className="mt-1 w-full resize-none rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-[14px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[12px] font-semibold text-slate-700">
                        보조 설명
                      </label>
                      <input
                        type="text"
                        value={thumbConfig.subline}
                        onChange={(e) =>
                          setThumbConfig((p) => ({ ...p, subline: e.target.value }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-[13.5px] text-slate-900 focus:border-slate-400 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <span className="block text-[12px] font-semibold text-slate-700">
                        컬러 테마
                      </span>
                      <div className="mt-1.5 grid grid-cols-5 gap-1.5">
                        {(
                          [
                            { id: 'sky', label: '스카이' },
                            { id: 'cream', label: '크림' },
                            { id: 'mint', label: '민트' },
                            { id: 'lavender', label: '라벤더' },
                            { id: 'navy', label: '네이비' },
                          ] as { id: ThumbnailThemeId; label: string }[]
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              setThumbConfig((p) => ({ ...p, theme: item.id }))
                            }
                            className={[
                              'h-8 rounded-lg border text-[12px] font-medium transition-colors cursor-pointer',
                              thumbConfig.theme === item.id
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                            ].join(' ')}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[12px] font-semibold text-slate-700">
                        등장 캐릭터
                      </span>
                      <div className="mt-1.5 grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'manduWarm', label: '해볼만두 (따뜻한 해)' },
                            { id: 'manduWhite', label: '해볼만두 (화이트)' },
                            { id: 'jollaPink', label: 'J-man (분홍 신발)' },
                            { id: 'jollaPurple', label: 'J-man (보라 신발)' },
                          ] as { id: MascotVariant; label: string }[]
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() =>
                              setThumbConfig((p) => ({ ...p, mascot: item.id }))
                            }
                            className={[
                              'h-8 rounded-lg border text-[12px] font-medium transition-colors cursor-pointer',
                              thumbConfig.mascot === item.id
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                            ].join(' ')}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: YOUTUBE FIRST-TIME LAUNCH CHECKLIST */}
              {activeTab === 'checklist' && (
                <div className="mx-auto flex max-w-[760px] flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5">
                    <div>
                      <div className="text-[15px] font-bold text-slate-900">
                        유튜브 첫 개설 · 초기 운영 체크리스트
                      </div>
                      <p className="mt-1 text-[13px] text-slate-500">
                        체크 상태는 이 브라우저에 자동 저장됩니다.
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[14px] font-bold tabular-nums text-slate-900">
                        {completedCount} / {totalChecklistCount} 완료
                      </span>
                      {completedCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setCheckedIds({})}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[12px] font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>초기화</span>
                        </button>
                      )}
                    </div>

                    <progress
                      value={completedCount}
                      max={totalChecklistCount}
                      aria-label="유튜브 개설 체크리스트 진행률"
                      className="h-2 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-slate-900 [&::-moz-progress-bar]:bg-slate-900"
                    />
                  </div>

                  {LAUNCH_CHECKLIST.map((group) => (
                    <div
                      key={group.phase}
                      className="rounded-2xl border border-slate-200/80 bg-white p-5"
                    >
                      <h3 className="text-[14px] font-bold text-slate-900">
                        {group.phase}
                      </h3>
                      <div className="mt-3 divide-y divide-slate-100">
                        {group.items.map((item) => {
                          const checked = Boolean(checkedIds[item.id]);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() =>
                                setCheckedIds((prev) => ({
                                  ...prev,
                                  [item.id]: !prev[item.id],
                                }))
                              }
                              className="flex w-full items-start gap-3 py-3 text-left transition-colors hover:bg-slate-50/70 cursor-pointer"
                            >
                              {checked ? (
                                <CheckSquare
                                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Square
                                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-300"
                                  aria-hidden="true"
                                />
                              )}
                              <div>
                                <div
                                  className={[
                                    'text-[14px] font-semibold',
                                    checked
                                      ? 'text-slate-400 line-through'
                                      : 'text-slate-800',
                                  ].join(' ')}
                                >
                                  {item.title}
                                </div>
                                <p className="mt-0.5 text-[12.5px] leading-relaxed text-slate-500">
                                  {item.tip}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
    </>
  );

  if (embedded) {
    if (!isOpen) return null;
    return (
      <div className="flex h-full min-h-0 flex-1 flex-col bg-[#F8FAFC]">
        {studioContent}
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="HAEBOL 유튜브 개설 스튜디오"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-[3px] sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90dvh] w-full max-w-[1060px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] shadow-[0_28px_72px_-20px_rgba(15,23,42,0.34)]"
          >
            {studioContent}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
