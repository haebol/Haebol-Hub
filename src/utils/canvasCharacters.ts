/**
 * Shared Canvas 2D drawing primitives and crisp vector mascot renderers
 * for HAEBOL Brand Poster and YouTube Launch Studio assets.
 */

export const FONT_DISPLAY =
  '"Plus Jakarta Sans", "Pretendard Variable", "Pretendard", "Noto Sans KR", sans-serif';
export const FONT_BODY =
  '"Pretendard Variable", "Pretendard", "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif';

export type MascotVariant =
  | 'manduWarm'
  | 'manduWhite'
  | 'jollaPink'
  | 'jollaPurple';

/**
 * Cross-browser rounded rectangle path (works even without native ctx.roundRect).
 */
export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function drawMoonGlyph(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color = '#F59E0B'
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0.35 * Math.PI, 1.75 * Math.PI, false);
  ctx.arc(
    cx + r * 0.45,
    cy - r * 0.15,
    r * 0.78,
    1.65 * Math.PI,
    0.45 * Math.PI,
    true
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const allLines: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      allLines.push('');
      continue;
    }
    const words = para.split(' ');
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) allLines.push(current);
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) allLines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) allLines.push(current);
  }

  return allLines;
}

/**
 * 해볼요정 / 해볼만두 (Flat Matte Lineless Warm Cream + Smiling Sun) — base box ~88x76
 */
export function drawManduWarm(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Flat crown pleats
  ctx.fillStyle = '#EEDDC0';
  ctx.save();
  ctx.translate(38.2, 21.5);
  ctx.rotate(-0.28);
  ctx.beginPath();
  ctx.ellipse(0, 0, 6, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(55.8, 21.5);
  ctx.rotate(0.28);
  ctx.beginPath();
  ctx.ellipse(0, 0, 6, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#F2E3C9';
  ctx.beginPath();
  ctx.ellipse(47, 18.2, 6.4, 8.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flat warm cream body
  ctx.fillStyle = '#F8EEDB';
  ctx.beginPath();
  ctx.ellipse(47, 44.5, 27.5, 23.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle flat pleat notches
  ctx.strokeStyle = '#DFC9A4';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(40.5, 22.8);
  ctx.lineTo(42.2, 25.8);
  ctx.moveTo(47, 21.2);
  ctx.lineTo(47, 24.8);
  ctx.moveTo(53.5, 22.8);
  ctx.lineTo(51.8, 25.8);
  ctx.stroke();

  // Flat matte eyes
  ctx.fillStyle = '#2A1D17';
  ctx.beginPath();
  ctx.ellipse(37.4, 42.4, 4.2, 4.6, 0, 0, Math.PI * 2);
  ctx.ellipse(56.6, 42.4, 4.2, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(36, 40.8, 1.35, 0, Math.PI * 2);
  ctx.arc(55.2, 40.8, 1.35, 0, Math.PI * 2);
  ctx.fill();

  // Flat blush
  ctx.fillStyle = '#F6B2BC';
  ctx.beginPath();
  ctx.ellipse(30.8, 49.2, 4.6, 2.6, 0, 0, Math.PI * 2);
  ctx.ellipse(63.2, 49.2, 4.6, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.fillStyle = '#963450';
  ctx.beginPath();
  ctx.arc(47, 47.8, 5, 0, Math.PI, false);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#F3839B';
  ctx.beginPath();
  ctx.ellipse(47, 51.6, 3.1, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flat right hand
  ctx.fillStyle = '#F2E3C9';
  ctx.beginPath();
  ctx.ellipse(70, 51.4, 4.4, 4.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flat smiling sun on left
  ctx.save();
  ctx.translate(19, 51);
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 4);
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(0, -14.5);
    ctx.lineTo(2.2, -9.6);
    ctx.lineTo(-2.2, -9.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = '#FCD34D';
  ctx.beginPath();
  ctx.arc(0, 0, 10.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#451A03';
  ctx.beginPath();
  ctx.arc(-2.8, -1.6, 1.15, 0, Math.PI * 2);
  ctx.arc(2.8, -1.6, 1.15, 0, Math.PI * 2);
  ctx.fill();

  // Flat left hugging hand
  ctx.fillStyle = '#F2E3C9';
  ctx.beginPath();
  ctx.ellipse(3.2, 1.4, 5, 2.9, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

/**
 * 해볼요정 / 해볼만두 (Flat Matte Lineless Soft White + Winking Expression + Golden Orb) — base box ~84x76
 */
export function drawManduWhite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Flat crown pleats
  ctx.fillStyle = '#E2E8F0';
  ctx.save();
  ctx.translate(35.6, 21.5);
  ctx.rotate(-0.28);
  ctx.beginPath();
  ctx.ellipse(0, 0, 5.8, 6.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(52.4, 21.5);
  ctx.rotate(0.28);
  ctx.beginPath();
  ctx.ellipse(0, 0, 5.8, 6.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#E8EEF5';
  ctx.beginPath();
  ctx.ellipse(44, 18.2, 6.2, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flat soft off-white body
  ctx.fillStyle = '#EEF2F7';
  ctx.beginPath();
  ctx.ellipse(44, 44.2, 27, 23, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle flat pleat notches
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(37.8, 22.8);
  ctx.lineTo(39.4, 25.8);
  ctx.moveTo(44, 21.2);
  ctx.lineTo(44, 24.8);
  ctx.moveTo(50.2, 22.8);
  ctx.lineTo(48.6, 25.8);
  ctx.stroke();

  // Left Eye (Flat matte round)
  ctx.fillStyle = '#231815';
  ctx.beginPath();
  ctx.ellipse(34.4, 42.2, 4.1, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(33.1, 40.7, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Right Eye (Cute Happy Wink)
  ctx.strokeStyle = '#271B17';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(48.4, 42.6);
  ctx.quadraticCurveTo(53, 37.6, 57.6, 42.4);
  ctx.stroke();

  // Flat pink blush
  ctx.fillStyle = '#F8BAC5';
  ctx.beginPath();
  ctx.ellipse(28, 49.2, 4.8, 2.7, 0, 0, Math.PI * 2);
  ctx.ellipse(59.2, 48.8, 4.8, 2.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Smile
  ctx.fillStyle = '#8E2B46';
  ctx.beginPath();
  ctx.arc(44, 48, 4.8, 0, Math.PI, false);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#F47D96';
  ctx.beginPath();
  ctx.ellipse(44, 51.7, 3, 1.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flat right hand
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.ellipse(66.6, 51.4, 4.3, 4.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flat golden orb
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.arc(17.5, 52, 9.4, 0, Math.PI * 2);
  ctx.fill();

  // Flat left hand
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.ellipse(20.6, 53.6, 5, 2.8, 0.35, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * J-man (Cheer Pose / Action Pose) — base box ~64x76
 */
export function drawJollaMan(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  options: { shoeColor?: string; actionPose?: boolean } = {}
) {
  const { shoeColor = '#EA5B76', actionPose = false } = options;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Shadow
  ctx.fillStyle = 'rgba(203, 213, 225, 0.55)';
  ctx.beginPath();
  ctx.ellipse(32, 69, actionPose ? 16 : 14, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hair curl
  ctx.strokeStyle = '#162033';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(31.5, 12);
  ctx.quadraticCurveTo(35.5, 7, 37.8, 12.6);
  ctx.stroke();

  // Arms
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  if (actionPose) {
    ctx.moveTo(32, 40.5);
    ctx.lineTo(16.8, 46.8);
    ctx.moveTo(32, 40.5);
    ctx.lineTo(46.2, 33.2);
  } else {
    ctx.moveTo(32, 41);
    ctx.lineTo(17, 31.5);
    ctx.moveTo(32, 41);
    ctx.lineTo(47, 31.5);
  }
  ctx.stroke();

  // Torso & legs
  ctx.lineWidth = 4.4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(32, 34.5);
  ctx.lineTo(32, 51.5);
  if (actionPose) {
    ctx.lineTo(22.5, 56.5);
    ctx.lineTo(17.5, 64);
    ctx.moveTo(32, 51.5);
    ctx.lineTo(41.5, 56.5);
    ctx.lineTo(46.5, 64);
  } else {
    ctx.lineTo(23.5, 64);
    ctx.moveTo(32, 51.5);
    ctx.lineTo(40.5, 64);
  }
  ctx.stroke();

  // Hands
  ctx.fillStyle = '#FFFFFF';
  ctx.lineWidth = 2.3;
  const lh = actionPose ? [15.5, 47.4] : [15.8, 30.6];
  const rh = actionPose ? [47.4, 32.5] : [48.2, 30.6];
  ctx.beginPath();
  ctx.arc(lh[0], lh[1], 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(rh[0], rh[1], 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.fillStyle = '#FFFFFF';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(32, 23.5, 11.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Face
  ctx.fillStyle = '#162033';
  ctx.beginPath();
  ctx.arc(28.3, 22, 1.5, 0, Math.PI * 2);
  ctx.arc(35.7, 22, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.arc(32, 25, 4.2, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();

  // Shoes
  ctx.fillStyle = shoeColor;
  ctx.lineWidth = 2.3;
  const ls = actionPose ? 16.2 : 22.2;
  const rs = actionPose ? 47.8 : 41.8;
  ctx.beginPath();
  ctx.ellipse(ls, 65.2, 5.3, 3.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(rs, 65.2, 5.3, 3.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function drawMascotByVariant(
  ctx: CanvasRenderingContext2D,
  variant: MascotVariant,
  x: number,
  y: number,
  scale: number
) {
  switch (variant) {
    case 'manduWarm':
      drawManduWarm(ctx, x, y, scale);
      break;
    case 'manduWhite':
      drawManduWhite(ctx, x, y, scale);
      break;
    case 'jollaPink':
      drawJollaMan(ctx, x, y, scale, { shoeColor: '#EA5B76', actionPose: false });
      break;
    case 'jollaPurple':
      drawJollaMan(ctx, x, y, scale, { shoeColor: '#8B2CF5', actionPose: true });
      break;
  }
}

export function downloadCanvasAsPng(canvas: HTMLCanvasElement, filename: string) {
  if (canvas.toBlob) {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  } else {
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
