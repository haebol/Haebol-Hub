import type { SVGProps } from 'react';

export function YoutubeBrandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="2"
        y="4.5"
        width="20"
        height="15"
        rx="4.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M10.2 9.2L15.1 12L10.2 14.8V9.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function NaverBlogBrandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="2.5"
        y="3"
        width="19"
        height="17"
        rx="4.2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8.4 15.2V8.8H10.15L13.85 13.75V8.8H15.6V15.2H13.85L10.15 10.25V15.2H8.4Z"
        fill="currentColor"
      />
    </svg>
  );
}
