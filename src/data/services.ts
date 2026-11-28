import type { HubLang } from './i18n';

export type ServiceIconKey = 'korean' | 'math' | 'hangulSim' | 'mathCard';

export type PastelAccent = 'sky' | 'mint' | 'peach' | 'lavender';

export interface HaebolService {
  id: string;
  title: string;
  category: string;
  description: string;
  localized: Record<HubLang, { title: string; description: string }>;
  domain: string;
  href: string;
  icon: ServiceIconKey;
  accent: PastelAccent;
  group: 'haebol' | 'jollaman';
  comingSoon?: boolean;
}

export interface HaebolChannel {
  id: 'youtube' | 'blog';
  title: string;
  platform: string;
  description: string;
  displayUrl: string;
  href: string;
}

export interface BrandRole {
  index: string;
  name: string;
  role: string;
  accentColor: string;
  accentClass: string;
  bgTint: string;
}

export const HAEBOL_BRAND = {
  name: 'HAEBOL',
  tagline: '배우고, 만들고, 성장하는 교육 콘텐츠',
  hubLabel: '통합 허브',
  hubDomain: 'haebol.com',
  hubDescription: '다양한 교육 서비스와 콘텐츠를 연결하는 통합 허브',
} as const;

export const HAEBOL_SERVICES: HaebolService[] = [
  {
    id: 'haebol-korean',
    title: '해볼한국어',
    category: '한국어 학습',
    description: '다국어 한국어 학습',
    localized: {
      ko: { title: '해볼한국어', description: '다국어 한국어 학습' },
      en: { title: 'HAEBOL Korean', description: 'Multilingual Korean' },
      vi: { title: 'HAEBOL Tiếng Hàn', description: 'Học tiếng Hàn đa ngữ' },
      bn: { title: 'HAEBOL কোরিয়ান', description: 'বহুভাষী কোরিয়ান শিক্ষা' },
      zh: { title: 'HAEBOL 韩语', description: '多语种韩语学习' },
      ru: { title: 'HAEBOL Корейский', description: 'Корейский для всех' },
      ja: { title: 'HAEBOL 韓国語', description: '多言語韓国語学習' },
      mn: { title: 'HAEBOL Солонгос', description: 'Олон хэлний сургалт' },
    },
    domain: 'ko.haebol.com',
    href: 'https://ko.haebol.com',
    icon: 'korean',
    accent: 'sky',
    group: 'haebol',
    comingSoon: false,
  },
  {
    id: 'haebol-math',
    title: '해볼수학',
    category: '수학 학습',
    description: '기초 누적연산',
    localized: {
      ko: { title: '해볼수학', description: '기초 누적연산' },
      en: { title: 'HAEBOL Math', description: 'Daily Math Drills' },
      vi: { title: 'HAEBOL Toán', description: 'Luyện tính cơ bản' },
      bn: { title: 'HAEBOL গণিত', description: 'মৌলিক গণিত অনুশীলন' },
      zh: { title: 'HAEBOL 数学', description: '基础累积运算' },
      ru: { title: 'HAEBOL Математика', description: 'Базовый счёт' },
      ja: { title: 'HAEBOL 算数', description: '基礎反復計算' },
      mn: { title: 'HAEBOL Математик', description: 'Суурь тооцоолол' },
    },
    domain: 'math.haebol.com',
    href: 'https://math.haebol.com',
    icon: 'math',
    accent: 'mint',
    group: 'haebol',
    comingSoon: false,
  },
  {
    id: 'jolla-hangul',
    title: '졸라한글맨',
    category: '한글 콘텐츠',
    description: '한글 학습 시뮬레이션',
    localized: {
      ko: { title: '졸라한글맨', description: '한글 학습 시뮬레이션' },
      en: { title: 'Jolla HangulMan', description: 'Hangul Simulation' },
      vi: { title: 'Jolla HangulMan', description: 'Mô phỏng học Hangul' },
      bn: { title: 'Jolla HangulMan', description: 'হাঙ্গুল সিমুলেশন' },
      zh: { title: 'Jolla HangulMan', description: '韩文学习模拟' },
      ru: { title: 'Jolla HangulMan', description: 'Симулятор хангыля' },
      ja: { title: 'Jolla HangulMan', description: 'ハングル学習体験' },
      mn: { title: 'Jolla HangulMan', description: 'Хангуль симуляци' },
    },
    domain: 'jk.haebol.com',
    href: 'https://jk.haebol.com',
    icon: 'hangulSim',
    accent: 'peach',
    group: 'jollaman',
    comingSoon: false,
  },
  {
    id: 'jolla-math',
    title: '졸라수학맨',
    category: '수학 포카',
    description: '수학 개념 포카',
    localized: {
      ko: { title: '졸라수학맨', description: '수학 개념 포카' },
      en: { title: 'Jolla MathMan', description: 'Math Concept Cards' },
      vi: { title: 'Jolla MathMan', description: 'Thẻ khái niệm Toán' },
      bn: { title: 'Jolla MathMan', description: 'গণিত কনসেপ্ট কার্ড' },
      zh: { title: 'Jolla MathMan', description: '数学概念卡片' },
      ru: { title: 'Jolla MathMan', description: 'Математика в картах' },
      ja: { title: 'Jolla MathMan', description: '算数コンセプトカード' },
      mn: { title: 'Jolla MathMan', description: 'Математик карт' },
    },
    domain: 'jm.haebol.com',
    href: 'https://jm.haebol.com',
    icon: 'mathCard',
    accent: 'lavender',
    group: 'jollaman',
    comingSoon: false,
  },
];

export const HAEBOL_CHANNELS: HaebolChannel[] = [
  {
    id: 'youtube',
    title: '해볼클래스',
    platform: '유튜브',
    description: '한글부터 수학까지, 재미있게 배우는 교육 콘텐츠',
    displayUrl: 'youtube.com/@haebolclass',
    href: 'https://www.youtube.com/@haebolclass',
  },
  {
    id: 'blog',
    title: '해볼의 기록생활',
    platform: '블로그',
    description: '배우고, 기록하고, 만들어나가는 일상',
    displayUrl: 'blog.naver.com/do_mandu',
    href: 'https://blog.naver.com/do_mandu',
  },
];

export const HAEBOL_ROLES: BrandRole[] = [
  {
    index: '01',
    name: '해볼',
    role: '체계적인 학습 시스템과 교육자료를 만든다.',
    accentColor: '#2563EB',
    accentClass: 'text-[#2563EB]',
    bgTint: '#EFF6FF',
  },
  {
    index: '02',
    name: '졸라맨',
    role: '캐릭터를 중심으로 재미있는 학습 콘텐츠를 선보인다.',
    accentColor: '#EA580C',
    accentClass: 'text-[#EA580C]',
    bgTint: '#FFF7ED',
  },
  {
    index: '03',
    name: '해볼클래스',
    role: '해볼과 졸라맨의 교육 콘텐츠를 영상으로 확장한다.',
    accentColor: '#E11D48',
    accentClass: 'text-[#E11D48]',
    bgTint: '#FFF1F2',
  },
  {
    index: '04',
    name: '해볼의 기록생활',
    role: '콘텐츠 제작 과정과 교육 경험을 기록하고 축적하는 공간이다.',
    accentColor: '#059669',
    accentClass: 'text-[#059669]',
    bgTint: '#ECFDF5',
  },
];
