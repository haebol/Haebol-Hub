/**
 * Renders the complete HAEBOL Brand Architecture & Story Guide directly onto
 * an HTMLCanvasElement at 2x Retina DPI (1840 x 2540px) so it displays
 * immediately without base64 decode failures and downloads as a crisp PNG.
 */

import {
  FONT_BODY,
  FONT_DISPLAY,
  drawJollaMan,
  drawManduWarm,
  drawRoundedRect,
  wrapTextLines,
} from './canvasCharacters';

export const BRAND_POSTER_WIDTH = 920;
export const BRAND_POSTER_HEIGHT = 1270;

interface ServiceItem {
  name: string;
  tag: string;
  desc: string;
  tint: string;
  border: string;
  tagColor: string;
}

const SERVICE_ITEMS: ServiceItem[] = [
  {
    name: '해볼한국어',
    tag: '한국어 학습',
    desc: '다국어로 배우는 쉬운 한국어',
    tint: '#EFF8F6',
    border: '#CBEAE3',
    tagColor: '#3E8E7E',
  },
  {
    name: '해볼수학',
    tag: '수학 학습',
    desc: '잊을 틈 없는 누적연산',
    tint: '#EFF4FA',
    border: '#D0DCEB',
    tagColor: '#132B4F',
  },
  {
    name: 'J-man한글',
    tag: '한글 콘텐츠',
    desc: '한글 학습 시뮬레이션',
    tint: '#FFF5F6',
    border: '#FECDD3',
    tagColor: '#DC2626',
  },
  {
    name: 'J-man수학',
    tag: '수학 포카',
    desc: '수학 포카, 어디까지 모아봤니?',
    tint: '#F5F3FF',
    border: '#DDD6FE',
    tagColor: '#7C3AED',
  },
  {
    name: '해볼클래스',
    tag: '유튜브',
    desc: '한글부터 수학까지, 재미있게 배우는 교육 콘텐츠',
    tint: '#F8FAFC',
    border: '#E2E8F0',
    tagColor: '#475569',
  },
  {
    name: '해볼의 기록생활',
    tag: '블로그',
    desc: '배우고, 기록하고, 만들어나가는 일상',
    tint: '#FAF6EE',
    border: '#EAE0CC',
    tagColor: '#8C6D46',
  },
];

const DOMAINS = [
  { host: 'haebol.com', label: '통합 허브' },
  { host: 'ko.haebol.com', label: '해볼한국어' },
  { host: 'math.haebol.com', label: '해볼수학' },
  { host: 'jk.haebol.com', label: 'J-man한글' },
  { host: 'jm.haebol.com', label: 'J-man수학' },
];

const ROLES = [
  {
    title: '해볼',
    text: '해볼은 체계적인 학습 시스템과 교육자료를 만듭니다.',
  },
  {
    title: 'J-man',
    text: 'J-man은 캐릭터를 중심으로 재미있는 학습 콘텐츠를 선보입니다.',
  },
  {
    title: '해볼클래스',
    text: '해볼클래스는 해볼과 J-man의 교육 콘텐츠를 영상으로 확장합니다.',
  },
  {
    title: '해볼의 기록생활',
    text: '해볼의 기록생활은 콘텐츠 제작 과정과 교육 경험을 기록하고 축적하는 공간입니다.',
  },
];

const ORIGIN_PARAGRAPHS = [
  '한국어를 갑자기 배우게 된 외국인 및 다문화 학습자를 위한 자료를 만들기 시작했습니다.',
  '한글과 필수 교실 한국어, 나아가 한국어로 교과학습을 해야 하는 학생을 위한 자료를 만들기 시작했습니다.',
  '기초학력 및 협력강사, 초등 한국어 강사의 경험을 살려 현장 밀착형 쉽고 재미있는 교육자료를 만들어가고 있습니다.',
];

function drawSectionHeading(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  title: string
) {
  ctx.fillStyle = '#0F172A';
  ctx.font = `700 20px ${FONT_BODY}`;
  ctx.fillText(title, x, y);
}

export function renderBrandPosterToCanvas(canvas: HTMLCanvasElement) {
  const width = BRAND_POSTER_WIDTH;
  const height = BRAND_POSTER_HEIGHT;
  const dpr = 2;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  // 1. Clean light canvas background with soft pastel ambient accents
  ctx.fillStyle = '#F6F8FB';
  ctx.fillRect(0, 0, width, height);

  const glow1 = ctx.createRadialGradient(180, 120, 20, 180, 120, 320);
  glow1.addColorStop(0, 'rgba(219, 234, 254, 0.55)');
  glow1.addColorStop(1, 'rgba(219, 234, 254, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  const glow2 = ctx.createRadialGradient(760, 1100, 20, 760, 1100, 340);
  glow2.addColorStop(0, 'rgba(237, 233, 254, 0.55)');
  glow2.addColorStop(1, 'rgba(237, 233, 254, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // 2. Main crisp white poster card sheet
  const pad = 34;
  const sheetX = pad;
  const sheetY = pad;
  const sheetW = width - pad * 2;
  const sheetH = height - pad * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.07)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, sheetX, sheetY, sheetW, sheetH, 28);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.25;
  drawRoundedRect(ctx, sheetX, sheetY, sheetW, sheetH, 28);
  ctx.stroke();

  const innerX = sheetX + 46;
  const innerW = sheetW - 92;

  // 3. Header banner section
  const headerY = sheetY + 38;
  const headerH = 136;
  ctx.fillStyle = '#FAFBFD';
  drawRoundedRect(ctx, innerX, headerY, innerW, headerH, 20);
  ctx.fill();
  ctx.strokeStyle = '#E8EEF5';
  ctx.lineWidth = 1;
  ctx.stroke();

  drawManduWarm(ctx, innerX + 34, headerY + 36, 0.84);
  drawJollaMan(ctx, innerX + innerW - 102, headerY + 29, 1.08, {
    shoeColor: '#EA5B76',
    actionPose: false,
  });

  const headerSubtitle = 'HAEBOL  |  전체 브랜드';
  ctx.font = `600 14px ${FONT_BODY}`;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748B';
  ctx.fillText(headerSubtitle, width / 2, headerY + 51);

  ctx.fillStyle = '#0F172A';
  ctx.font = `800 34px ${FONT_DISPLAY}`;
  ctx.fillText('HAEBOL', width / 2, headerY + 90);

  ctx.fillStyle = '#475569';
  ctx.font = `500 16px ${FONT_BODY}`;
  ctx.fillText('배우고, 만들고, 성장하는 교육 콘텐츠', width / 2, headerY + 118);

  ctx.textAlign = 'left';

  // 4. Section 1: 전체 서비스 구성
  let cursorY = headerY + headerH + 44;
  drawSectionHeading(ctx, innerX, cursorY, '전체 서비스 구성');
  cursorY += 18;

  const colGap = 14;
  const rowGap = 12;
  const cardW = (innerW - colGap) / 2;
  const cardH = 74;

  SERVICE_ITEMS.forEach((item, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const cx = innerX + col * (cardW + colGap);
    const cy = cursorY + row * (cardH + rowGap);

    ctx.fillStyle = item.tint;
    drawRoundedRect(ctx, cx, cy, cardW, cardH, 14);
    ctx.fill();
    ctx.strokeStyle = item.border;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = `700 15.5px ${FONT_BODY}`;
    ctx.fillText(item.name, cx + 18, cy + 29);

    const nameW = ctx.measureText(item.name).width;
    ctx.fillStyle = '#CBD5E1';
    ctx.font = `400 13px ${FONT_BODY}`;
    ctx.fillText('|', cx + 18 + nameW + 9, cy + 29);

    ctx.fillStyle = item.tagColor;
    ctx.font = `600 13px ${FONT_BODY}`;
    ctx.fillText(item.tag, cx + 18 + nameW + 21, cy + 29);

    ctx.fillStyle = '#475569';
    ctx.font = `400 13.5px ${FONT_BODY}`;
    ctx.fillText(item.desc, cx + 18, cy + 54);
  });

  cursorY += 3 * cardH + 2 * rowGap + 44;

  // 5. Section 2: 도메인 구성
  drawSectionHeading(ctx, innerX, cursorY, '도메인 구성');
  cursorY += 18;

  const domainBoxH = 122;
  ctx.fillStyle = '#FAFBFD';
  drawRoundedRect(ctx, innerX, cursorY, innerW, domainBoxH, 16);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.stroke();

  const domainColW = innerW / 5;
  DOMAINS.forEach((dom, i) => {
    const dx = innerX + i * domainColW;
    if (i > 0) {
      ctx.strokeStyle = '#E8EEF5';
      ctx.beginPath();
      ctx.moveTo(dx, cursorY + 18);
      ctx.lineTo(dx, cursorY + 76);
      ctx.stroke();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F172A';
    ctx.font = `700 13.5px ${FONT_DISPLAY}`;
    ctx.fillText(dom.host, dx + domainColW / 2, cursorY + 42);

    ctx.fillStyle = '#64748B';
    ctx.font = `500 13px ${FONT_BODY}`;
    ctx.fillText(dom.label, dx + domainColW / 2, cursorY + 64);
  });

  ctx.textAlign = 'center';
  ctx.strokeStyle = '#E8EEF5';
  ctx.beginPath();
  ctx.moveTo(innerX + 20, cursorY + 86);
  ctx.lineTo(innerX + innerW - 20, cursorY + 86);
  ctx.stroke();

  ctx.fillStyle = '#64748B';
  ctx.font = `500 13px ${FONT_BODY}`;
  ctx.fillText(
    '유튜브와 블로그는 통합 허브 하단에 연결되어 있습니다.',
    innerX + innerW / 2,
    cursorY + 108
  );
  ctx.textAlign = 'left';

  cursorY += domainBoxH + 44;

  // 6. Section 3: 브랜드 역할 구분
  drawSectionHeading(ctx, innerX, cursorY, '브랜드 역할 구분');
  cursorY += 18;

  const roleBoxH = 148;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, innerX, cursorY, innerW, roleBoxH, 16);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.stroke();

  const roleRowH = roleBoxH / ROLES.length;
  ROLES.forEach((role, i) => {
    const ry = cursorY + i * roleRowH;
    if (i > 0) {
      ctx.strokeStyle = '#F1F5F9';
      ctx.beginPath();
      ctx.moveTo(innerX + 20, ry);
      ctx.lineTo(innerX + innerW - 20, ry);
      ctx.stroke();
    }

    ctx.fillStyle = '#1E293B';
    ctx.font = `700 14px ${FONT_BODY}`;
    ctx.fillText(role.title, innerX + 22, ry + 24);

    ctx.fillStyle = '#475569';
    ctx.font = `400 14px ${FONT_BODY}`;
    ctx.fillText(role.text, innerX + 156, ry + 24);
  });

  cursorY += roleBoxH + 44;

  // 7. Section 4: 시작 배경
  drawSectionHeading(ctx, innerX, cursorY, '시작 배경');
  cursorY += 18;

  const originH = 198;
  ctx.fillStyle = '#FFFDF7';
  drawRoundedRect(ctx, innerX, cursorY, innerW, originH, 18);
  ctx.fill();
  ctx.strokeStyle = '#FDE68A';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.font = `400 14.5px ${FONT_BODY}`;

  let textY = cursorY + 34;
  const textMaxW = innerW - 110;
  ORIGIN_PARAGRAPHS.forEach((paragraph) => {
    const lines = wrapTextLines(ctx, paragraph, textMaxW);
    lines.forEach((line, lineIdx) => {
      if (lineIdx === 0) {
        ctx.fillStyle = '#D97706';
        ctx.fillText('·', innerX + 22, textY);
      }
      ctx.fillStyle = '#334155';
      ctx.fillText(line, innerX + 36, textY);
      textY += 23;
    });
    textY += 7;
  });

  drawJollaMan(ctx, innerX + innerW - 76, cursorY + originH - 78, 0.9, {
    shoeColor: '#8B2CF5',
    actionPose: true,
  });

  // Footer signature inside poster
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94A3B8';
  ctx.font = `500 12.5px ${FONT_DISPLAY}`;
  ctx.fillText(
    'haebol.com  ·  HAEBOL Education Hub',
    width / 2,
    sheetY + sheetH - 22
  );
}
