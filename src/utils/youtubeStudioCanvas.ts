/**
 * High-resolution YouTube channel visual asset renderers for HAEBOL YouTube Launch Studio:
 * - Channel Banner: 2560 x 1440 (official YouTube spec, safe area 1546 x 423 centered)
 * - Profile Picture: 800 x 800 / Video Watermark: 150 x 150
 * - Video Thumbnail: 1280 x 720 (16:9 HD spec)
 */

import {
  FONT_BODY,
  FONT_DISPLAY,
  drawJollaMan,
  drawManduWarm,
  drawManduWhite,
  drawMascotByVariant,
  drawMoonGlyph,
  drawRoundedRect,
  wrapTextLines,
  type MascotVariant,
} from './canvasCharacters';

export type BannerThemeId = 'pastel' | 'cream' | 'mint' | 'moonlight';
export type BannerMascotLayout = 'both' | 'mandu' | 'jollaman' | 'minimal';

export interface BannerConfig {
  channelName: string;
  tagline: string;
  subInfo: string;
  theme: BannerThemeId;
  mascotLayout: BannerMascotLayout;
  showMoon: boolean;
}

export interface ProfileConfig {
  subject: MascotVariant | 'duo' | 'monogram';
  bgId: 'cream' | 'sky' | 'mint' | 'peach' | 'lavender' | 'white' | 'navy';
  labelText: string;
  scale: number;
  circularMaskPreview?: boolean;
}

export type ThumbnailThemeId = 'sky' | 'cream' | 'mint' | 'lavender' | 'navy';

export interface ThumbnailConfig {
  seriesTag: string;
  headline: string;
  subline: string;
  theme: ThumbnailThemeId;
  mascot: MascotVariant;
  badgeText: string;
}

const BANNER_THEMES: Record<
  BannerThemeId,
  {
    bg: string;
    glowA: string;
    glowB: string;
    bandFill: string;
    bandBorder: string;
    titleColor: string;
    taglineColor: string;
    subColor: string;
    moonColor: string;
    dotColor: string;
  }
> = {
  pastel: {
    bg: '#F4F7FB',
    glowA: 'rgba(191, 219, 254, 0.55)',
    glowB: 'rgba(221, 214, 254, 0.55)',
    bandFill: '#FFFFFF',
    bandBorder: '#E2E8F0',
    titleColor: '#0F172A',
    taglineColor: '#334155',
    subColor: '#64748B',
    moonColor: '#F59E0B',
    dotColor: 'rgba(148, 163, 184, 0.2)',
  },
  cream: {
    bg: '#FDF9F2',
    glowA: 'rgba(254, 215, 170, 0.5)',
    glowB: 'rgba(254, 240, 138, 0.45)',
    bandFill: '#FFFDF9',
    bandBorder: '#F3E5D0',
    titleColor: '#291F18',
    taglineColor: '#5C493A',
    subColor: '#8B7462',
    moonColor: '#EA580C',
    dotColor: 'rgba(180, 145, 110, 0.16)',
  },
  mint: {
    bg: '#F1FBF7',
    glowA: 'rgba(167, 243, 208, 0.52)',
    glowB: 'rgba(186, 230, 253, 0.48)',
    bandFill: '#FFFFFF',
    bandBorder: '#D1FAE5',
    titleColor: '#064E3B',
    taglineColor: '#1E5B4C',
    subColor: '#4B8273',
    moonColor: '#10B981',
    dotColor: 'rgba(16, 185, 129, 0.14)',
  },
  moonlight: {
    bg: '#0F172A',
    glowA: 'rgba(99, 102, 241, 0.28)',
    glowB: 'rgba(56, 189, 248, 0.24)',
    bandFill: '#182338',
    bandBorder: '#2C3B59',
    titleColor: '#F8FAFC',
    taglineColor: '#CBD5E1',
    subColor: '#94A3B8',
    moonColor: '#FBBF24',
    dotColor: 'rgba(248, 250, 252, 0.08)',
  },
};

export function renderYoutubeBanner(
  canvas: HTMLCanvasElement,
  config: BannerConfig,
  showSafeGuides: boolean
) {
  const W = 2560;
  const H = 1440;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const t = BANNER_THEMES[config.theme];

  // Full TV backdrop (2560 x 1440)
  ctx.fillStyle = t.bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient pastel glows
  const g1 = ctx.createRadialGradient(640, 420, 40, 640, 420, 720);
  g1.addColorStop(0, t.glowA);
  g1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(1960, 1020, 40, 1960, 1020, 760);
  g2.addColorStop(0, t.glowB);
  g2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative dot grid across outer TV band
  ctx.fillStyle = t.dotColor;
  for (let x = 80; x < W; x += 64) {
    for (let y = 80; y < H; y += 64) {
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Desktop center band (2560 x 423 centered at y = 508.5)
  const bandY = 508;
  const bandH = 424;
  ctx.fillStyle = t.bandFill;
  ctx.fillRect(0, bandY, W, bandH);

  ctx.strokeStyle = t.bandBorder;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, bandY);
  ctx.lineTo(W, bandY);
  ctx.moveTo(0, bandY + bandH);
  ctx.lineTo(W, bandY + bandH);
  ctx.stroke();

  // Safe area inner zone: x = 507..2053 (width 1546), y = 508..932 (height 424)
  const safeLeft = 507;
  const safeW = 1546;
  const centerX = W / 2;
  const centerY = H / 2;

  // Mascots inside the safe area so mobile users always see them!
  if (config.mascotLayout === 'both') {
    drawManduWarm(ctx, safeLeft + 62, centerY - 120, 3.1);
    drawJollaMan(ctx, safeLeft + safeW - 266, centerY - 122, 3.15, {
      shoeColor: '#EA5B76',
      actionPose: false,
    });
  } else if (config.mascotLayout === 'mandu') {
    drawManduWarm(ctx, safeLeft + 74, centerY - 118, 3.05);
    drawManduWhite(ctx, safeLeft + safeW - 310, centerY - 118, 3.05);
  } else if (config.mascotLayout === 'jollaman') {
    drawJollaMan(ctx, safeLeft + 88, centerY - 120, 3.1, {
      shoeColor: '#EA5B76',
      actionPose: false,
    });
    drawJollaMan(ctx, safeLeft + safeW - 278, centerY - 120, 3.1, {
      shoeColor: '#8B2CF5',
      actionPose: true,
    });
  }

  // Centered brand copy inside safe area
  ctx.textAlign = 'center';
  const titleText = config.channelName.trim() || '해볼클래스';
  ctx.font = `800 96px ${FONT_DISPLAY}`;
  const titleWidth = ctx.measureText(titleText).width;

  if (config.showMoon) {
    drawMoonGlyph(ctx, centerX - titleWidth / 2 - 42, centerY - 62, 24, t.moonColor);
  }

  ctx.fillStyle = t.titleColor;
  ctx.fillText(titleText, centerX + (config.showMoon ? 16 : 0), centerY - 30);

  // Tagline
  ctx.fillStyle = t.taglineColor;
  ctx.font = `600 40px ${FONT_BODY}`;
  ctx.fillText(
    config.tagline.trim() || '한글부터 수학까지, 재미있게 배우는 교육 콘텐츠',
    centerX,
    centerY + 46
  );

  // Sub info
  if (config.subInfo.trim()) {
    ctx.fillStyle = t.subColor;
    ctx.font = `500 28px ${FONT_BODY}`;
    ctx.fillText(config.subInfo.trim(), centerX, centerY + 112);
  }

  ctx.textAlign = 'left';

  // Optional YouTube Safe Area Guides (preview only!)
  if (showSafeGuides) {
    ctx.save();
    // Dim non-safe areas slightly
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.fillRect(0, 0, W, bandY);
    ctx.fillRect(0, bandY + bandH, W, H - (bandY + bandH));

    // Mobile/All-device Safe Zone outline (1546 x 423)
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 4;
    ctx.setLineDash([16, 10]);
    ctx.strokeRect(safeLeft, bandY + 2, safeW, bandH - 4);

    // Desktop band outline
    ctx.strokeStyle = '#3B82F6';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.strokeRect(4, bandY + 2, W - 8, bandH - 4);

    // Labels
    ctx.setLineDash([]);
    ctx.font = `600 26px ${FONT_BODY}`;
    ctx.fillStyle = '#EF4444';
    ctx.fillText('모바일 · 모든 기기 안전 영역 (1546 × 423)', safeLeft + 18, bandY + 42);
    ctx.fillStyle = '#2563EB';
    ctx.fillText('PC 데스크톱 영역 (2560 × 423)', 28, bandY + 42);
    ctx.fillStyle = '#475569';
    ctx.fillText('TV 전체 배경 영역 (2560 × 1440)', 28, 56);
    ctx.restore();
  }
}

export const PROFILE_BG_MAP: Record<
  ProfileConfig['bgId'],
  { label: string; bg: string; ring: string; text: string; moon: string }
> = {
  cream: { label: '크림', bg: '#FDF7EC', ring: '#F2E2C4', text: '#5C493A', moon: '#EA580C' },
  sky: { label: '스카이', bg: '#ECF5FF', ring: '#CBE3FF', text: '#1E3A8A', moon: '#2563EB' },
  mint: { label: '민트', bg: '#EBFBF4', ring: '#BCEFD8', text: '#065F46', moon: '#059669' },
  peach: { label: '피치', bg: '#FFF2EB', ring: '#FCD6C0', text: '#9A3412', moon: '#EA580C' },
  lavender: { label: '라벤더', bg: '#F4F0FF', ring: '#DDD2FE', text: '#5B21B6', moon: '#7C3AED' },
  white: { label: '화이트', bg: '#FFFFFF', ring: '#E2E8F0', text: '#0F172A', moon: '#F59E0B' },
  navy: { label: '밤하늘', bg: '#111B2E', ring: '#2A3B5E', text: '#F8FAFC', moon: '#FBBF24' },
};

export function renderYoutubeProfile(
  canvas: HTMLCanvasElement,
  config: ProfileConfig,
  size = 800
) {
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const palette = PROFILE_BG_MAP[config.bgId];
  const unit = size / 800;

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.scale(unit, unit);

  // Background fill
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, 800, 800);

  // Subtle decorative inner ring (visible inside YouTube circular crop)
  ctx.strokeStyle = palette.ring;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(400, 400, 356, 0, Math.PI * 2);
  ctx.stroke();

  const hasLabel = config.labelText.trim().length > 0;
  const yShift = hasLabel ? -42 : 0;
  const s = config.scale;

  if (config.subject === 'duo') {
    drawManduWarm(ctx, 400 - 210 * s, 400 + yShift - 145 * s, 3.9 * s);
    drawJollaMan(ctx, 400 + 38 * s, 400 + yShift - 145 * s, 3.8 * s, {
      shoeColor: '#EA5B76',
      actionPose: false,
    });
  } else if (config.subject === 'monogram') {
    drawMoonGlyph(ctx, 400, 310 + yShift, 68 * s, palette.moon);
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.text;
    ctx.font = `800 ${Math.round(108 * s)}px ${FONT_DISPLAY}`;
    ctx.fillText('HAEBOL', 400, 488 + yShift);
    ctx.textAlign = 'left';
  } else if (config.subject === 'manduWarm') {
    drawManduWarm(ctx, 400 - 220 * s, 400 + yShift - 190 * s, 5.0 * s);
  } else if (config.subject === 'manduWhite') {
    drawManduWhite(ctx, 400 - 210 * s, 400 + yShift - 190 * s, 5.0 * s);
  } else if (config.subject === 'jollaPink') {
    drawJollaMan(ctx, 400 - 160 * s, 400 + yShift - 195 * s, 5.1 * s, {
      shoeColor: '#EA5B76',
      actionPose: false,
    });
  } else if (config.subject === 'jollaPurple') {
    drawJollaMan(ctx, 400 - 160 * s, 400 + yShift - 195 * s, 5.1 * s, {
      shoeColor: '#8B2CF5',
      actionPose: true,
    });
  }

  if (hasLabel) {
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.text;
    ctx.font = `800 66px ${FONT_DISPLAY}`;
    ctx.fillText(config.labelText.trim(), 400, 650);
    ctx.textAlign = 'left';
  }

  ctx.restore();
}

const THUMB_THEMES: Record<
  ThumbnailThemeId,
  {
    bg: string;
    accentSoft: string;
    cardBg: string;
    cardBorder: string;
    tagBg: string;
    tagText: string;
    headline: string;
    subline: string;
    badgeBg: string;
    badgeText: string;
  }
> = {
  sky: {
    bg: '#EAF4FF',
    accentSoft: '#CFE5FF',
    cardBg: '#FFFFFF',
    cardBorder: '#BFDBFE',
    tagBg: '#2563EB',
    tagText: '#FFFFFF',
    headline: '#0F172A',
    subline: '#475569',
    badgeBg: '#EFF6FF',
    badgeText: '#1D4ED8',
  },
  cream: {
    bg: '#FDF5E6',
    accentSoft: '#FDE4BA',
    cardBg: '#FFFFFF',
    cardBorder: '#F3D8B6',
    tagBg: '#EA580C',
    tagText: '#FFFFFF',
    headline: '#291F18',
    subline: '#6B5544',
    badgeBg: '#FFF7ED',
    badgeText: '#C2410C',
  },
  mint: {
    bg: '#E8FBF3',
    accentSoft: '#BDF2DA',
    cardBg: '#FFFFFF',
    cardBorder: '#A7F3D0',
    tagBg: '#059669',
    tagText: '#FFFFFF',
    headline: '#064E3B',
    subline: '#3B6E5F',
    badgeBg: '#ECFDF5',
    badgeText: '#047857',
  },
  lavender: {
    bg: '#F3EEFF',
    accentSoft: '#DDD2FE',
    cardBg: '#FFFFFF',
    cardBorder: '#D8B4FE',
    tagBg: '#7C3AED',
    tagText: '#FFFFFF',
    headline: '#1E1B4B',
    subline: '#5B5482',
    badgeBg: '#F5F3FF',
    badgeText: '#6D28D9',
  },
  navy: {
    bg: '#0F172A',
    accentSoft: '#1E293B',
    cardBg: '#172238',
    cardBorder: '#334155',
    tagBg: '#F59E0B',
    tagText: '#0F172A',
    headline: '#F8FAFC',
    subline: '#CBD5E1',
    badgeBg: '#1E293B',
    badgeText: '#FDE68A',
  },
};

export function renderYoutubeThumbnail(
  canvas: HTMLCanvasElement,
  config: ThumbnailConfig
) {
  const W = 1280;
  const H = 720;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const t = THUMB_THEMES[config.theme];

  // Background
  ctx.fillStyle = t.bg;
  ctx.fillRect(0, 0, W, H);

  // Soft decorative circle on right behind character
  ctx.fillStyle = t.accentSoft;
  ctx.beginPath();
  ctx.arc(1030, 390, 290, 0, Math.PI * 2);
  ctx.fill();

  // Left structured content panel
  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.08)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = t.cardBg;
  drawRoundedRect(ctx, 56, 56, 760, 608, 36);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = t.cardBorder;
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 56, 56, 760, 608, 36);
  ctx.stroke();

  // Series tag block
  const series = config.seriesTag.trim() || '해볼클래스 EP.01';
  ctx.font = `700 28px ${FONT_BODY}`;
  const tagW = Math.max(180, ctx.measureText(series).width + 52);
  ctx.fillStyle = t.tagBg;
  drawRoundedRect(ctx, 108, 108, tagW, 56, 14);
  ctx.fill();

  ctx.fillStyle = t.tagText;
  ctx.fillText(series, 134, 146);

  // Main headline (up to 3 crisp bold lines)
  ctx.fillStyle = t.headline;
  ctx.font = `800 76px ${FONT_BODY}`;
  const lines = wrapTextLines(ctx, config.headline.trim() || '쉽게 시작하는\n첫 한국어 수업', 656).slice(0, 3);
  let lineY = lines.length <= 2 ? 294 : 264;
  for (const line of lines) {
    ctx.fillText(line, 108, lineY);
    lineY += 98;
  }

  // Subline
  if (config.subline.trim()) {
    ctx.fillStyle = t.subline;
    ctx.font = `600 32px ${FONT_BODY}`;
    ctx.fillText(config.subline.trim(), 108, 564);
  }

  // Bottom brand signature inside card
  drawMoonGlyph(ctx, 118, 616, 10, '#F59E0B');
  ctx.fillStyle = t.subline;
  ctx.font = `700 24px ${FONT_DISPLAY}`;
  ctx.fillText('HAEBOL  ·  haebol.com', 138, 624);

  // Right mascot spotlight
  const isMandu = config.mascot === 'manduWarm' || config.mascot === 'manduWhite';
  drawMascotByVariant(
    ctx,
    config.mascot,
    isMandu ? 842 : 898,
    isMandu ? 210 : 196,
    isMandu ? 4.4 : 4.6
  );

  // Top-right short highlight callout if provided
  if (config.badgeText.trim()) {
    ctx.font = `700 26px ${FONT_BODY}`;
    const bw = ctx.measureText(config.badgeText.trim()).width + 44;
    const bx = W - bw - 56;
    ctx.fillStyle = t.badgeBg;
    drawRoundedRect(ctx, bx, 56, bw, 54, 14);
    ctx.fill();
    ctx.strokeStyle = t.cardBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = t.badgeText;
    ctx.fillText(config.badgeText.trim(), bx + 22, 92);
  }
}
