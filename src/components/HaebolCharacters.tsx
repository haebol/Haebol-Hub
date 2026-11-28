import type { SVGProps } from 'react';

/**
 * 해볼요정 / 해볼만두 (Flat Matte Lineless Warm Cream + Smiling Sun)
 * Clean flat vector illustration with zero gloss, zero 3D shading, and zero outer strokes.
 */
export function HaebolManduWarm(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 88 76" fill="none" aria-hidden="true" {...props}>
      {/* Flat subtle dumpling crown pleats */}
      <ellipse
        cx="38.2"
        cy="21.5"
        rx="6"
        ry="7"
        transform="rotate(-16 38.2 21.5)"
        fill="#EEDDC0"
      />
      <ellipse
        cx="55.8"
        cy="21.5"
        rx="6"
        ry="7"
        transform="rotate(16 55.8 21.5)"
        fill="#EEDDC0"
      />
      <ellipse cx="47" cy="18.2" rx="6.4" ry="8.2" fill="#F2E3C9" />

      {/* Flat warm cream dumpling body */}
      <path
        d="M47 19.5C30.8 19.5 19.5 31.4 19.5 46C19.5 60.2 31.6 67.5 47 67.5C62.4 67.5 74.5 60.2 74.5 46C74.5 31.4 63.2 19.5 47 19.5Z"
        fill="#F8EEDB"
      />

      {/* Flat subtle pleat notches */}
      <path
        d="M40.5 22.8L42.2 25.8M47 21.2V24.8M53.5 22.8L51.8 25.8"
        stroke="#DFC9A4"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Flat matte eyes */}
      <ellipse cx="37.4" cy="42.4" rx="4.2" ry="4.6" fill="#2A1D17" />
      <circle cx="36" cy="40.8" r="1.35" fill="#FFFFFF" />

      <ellipse cx="56.6" cy="42.4" rx="4.2" ry="4.6" fill="#2A1D17" />
      <circle cx="55.2" cy="40.8" r="1.35" fill="#FFFFFF" />

      {/* Flat soft rosy cheeks */}
      <ellipse cx="30.8" cy="49.2" rx="4.6" ry="2.6" fill="#F6B2BC" />
      <ellipse cx="63.2" cy="49.2" rx="4.6" ry="2.6" fill="#F6B2BC" />

      {/* Cheerful smile */}
      <path
        d="M42 47.9C42 47.4 42.5 47.1 43.1 47.1H50.9C51.5 47.1 52 47.4 52 47.9C52 52 49.8 54.6 47 54.6C44.2 54.6 42 52 42 47.9Z"
        fill="#963450"
      />
      <path
        d="M43.9 51.7C44.7 50.6 45.8 50.1 47 50.1C48.2 50.1 49.3 50.6 50.1 51.7C49.3 53.4 48.2 54.2 47 54.2C45.8 54.2 44.7 53.4 43.9 51.7Z"
        fill="#F3839B"
      />

      {/* Flat right hand */}
      <ellipse cx="70" cy="51.4" rx="4.4" ry="4.8" fill="#F2E3C9" />

      {/* Flat smiling sun held on left */}
      <g transform="translate(3, 35)">
        <path
          d="M16 1.5L18.2 6.4L13.8 6.4Z M16 30.5L18.2 25.6L13.8 25.6Z M1.5 16L6.4 13.8L6.4 18.2Z M30.5 16L25.6 13.8L25.6 18.2Z M5.7 5.7L10.4 7.8L7.8 10.4Z M26.3 5.7L24.2 10.4L21.6 7.8Z M5.7 26.3L7.8 21.6L10.4 24.2Z M26.3 26.3L21.6 24.2L24.2 21.6Z"
          fill="#F59E0B"
        />
        <circle cx="16" cy="16" r="10.2" fill="#FCD34D" />
        <circle cx="13.2" cy="14.3" r="1.15" fill="#451A03" />
        <circle cx="18.8" cy="14.3" r="1.15" fill="#451A03" />
        <ellipse cx="11.2" cy="16.8" rx="1.5" ry="0.85" fill="#F43F5E" opacity="0.45" />
        <ellipse cx="20.8" cy="16.8" rx="1.5" ry="0.85" fill="#F43F5E" opacity="0.45" />

        {/* Flat left dumpling hand hugging sun */}
        <ellipse
          cx="19.2"
          cy="17.2"
          rx="5"
          ry="2.9"
          transform="rotate(20 19.2 17.2)"
          fill="#F2E3C9"
        />
      </g>
    </svg>
  );
}

/**
 * 해볼요정 / 해볼만두 (Flat Matte Lineless Soft White + Winking Expression + Golden Orb)
 * Clean flat vector illustration with zero gloss, zero 3D shading, and zero outer strokes.
 */
export function HaebolManduWhite(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 84 76" fill="none" aria-hidden="true" {...props}>
      {/* Flat subtle crown pleats */}
      <ellipse
        cx="35.6"
        cy="21.5"
        rx="5.8"
        ry="6.8"
        transform="rotate(-16 35.6 21.5)"
        fill="#E2E8F0"
      />
      <ellipse
        cx="52.4"
        cy="21.5"
        rx="5.8"
        ry="6.8"
        transform="rotate(16 52.4 21.5)"
        fill="#E2E8F0"
      />
      <ellipse cx="44" cy="18.2" rx="6.2" ry="8" fill="#E8EEF5" />

      {/* Flat soft off-white body (visible cleanly on white cards without outline) */}
      <path
        d="M44 19.5C28.2 19.5 17 31.4 17 45.8C17 59.8 28.8 67 44 67C59.2 67 71 59.8 71 45.8C71 31.4 59.8 19.5 44 19.5Z"
        fill="#EEF2F7"
      />

      {/* Flat subtle pleat notches */}
      <path
        d="M37.8 22.8L39.4 25.8M44 21.2V24.8M50.2 22.8L48.6 25.8"
        stroke="#CBD5E1"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Left Eye (Flat matte round eye) */}
      <ellipse cx="34.4" cy="42.2" rx="4.1" ry="4.5" fill="#231815" />
      <circle cx="33.1" cy="40.7" r="1.3" fill="#FFFFFF" />

      {/* Right Eye (Cute Happy Wink) */}
      <path
        d="M48.4 42.6C50.2 38.6 55.6 38.6 57.6 42.4"
        stroke="#271B17"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Flat soft pink blush cheeks */}
      <ellipse cx="28" cy="49.2" rx="4.8" ry="2.7" fill="#F8BAC5" />
      <ellipse cx="59.2" cy="48.8" rx="4.8" ry="2.7" fill="#F8BAC5" />

      {/* Happy smile */}
      <path
        d="M39.2 48.2C39.2 47.7 39.7 47.4 40.3 47.4H47.7C48.3 47.4 48.8 47.7 48.8 48.2C48.8 52.1 46.7 54.5 44 54.5C41.3 54.5 39.2 52.1 39.2 48.2Z"
        fill="#8E2B46"
      />
      <path
        d="M41.1 51.8C41.9 50.8 42.9 50.3 44 50.3C45.1 50.3 46.1 50.8 46.9 51.8C46.1 53.4 45.1 54.1 44 54.1C42.9 54.1 41.9 53.4 41.1 51.8Z"
        fill="#F47D96"
      />

      {/* Flat right hand */}
      <ellipse cx="66.6" cy="51.4" rx="4.3" ry="4.7" fill="#E2E8F0" />

      {/* Flat golden orb held on left */}
      <circle cx="17.5" cy="52" r="9.4" fill="#FBBF24" />

      {/* Flat left hand hugging orb */}
      <ellipse
        cx="20.6"
        cy="53.6"
        rx="5"
        ry="2.8"
        transform="rotate(20 20.6 53.6)"
        fill="#E2E8F0"
      />
    </svg>
  );
}

/**
 * J-man (Pink-Shoes Cheer Pose)
 */
export function JollaManPink(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 76" fill="none" aria-hidden="true" {...props}>
      <ellipse cx="32" cy="69" rx="14" ry="3.2" fill="#E2E8F0" opacity="0.7" />
      <path
        d="M31.5 12C33.5 8.2 38.2 8.8 37.8 12.6"
        stroke="#162033"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M32 41L17 31.5M32 41L47 31.5"
        stroke="#162033"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M32 34.5V51.5M32 51.5L23.5 64M32 51.5L40.5 64"
        stroke="#162033"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15.8" cy="30.6" r="3.4" fill="#FFFFFF" stroke="#162033" strokeWidth="2.3" />
      <circle cx="48.2" cy="30.6" r="3.4" fill="#FFFFFF" stroke="#162033" strokeWidth="2.3" />
      <circle cx="32" cy="23.5" r="11.2" fill="#FFFFFF" stroke="#162033" strokeWidth="3.2" />
      <circle cx="28.3" cy="22" r="1.55" fill="#162033" />
      <circle cx="35.7" cy="22" r="1.55" fill="#162033" />
      <path
        d="M28.2 26.2C29.4 28.1 34.6 28.1 35.8 26.2"
        stroke="#162033"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <ellipse cx="22.2" cy="65.2" rx="5.2" ry="3.1" fill="#EA5B76" stroke="#162033" strokeWidth="2.3" />
      <ellipse cx="41.8" cy="65.2" rx="5.2" ry="3.1" fill="#EA5B76" stroke="#162033" strokeWidth="2.3" />
    </svg>
  );
}

/**
 * J-man (Purple-Shoes Action Pose)
 */
export function JollaManPurple(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 76" fill="none" aria-hidden="true" {...props}>
      <ellipse cx="32" cy="69" rx="16" ry="3.2" fill="#E2E8F0" opacity="0.7" />
      <path
        d="M31.5 11.8C33.8 7.8 38.6 8.5 38 12.6"
        stroke="#162033"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M32 40.5L16.8 46.8M32 40.5L46.2 33.2"
        stroke="#162033"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M32 34.5V51.2M32 51.2L22.5 56.5L17.5 64M32 51.2L41.5 56.5L46.5 64"
        stroke="#162033"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15.5" cy="47.4" r="3.5" fill="#FFFFFF" stroke="#162033" strokeWidth="2.3" />
      <circle cx="47.4" cy="32.5" r="3.5" fill="#FFFFFF" stroke="#162033" strokeWidth="2.3" />
      <circle cx="32" cy="23.5" r="11.2" fill="#FFFFFF" stroke="#162033" strokeWidth="3.2" />
      <circle cx="28.3" cy="22" r="1.55" fill="#162033" />
      <circle cx="35.7" cy="22" r="1.55" fill="#162033" />
      <path
        d="M28.2 26.2C29.4 28.1 34.6 28.1 35.8 26.2"
        stroke="#162033"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <ellipse cx="16.2" cy="65.2" rx="5.5" ry="3.1" fill="#8B2CF5" stroke="#162033" strokeWidth="2.3" />
      <ellipse cx="47.8" cy="65.2" rx="5.5" ry="3.1" fill="#8B2CF5" stroke="#162033" strokeWidth="2.3" />
    </svg>
  );
}
