export type HubLang = 'ko' | 'en' | 'vi' | 'bn' | 'zh' | 'ru' | 'ja' | 'mn';

export const HUB_LANG_STORAGE_KEY = 'haebol_hub_lang_v1';
export const HUB_LANG_COOKIE_NAME = 'haebol_lang';

export interface LanguageOption {
  code: HubLang;
  nativeLabel: string;
  shortCode: string;
}

export const HUB_LANGUAGES: LanguageOption[] = [
  { code: 'ko', nativeLabel: '한국어', shortCode: 'KO' },
  { code: 'en', nativeLabel: 'English', shortCode: 'EN' },
  { code: 'vi', nativeLabel: 'Tiếng Việt', shortCode: 'VI' },
  { code: 'bn', nativeLabel: 'বাংলা', shortCode: 'BN' },
  { code: 'zh', nativeLabel: '中文', shortCode: 'ZH' },
  { code: 'ru', nativeLabel: 'Русский', shortCode: 'RU' },
  { code: 'ja', nativeLabel: '日本語', shortCode: 'JA' },
  { code: 'mn', nativeLabel: 'Монгол', shortCode: 'MN' },
];

export interface HubUiCopy {
  pageTitle: string;
  taglineBefore: string;
  taglineHighlight: string;
  taglineAfter: string;
  servicesAria: string;
  channelsAria: string;
  youtubeLabel: string;
  blogLabel: string;
  languageMenuAria: string;
  opensInNewTabSuffix: string;
  comingSoonLabel: string;
}

export const HUB_UI_COPY: Record<HubLang, HubUiCopy> = {
  ko: {
    pageTitle: 'HAEBOL — 교육 콘텐츠 허브',
    taglineBefore: '오늘은 뭘 ',
    taglineHighlight: '해볼',
    taglineAfter: '까',
    servicesAria: '해볼 교육 서비스 목록',
    channelsAria: '해볼 채널 바로가기',
    youtubeLabel: '해볼 유튜브',
    blogLabel: '해볼 블로그',
    languageMenuAria: '언어 선택',
    opensInNewTabSuffix: '새 창에서 열기',
    comingSoonLabel: '준비 중',
  },
  en: {
    pageTitle: 'HAEBOL — Education Content Hub',
    taglineBefore: 'What shall we ',
    taglineHighlight: 'try',
    taglineAfter: ' today?',
    servicesAria: 'HAEBOL Education Services',
    channelsAria: 'HAEBOL Channels',
    youtubeLabel: 'HAEBOL YouTube',
    blogLabel: 'HAEBOL Blog',
    languageMenuAria: 'Select language',
    opensInNewTabSuffix: 'opens in new tab',
    comingSoonLabel: 'Soon',
  },
  vi: {
    pageTitle: 'HAEBOL — Trung tâm Giáo dục',
    taglineBefore: 'Hôm nay mình cùng ',
    taglineHighlight: 'thử',
    taglineAfter: ' gì nào?',
    servicesAria: 'Danh sách dịch vụ giáo dục HAEBOL',
    channelsAria: 'Kênh chính thức HAEBOL',
    youtubeLabel: 'YouTube HAEBOL',
    blogLabel: 'Blog HAEBOL',
    languageMenuAria: 'Chọn ngôn ngữ',
    opensInNewTabSuffix: 'mở trong tab mới',
    comingSoonLabel: 'Sắp ra mắt',
  },
  bn: {
    pageTitle: 'HAEBOL — শিক্ষা কনটেন্ট হাব',
    taglineBefore: 'আজ নতুন কী ',
    taglineHighlight: 'করা যাক',
    taglineAfter: '?',
    servicesAria: 'HAEBOL শিক্ষা সেবাসমূহ',
    channelsAria: 'HAEBOL চ্যানেলসমূহ',
    youtubeLabel: 'HAEBOL ইউটিউব',
    blogLabel: 'HAEBOL ব্লগ',
    languageMenuAria: 'ভাষা নির্বাচন করুন',
    opensInNewTabSuffix: 'নতুন ট্যাবে খুলবে',
    comingSoonLabel: 'শীঘ্রই আসছে',
  },
  zh: {
    pageTitle: 'HAEBOL — 教育内容中心',
    taglineBefore: '今天来',
    taglineHighlight: '试试',
    taglineAfter: '什么呢？',
    servicesAria: 'HAEBOL 教育服务列表',
    channelsAria: 'HAEBOL 官方频道',
    youtubeLabel: 'HAEBOL YouTube',
    blogLabel: 'HAEBOL 博客',
    languageMenuAria: '选择语言',
    opensInNewTabSuffix: '在新标签页中打开',
    comingSoonLabel: '即将上线',
  },
  ru: {
    pageTitle: 'HAEBOL — Образовательный хаб',
    taglineBefore: 'Что ',
    taglineHighlight: 'попробуем',
    taglineAfter: ' сегодня?',
    servicesAria: 'Образовательные сервисы HAEBOL',
    channelsAria: 'Официальные каналы HAEBOL',
    youtubeLabel: 'HAEBOL YouTube',
    blogLabel: 'Блог HAEBOL',
    languageMenuAria: 'Выбрать язык',
    opensInNewTabSuffix: 'откроется в новой вкладке',
    comingSoonLabel: 'Скоро',
  },
  ja: {
    pageTitle: 'HAEBOL — 教育コンテンツハブ',
    taglineBefore: '今日は何を',
    taglineHighlight: 'やってみよう',
    taglineAfter: '？',
    servicesAria: 'HAEBOL 教育サービス一覧',
    channelsAria: 'HAEBOL 公式チャンネル',
    youtubeLabel: 'HAEBOL YouTube',
    blogLabel: 'HAEBOL ブログ',
    languageMenuAria: '言語を選択',
    opensInNewTabSuffix: '新しいタブで開く',
    comingSoonLabel: '準備中',
  },
  mn: {
    pageTitle: 'HAEBOL — Боловсролын төв',
    taglineBefore: 'Өнөөдөр юу ',
    taglineHighlight: 'хийж үзэх',
    taglineAfter: ' вэ?',
    servicesAria: 'HAEBOL боловсролын үйлчилгээнүүд',
    channelsAria: 'HAEBOL албан ёсны сувгууд',
    youtubeLabel: 'HAEBOL YouTube',
    blogLabel: 'HAEBOL Блог',
    languageMenuAria: 'Хэл сонгох',
    opensInNewTabSuffix: 'шинэ цонхонд нээгдэнэ',
    comingSoonLabel: 'Удахгүй',
  },
};

function normalizeLang(raw: string | null | undefined): HubLang | null {
  if (!raw) return null;
  const code = raw.toLowerCase().trim();
  if (code.startsWith('ko')) return 'ko';
  if (code.startsWith('vi')) return 'vi';
  if (code.startsWith('bn')) return 'bn';
  if (code.startsWith('zh')) return 'zh';
  if (code.startsWith('ru')) return 'ru';
  if (code.startsWith('ja')) return 'ja';
  if (code.startsWith('mn')) return 'mn';
  if (code.startsWith('en')) return 'en';
  return null;
}

function readHubLangCookie(): HubLang | null {
  if (typeof document === 'undefined') return null;
  try {
    const prefix = `${HUB_LANG_COOKIE_NAME}=`;
    const entries = document.cookie.split(';');
    for (const entry of entries) {
      const trimmed = entry.trim();
      if (trimmed.startsWith(prefix)) {
        return normalizeLang(decodeURIComponent(trimmed.slice(prefix.length)));
      }
    }
  } catch {
    // Ignore cookie read restrictions
  }
  return null;
}

/**
 * Persists language choice in localStorage and a shared .haebol.com root cookie
 * so all *.haebol.com subdomains stay synchronized.
 */
export function persistHubLang(lang: HubLang): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(HUB_LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage restrictions
  }

  try {
    const hostname = window.location.hostname;
    const isHaebolDomain =
      hostname === 'haebol.com' || hostname.endsWith('.haebol.com');
    const domainAttr = isHaebolDomain ? '; domain=.haebol.com' : '';
    const secureAttr = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${HUB_LANG_COOKIE_NAME}=${encodeURIComponent(lang)}; path=/; max-age=31536000; SameSite=Lax${domainAttr}${secureAttr}`;
  } catch {
    // Ignore cookie write restrictions
  }
}

/**
 * Appends ?lang=<code> to subdomain URLs so linked apps receive the selected language immediately.
 */
export function buildSubdomainUrl(baseUrl: string, lang: HubLang): string {
  try {
    const url = new URL(baseUrl);
    url.searchParams.set('lang', lang);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * Resolves initial UI language:
 * 1. Explicit URL query (?lang=vi|bn|en|ko)
 * 2. Shared root-domain cookie (haebol_lang)
 * 3. Saved user choice in localStorage
 * 4. Browser language auto-detection (vi / bn / en -> fallback ko)
 */
export function detectInitialHubLang(): HubLang {
  if (typeof window === 'undefined') return 'ko';

  try {
    const queryLang = normalizeLang(
      new URLSearchParams(window.location.search).get('lang')
    );
    if (queryLang) return queryLang;
  } catch {
    // Ignore malformed query string
  }

  const cookieLang = readHubLangCookie();
  if (cookieLang) return cookieLang;

  try {
    const saved = normalizeLang(window.localStorage.getItem(HUB_LANG_STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // Ignore restricted storage environments
  }

  const browserCandidates =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const candidate of browserCandidates) {
    const matched = normalizeLang(candidate);
    if (matched) return matched;
  }

  return 'ko';
}
