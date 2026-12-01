export type SyncStatus = 'done' | 'in_progress' | 'not_started' | 'unknown';

export interface SiteColorTokens {
  primary: string;
  secondary: string;
  background: string;
  accent: string;
}

export interface SiteSpecRecord {
  id: string;
  // 1. 브랜드 · 기본정보
  title: string;
  domain: string;
  shortDesc: string;
  slogan: string;
  // 2. 대표 컬러 시스템 (HEX)
  colors: SiteColorTokens;
  // 3. 다국어 · 패밀리 연동 규격
  languages: string;
  browserSyncStatus: SyncStatus;
  familyLangLinkStatus: SyncStatus;
  storageAndKeys: string;
  hubReturnPath: string;
  // 4. 개발 · 아키텍처 · 배포 필수정보
  techAndRouting: string;
  fontsAndIcons: string;
  metaAndOg: string;
  responsiveAndPrint: string;
  backendAndApi: string;
  deployPipeline: string;
  seoAndAnalytics: string;
  notes: string;
  // 5. 단원 해금 · PDF/인쇄 공개 규칙
  unlockRule: string;
  pdfPrintPolicy: string;
}

export interface SiteChangeLogEntry {
  id: string;
  date: string;
  site: string;
  summary: string;
}

export interface SiteRegistryState {
  sites: SiteSpecRecord[];
  logs: SiteChangeLogEntry[];
}

export const SITE_REGISTRY_STORAGE_KEY = 'haebol_site_registry_v3';

export const SYNC_STATUS_META: Record<
  SyncStatus,
  { label: string; className: string }
> = {
  done: {
    label: '적용 완료',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  in_progress: {
    label: '진행 중',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  not_started: {
    label: '미적용',
    className: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  unknown: {
    label: '미확인',
    className: 'bg-slate-100 text-slate-500 border-slate-200',
  },
};

export const INITIAL_SITE_REGISTRY: SiteRegistryState = {
  sites: [
    {
      id: 'hub',
      title: 'HAEBOL — 교육 콘텐츠 허브',
      domain: 'haebol.com',
      shortDesc: '4개 교육 서비스와 공식 채널을 연결하는 통합 허브',
      slogan: '오늘은 뭘 해볼까',
      colors: {
        primary: '#0F172A',
        secondary: '#64748B',
        background: '#F5F7FA',
        accent: '#E4BD4C',
      },
      languages: '8개 국어 (ko · en · vi · bn · zh · ru · ja · mn)',
      browserSyncStatus: 'done',
      familyLangLinkStatus: 'done',
      storageAndKeys:
        '쿠키: haebol_lang (Domain=.haebol.com) · URL: ?lang= · localStorage: haebol_hub_lang_v1, haebol_site_registry_v3',
      hubReturnPath: '루트 허브 페이지 (하위 카드 링크 ?lang= 자동 부착, target="_blank")',
      techAndRouting: 'React 19 · Vite · Tailwind CSS v4 · TypeScript · 단일 페이지(SPA)',
      fontsAndIcons:
        'Plus Jakarta Sans · Pretendard · Noto Sans KR/JP/SC/Bengali · lucide-react · 자체 SVG 캐릭터/국기',
      metaAndOg:
        '파비콘(/favicon.svg) 적용 · title/description/OG 텍스트 적용 · og:image 미등록',
      responsiveAndPrint:
        '모바일 2열 카드 + 좌우 끝선 밀착(edge-to-edge) · 8개 국어 한 줄 잘림 방지 · 인쇄 미사용',
      backendAndApi:
        'Cloudflare Workers + Static Assets (/api/admin/auth/*, 환경 변수 ADMIN_PASSCODE 검증)',
      deployPipeline: '',
      seoAndAnalytics: '',
      notes: '타이틀 더블클릭/더블탭으로 전체화면 관리자 진입 (Cloudflare Workers ADMIN_PASSCODE Bearer 인증)',
      unlockRule: '해당 없음 (통합 허브)',
      pdfPrintPolicy: '해당 없음 (관리자 브랜드 소개 PNG 저장만 제공)',
    },
    {
      id: 'korean',
      title: '해볼한국어 (Haebol Korean)',
      domain: 'ko.haebol.com',
      shortDesc: '다국어 한국어 학습',
      slogan: '다국어로 배우는 쉬운 한국어',
      colors: {
        primary: '#1B5E43',
        secondary: '#7669A8',
        background: '#F4F5F7',
        accent: '#FCD34D',
      },
      languages:
        '8개 국어 (ko · en · vi · bn · zh · ru · ja · mn) ※ 패밀리배열 supportedLangs는 4개만 기재돼 수정 필요',
      browserSyncStatus: 'done',
      familyLangLinkStatus: 'in_progress',
      storageAndKeys:
        '쿠키: 없음(haebol_lang 미구현) · URL: ?lang= · localStorage: haebol_ui_lang, haebol_saved_words, haebol_admin_curriculum_config_v1, 4종 게임배지/기록, 블로그 초안 · sessionStorage: haebol_teacher_authed',
      hubReturnPath:
        'PC 하단 푸터 홈 / 모바일 좌측 햄버거 최상단 HAEBOL (https://haebol.com?lang=..., 현재 탭)',
      techAndRouting:
        'React 19 · Vite 6.2 · Tailwind v4 · Express 4(server.ts) · 상태 기반 단일 SPA (React Router 미사용)',
      fontsAndIcons:
        '로컬 woff2(학교안심 바른돋움/받아쓰기, 나눔바른고딕, Noto Sans Bengali) + Google Fonts(Noto Sans KR, Jua, Gowun Dodum, Maru Buri) + KyoboHand · lucide-react + 인라인 SVG',
      metaAndOg:
        'title/OG 텍스트 적용(※ canonical·title·리다이렉트가 haebol.com으로 잘못 기재됨) · /public/favicon.ico 있으나 link 태그 누락 · og:image 미적용',
      responsiveAndPrint:
        '모바일 반응형 완료(lg 기준 PC/모바일 헤더 분기) · @media print A4 가로 인쇄 완료 · 관리자 전용 jsPDF/PNG ZIP 지원',
      backendAndApi:
        '외부 DB·OAuth·Gemini 호출 없음 · server.ts /health 및 /api/teacher/verify(기본 비번 haebol2026) · 브라우저 내장 Web Speech API(TTS/STT) + Web Audio API',
      deployPipeline: '',
      seoAndAnalytics: '',
      notes:
        '[수정필요] ① canonical/title/리다이렉트 haebol.com→ko.haebol.com 수정 ② haebol_lang(.haebol.com) 쿠키 추가 및 supportedLangs 8개국어 수정 ③ 잔여 졸라맨 명칭→J-man 치환 ④ favicon link 태그 추가 및 구 컬러(#237A57) 정리 ⑤ 트랙별 4색(한글 #FCD34D / 교실 #F2AEC4 / 용언 #7669A8 / 조사 #3E8E7E)',
      unlockRule:
        '4개 트랙 전 단원 기본 열림(lockedUnits: {}), 시험·놀이 메뉴는 관리자-자료실로 이동. 관리자 스튜디오(로고 더블클릭)에서 단원 잠금·순서·블로그 합본 URL 제어(localStorage 기반이라 전체 반영 시 코드 기본값 반영 필요)',
      pdfPrintPolicy:
        '일반 방문자: 현재 1장 인쇄(A4 가로), 교실한국어 3종세트, 10장 묶음 인쇄, 표지/차례 인쇄 가능 / 전체 합본 PDF·30단원 일괄·자유 골라담아 인쇄는 미제공(블로그 링크 유도) | 교사 관리자: 전 단원 일괄 인쇄·합본 PDF·PNG ZIP 전체 허용',
    },
    {
      id: 'math',
      title: '해볼수학',
      domain: 'math.haebol.com',
      shortDesc: '기초 누적연산',
      slogan: '잊을 틈 없는 누적연산',
      colors: {
        primary: '#132B4F',
        secondary: '#3E5573',
        background: '#EFF4FA',
        accent: '#2563EB',
      },
      languages:
        '4개 국어 (ko · en · vi · bn) — UI 100% 번역, 외국어 시 차시·제목 영어 및 말머리 한·영 병기(본문·도형 한국어 유지)',
      browserSyncStatus: 'done',
      familyLangLinkStatus: 'done',
      storageAndKeys:
        '쿠키: haebol_lang (Domain=.haebol.com) · URL: lang, grade, unit, step, mode · localStorage: haebol_lang, hb_admin_catalog_config_v1, hb_creator_pin_v1(기본 0000), hb_blog_intro_url_v1, hb_math_header_config_v1, hb_math_print_history_v1',
      hubReturnPath:
        '상단 좌측 햄버거 메뉴 HAEBOL(홈) + PC 하단 푸터 홈 (https://haebol.com?lang=..., 현재 탭)',
      techAndRouting:
        'React 19 · TypeScript 7 · Vite 8.3 · Tailwind v4.3 · 순수 정적 SPA (URLSearchParams 기반, 백엔드 없음)',
      fontsAndIcons:
        'Google Fonts (Noto Sans KR, Noto Sans Bengali, Plus Jakarta Sans, Nanum Gothic) · lucide-react + 인라인 SVG + motion',
      metaAndOg:
        'title/description/OG 텍스트 적용 완료 · 파비콘(<link rel="icon">) 미적용 · og:image 미적용',
      responsiveAndPrint:
        '모바일 반응형 완료(ScaledA4Sheet 1:1 축소 미리보기) · 숨김 iframe + @media print A4 세로 1장 맞춤 인쇄 · 관리자 전용 jsPDF PDF 저장',
      backendAndApi:
        '순수 정적 프론트(외부 API/DB/TTS 없음, package.json 미사용 @google/genai·express·dotenv 정리 권장) · 제작자 관리자 PIN(기본 0000)',
      deployPipeline: '',
      seoAndAnalytics: '',
      notes:
        '[수정필요] ① 파비콘·og:image 추가 ② index.css에 Noto Sans Bengali 명시 및 body bg-[#FAF9F5] 정리 ③ 미사용 패키지(@google/genai·express·dotenv) 삭제 ④ zolaman-icon.png 및 주석 1곳 정리 ⑤ J-man수학과 딥링크 파라미터 규격 통일',
      unlockRule:
        '코드 화이트리스트(PUBLIC_OPEN_UNIT_KEYS) 순차 해금. 현재 42개 단원 중 3-2::4(분수) 1개 단원만 공개(미오픈 학기 비활성, 미오픈 단원 숨김, 딥링크 시 공개 단원 리다이렉트). 개념 1장: 3-2-4, 2-2-2 등록. 관리자 탭 전 단원 상시 열람',
      pdfPrintPolicy:
        '일반 방문자(바로 인쇄 전용, PDF 버튼 없음): 현재 1장(+예시풀이/정답지 옵션), 단원 전체 묶음(+통합정답지), 골라담아 선택 인쇄 허용 / 개념 1장은 화면 열람만 가능(인쇄 불가) | 제작자 관리자: 단장·전단원 다중 PDF(문제+통합정답+개념1장) 지원',
    },
    {
      id: 'jman-hangul',
      title: 'J-man한글',
      domain: 'jk.haebol.com',
      shortDesc: '한글 학습 시뮬레이션',
      slogan: '한글 나라 고생 배틀',
      colors: {
        primary: '#0F172A',
        secondary: '#475569',
        background: '#FFFFFF',
        accent: '#DC2626',
      },
      languages:
        '4개 국어 (ko · en · vi · bn) — UI 4개국어 번역 (쇼츠 내보내기 텍스트에만 zh·ru·ja·mn 포함)',
      browserSyncStatus: 'done',
      familyLangLinkStatus: 'done',
      storageAndKeys:
        '쿠키: haebol_lang (Domain=.haebol.com) · URL: ?lang= · localStorage: haebol_lang, haebol_teacher_password(기본 1234), haebol_admin_catalog_v1 · sessionStorage: haebol_admin_explicit_lock · Cache API: haebol-ai-tts-v1',
      hubReturnPath:
        '헤더 우측 캐릭터 로고 + 헤더 좌측 햄버거(HAEBOL 홈) + PC 하단 푸터 홈 (?lang=..., 현재 탭)',
      techAndRouting:
        'React 19 · TypeScript 7 · Vite 8.3 · Tailwind v4.3 · Express 5(server.ts, 포트 3000) · 상태 기반 단일 SPA',
      fontsAndIcons:
        'Google Fonts (Jua, Gowun Dodum, Gaegu, JetBrains Mono) + CDN 학교안심 받아쓰기 · 외부 아이콘 라이브러리 없이 전부 인라인 SVG',
      metaAndOg:
        'title/description/OG 텍스트 적용(※ metadata.json name은 구버전 "해볼 한국어 동사활용 학습지" 잔존) · 파비콘 및 og:image 미적용',
      responsiveAndPrint:
        '모바일 반응형 완료(360px~PC) · 인쇄/PDF 미지원(헤더 인쇄 버튼 disabled 잠금)',
      backendAndApi:
        'Google Gemini TTS API (server.ts POST /api/tts → gemini-3.8-flash-lite-tts, GEMINI_API_KEY 필요, 실패 시 브라우저 SpeechSynthesis 폴백 + Web Audio BGM) · 외부 DB/로그인 없음',
      deployPipeline: '',
      seoAndAnalytics: '',
      notes:
        '[수정필요] ① metadata.json 구명칭 수정 ② appUrl.ts 임시 AI Studio URL을 https://jk.haebol.com으로 정리 ③ 파비콘·og:image 추가 ④ JollamanSprites13.tsx 주석 "졸라맨" 제거 ⑤ Gemini TTS 공개 트래픽 한도/캐시 모니터링',
      unlockRule:
        'PUBLIC_CATEGORIES / PUBLIC_SERIES_IDS 화이트리스트 순차 공개. 현재 전체/자음모음 4종(기본자음·기본모음·쌍자음·복합모음)만 공개. 나머지 4대분류·12시리즈는 관리자 모드(더블클릭, 기본 1234)에서만 열람 가능',
      pdfPrintPolicy:
        '전체 비허용(잠금): 애니메이션 학습 앱 구조로 헤더 인쇄 버튼 disabled 잠금, 현재/전체/선택 인쇄 및 PDF 저장 미구현',
    },
    {
      id: 'jman-math',
      title: 'J-man수학',
      domain: 'jm.haebol.com',
      shortDesc: '수학 개념 포카',
      slogan: '수학포카, 어디까지 모아 봤니',
      colors: {
        primary: '#0F172A',
        secondary: '#475569',
        background: '#F7F8FA',
        accent: '#7C3AED',
      },
      languages:
        '4개 국어 (ko · en · vi · bn) — 상단 UI·메뉴·단원명·찜·모달·푸터 4개국어 / 카드 만화·설명은 한국어 단일',
      browserSyncStatus: 'done',
      familyLangLinkStatus: 'done',
      storageAndKeys:
        '쿠키: haebol_lang (Domain=.haebol.com) · URL: ?lang= (발신용 unit, mode, lesson, dan, part) · localStorage: haebol_lang, haebol-math-favorites-v1, haebol-card-bgm-muted-v1, haebol-teacher-password(기본 1234), jollaman-* 블로그/손글씨 키 · sessionStorage: haebol-teacher-unlocked',
      hubReturnPath:
        '햄버거 메뉴(HAEBOL 홈) + PC 푸터 홈 (?lang=..., 현재 탭) / 헤더 로고 클릭 시 https://haebol.com (※ ?lang= 누락) / math.haebol.com 링크만 새 탭',
      techAndRouting:
        'React 19 · TypeScript 7 · Vite 8.3 · Tailwind v4.3 · 순수 정적 SPA (activeView 상태 전환, 백엔드 없음)',
      fontsAndIcons:
        'Google Fonts (Jua, Gowun Dodum, JetBrains Mono) · lucide-react + 인라인 SVG 만화 + /public/assets/jollaman-logo.png',
      metaAndOg:
        'title/description/OG 텍스트 적용(※ title이 "3학년 2학기 4단원 분수"로 고정, metadata.json은 "나누리 수학포카 스튜디오" 잔존) · 파비콘 및 og:image 미적용',
      responsiveAndPrint:
        '모바일 반응형 완료(1~4열 전환·스와이프 모달) · @media print A4 세로 원본·3×3 포카·A4 가로 1/2 소책자 + html2canvas-pro/jsPDF/jszip 지원',
      backendAndApi:
        '순수 정적 프론트(외부 API/DB 없음) · Web Audio 8-bit BGM + 유튜브 스튜디오 window.speechSynthesis · 교사 모드 로컬 비번(기본 1234)',
      deployPipeline: '',
      seoAndAnalytics: '',
      notes:
        '[수정필요] ① 해볼수학 딥링크 파라미터를 math.haebol.com 실제 규격(?grade=&unit=&step=&mode=)에 맞춤 ② 헤더 로고 클릭 링크에 ?lang= 추가 ③ title 범용화 및 metadata.json "나누리" 정리 ④ 파비콘·og:image 추가 ⑤ jollaman-logo.png·주석 정리',
      unlockRule:
        'src/App.tsx PUBLIC_UNIT_IDS 배열 기반 수동 순차 해금. 현재 전체 23개 단원 중 3-2-4(3-2 분수) 1개 단원만 공개(교사 모드 해볼쌤전용에서만 전체 23개 단원 열람 가능)',
      pdfPrintPolicy:
        '현재 일반 학습자: PUBLIC_PRINT_ENABLED=false로 인쇄 버튼 비활성 잠금 | 추후 인쇄 공개 시: 현재 페이지 바로 인쇄만 허용(전체 인쇄·PDF/PNG/ZIP 저장 버튼 전부 숨김) | 교사 모드: 전체 23단원 PDF·PNG·전체PDF·ZIP·현재/전체 인쇄 모두 허용',
    },
  ],
  logs: [
    {
      id: 'log-6',
      date: '2026-11-28',
      site: '패밀리 공통',
      summary:
        '해볼한국어·해볼수학·J-man한글·J-man수학 4개 하위 웹 코드 실사 결과를 허브 최종 명세표에 전체 반영 완료 (컬러·저장키·스택·해금/인쇄 규칙·수정 과제 정리)',
    },
    {
      id: 'log-5',
      date: '2026-11-28',
      site: 'HAEBOL 허브',
      summary:
        '관리자 모드를 전체화면 워크스페이스로 개편, 브랜드 소개를 드래그 가능한 HTML 문서화(PNG 저장 유지), 개발자 기준 최종 명세표 확정',
    },
    {
      id: 'log-4',
      date: '2026-11-28',
      site: 'HAEBOL 허브',
      summary:
        '졸라한글맨 → J-man한글, 졸라수학맨 → J-man수학 리브랜딩 적용 (8개 국어 카드·메타·브랜드 소개·유튜브 스튜디오 전체 반영)',
    },
    {
      id: 'log-3',
      date: '2026-11-28',
      site: 'HAEBOL 허브',
      summary:
        '중국어·러시아어·일본어·몽골어 추가(총 8개 국어), 슬로건 "오늘은 뭘 해볼까" + 웜 옐로(#E4BD4C) 강조, 모바일 좌우 끝선 밀착 및 긴 언어 잘림 해결',
    },
    {
      id: 'log-2',
      date: '2026-11-27',
      site: 'HAEBOL 허브',
      summary:
        '우상단 🌐 언어 드롭다운(원형 SVG 국기) + 브라우저 언어 자동 감지 + .haebol.com 공유 쿠키(haebol_lang) 및 ?lang= 하위 도메인 전달 구현',
    },
    {
      id: 'log-1',
      date: '2026-11-26',
      site: 'HAEBOL 허브',
      summary:
        'HAEBOL 통합 허브 대문 구축 (2×2 서비스 카드, 외곽선 없는 플랫 해볼만두·J-man 캐릭터, 관리자 탭·브랜드 소개·유튜브 스튜디오 신설)',
    },
  ],
};

export const SUBDOMAIN_AUDIT_PROMPT = `현재 프로젝트 코드를 직접 읽고, HAEBOL 허브 최종 명세표에 옮겨 적을 수 있게 아래 항목을 정확히 조사해서 답변해줘. 코드에서 확인 안 되는 항목(외부 호스팅·DNS 등)은 추측하지 말고 '미확인'으로 적어줘.

1. 웹 기본정보
- 웹 타이틀 (<title> 및 메인 헤더명):
- 도메인 (코드 내 기재된 주소):
- 한줄 설명 / 대표 슬로건 (푸터나 헤더 문구):

2. 대표 컬러 (실제 코드에서 쓰는 HEX 코드)
- 제일 진한 색 (메인 브랜드/텍스트):
- 중간 톤 (보조/서브):
- 바탕 색 (배경):
- 강조 포인트 색:

3. 다국어 · 패밀리 연동
- 지원 언어 목록 및 언어 코드 (예: ko, en, vi...):
- 브라우저 언어 자동감지 구현 여부 (적용 완료 / 진행 중 / 미적용 + 상세):
- 패밀리 링크 언어 자동연결 여부 (?lang= 수신 및 Domain=.haebol.com 쿠키 haebol_lang 읽기/쓰기 여부):
- 사용 중인 저장 키 전체 (localStorage 키, 쿠키명, URL 파라미터):
- 허브(haebol.com) 복귀 링크 위치 및 방식 (현재 탭 / 새 탭):

4. 개발 · 운영 필수정보
- 기술 스택 및 라우팅 방식 (프레임워크, 빌드툴, Tailwind 버전, SPA/단일HTML 등):
- 사용 중인 폰트 및 아이콘 라이브러리:
- 메타 태그 · 파비콘 · OG 이미지(og:image) 적용 상태:
- 모바일 반응형 및 인쇄(@media print / A4·PDF) 지원 상태:
- 외부 API · DB · 로그인/인증 · TTS 등 외부 의존성 유무:
- 주의사항 / 아직 남아있는 TODO (예: 이전 브랜드명 잔여 여부 등):

5. 단원 해금 전략 & 출력(PDF·인쇄) 공개 규칙
- 단원·콘텐츠 해금 방식 (예: 단원별 완성 시 순차 해금, 블로그 연계/잠금 해제 조건, 미리보기 공개 범위 등 우리 규칙):
- PDF 저장 & 바로 인쇄 허용 범위 (현재 페이지만 가능 / 전체 페이지 묶음 저장·인쇄 가능 / 골라담아 선택 인쇄 제공 여부 및 제한 조건):`;

export function loadSiteRegistry(): SiteRegistryState {
  if (typeof window === 'undefined') return INITIAL_SITE_REGISTRY;
  try {
    const raw = window.localStorage.getItem(SITE_REGISTRY_STORAGE_KEY);
    if (!raw) return INITIAL_SITE_REGISTRY;
    const parsed = JSON.parse(raw) as Partial<SiteRegistryState>;
    if (!Array.isArray(parsed.sites) || !Array.isArray(parsed.logs)) {
      return INITIAL_SITE_REGISTRY;
    }
    const savedMap = new Map(parsed.sites.map((s) => [s.id, s]));
    const mergedSites = INITIAL_SITE_REGISTRY.sites.map((base) => {
      const saved = savedMap.get(base.id);
      if (!saved) return base;
      const migratedSlogan =
        base.id === 'math' &&
        saved.slogan === '잊어도 괜찮아, 매일 다시 만나니까'
          ? base.slogan
          : saved.slogan;
      return {
        ...base,
        ...saved,
        slogan: migratedSlogan ?? base.slogan,
        colors: {
          ...base.colors,
          ...(saved.colors ?? {}),
        },
      };
    });
    return {
      sites: mergedSites,
      logs: parsed.logs,
    };
  } catch {
    return INITIAL_SITE_REGISTRY;
  }
}

export function saveSiteRegistry(state: SiteRegistryState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SITE_REGISTRY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota/privacy restrictions
  }
}

export function formatRegistryAsMarkdown(state: SiteRegistryState): string {
  const lines: string[] = ['# HAEBOL 패밀리 웹 최종 명세 & 변화 기록', ''];

  for (const s of state.sites) {
    lines.push(`## ${s.title} (${s.domain || '미입력'})`);
    lines.push(`- 한줄 설명: ${s.shortDesc || '미입력'}`);
    lines.push(`- 대표 슬로건: ${s.slogan || '미입력'}`);
    lines.push(
      `- 대표 컬러: 진한색 ${s.colors.primary || '미입력'} / 중간톤 ${s.colors.secondary || '미입력'} / 바탕 ${s.colors.background || '미입력'} / 포인트 ${s.colors.accent || '미입력'}`
    );
    lines.push(`- 지원 언어: ${s.languages || '미입력'}`);
    lines.push(`- 브라우저 언어 자동감지: ${SYNC_STATUS_META[s.browserSyncStatus].label}`);
    lines.push(
      `- 패밀리링크 언어자동연결: ${SYNC_STATUS_META[s.familyLangLinkStatus].label}`
    );
    lines.push(`- 저장 키 · 쿠키 · 파라미터: ${s.storageAndKeys || '미입력'}`);
    lines.push(`- 허브 복귀 경로: ${s.hubReturnPath || '미입력'}`);
    lines.push(`- 기술 스택 · 라우팅: ${s.techAndRouting || '미입력'}`);
    lines.push(`- 폰트 · 아이콘: ${s.fontsAndIcons || '미입력'}`);
    lines.push(`- 메타 · 파비콘 · OG: ${s.metaAndOg || '미입력'}`);
    lines.push(`- 모바일 · 인쇄 대응: ${s.responsiveAndPrint || '미입력'}`);
    lines.push(`- 외부 API · DB · 인증: ${s.backendAndApi || '미입력'}`);
    lines.push(`- GitHub · 호스팅 · DNS: ${s.deployPipeline || '미입력'}`);
    lines.push(`- SEO · 방문자 분석: ${s.seoAndAnalytics || '미입력'}`);
    lines.push(`- 단원 해금 · 공개 규칙: ${s.unlockRule || '미입력'}`);
    lines.push(`- PDF 저장 · 인쇄 허용 범위: ${s.pdfPrintPolicy || '미입력'}`);
    if (s.notes) lines.push(`- 핵심 메모 / TODO: ${s.notes}`);
    lines.push('');
  }

  lines.push('## 웹사이트 변화 기록');
  for (const log of state.logs) {
    lines.push(`- [${log.date}] (${log.site}) ${log.summary}`);
  }

  return lines.join('\n');
}
