export type HubLang = 'ko' | 'en' | 'vi' | 'bn';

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
];

export interface HubUiCopy {
  pageTitle: string;
  tagline: string;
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
    tagline: '배우고, 만들고, 성장하는 교육 콘텐츠',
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
    tagline: 'Educational content to learn, create, and grow',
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
    tagline: 'Nội dung giáo dục để học, tạo và phát triển',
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
    tagline: 'শেখা, তৈরি করা ও বেড়ে ওঠার শিক্ষা কনটেন্ট',
    servicesAria: 'HAEBOL শিক্ষা সেবাসমূহ',
    channelsAria: 'HAEBOL চ্যানেলসমূহ',
    youtubeLabel: 'HAEBOL ইউটিউব',
    blogLabel: 'HAEBOL ব্লগ',
    languageMenuAria: 'ভাষা নির্বাচন করুন',
    opensInNewTabSuffix: 'নতুন ট্যাবে খুলবে',
    comingSoonLabel: 'শীঘ্রই আসছে',
  },
};

function normalizeLang(raw: string | null | undefined): HubLang | null {
  if (!raw) return null;
  const code = raw.toLowerCase().trim();
  if (code.startsWith('ko')) return 'ko';
  if (code.startsWith('vi')) return 'vi';
  if (code.startsWith('bn')) return 'bn';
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
