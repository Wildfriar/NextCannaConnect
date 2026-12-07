import type { SVGProps } from 'react';

// Category icons — simple stroked line icons in Lucide/Heroicons style.
export function CatIcon({ name, ...rest }: { name: string } & SVGProps<SVGSVGElement>) {
  const stroke: SVGProps<SVGSVGElement> = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    viewBox: '0 0 24 24',
    ...rest,
  };
  switch (name) {
    case 'sprout':
      return (
        <svg {...stroke}>
          <path d="M7 20h10" />
          <path d="M12 20c0-6 0-8 4-10" />
          <path d="M12 14c-4-1-6-3-6-6 3 0 5 1 6 4" />
          <path d="M12 20c0-4-1-6-4-7" />
        </svg>
      );
    case 'factory':
      return (
        <svg {...stroke}>
          <path d="M3 20V9l5 3V9l5 3V9l5 3v8H3z" />
          <path d="M9 20v-4M15 20v-4" />
        </svg>
      );
    case 'beaker':
      return (
        <svg {...stroke}>
          <path d="M9 3h6M10 3v6l-4 8a2 2 0 0 0 2 3h8a2 2 0 0 0 2-3l-4-8V3" />
          <path d="M8 14h8" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...stroke}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 13h18" />
        </svg>
      );
    case 'package':
      return (
        <svg {...stroke}>
          <path d="M3 7l9-4 9 4v10l-9 4-9-4V7z" />
          <path d="M3 7l9 4 9-4M12 11v10" />
        </svg>
      );
    case 'storefront':
      return (
        <svg {...stroke}>
          <path d="M3 10h18l-1-5H4l-1 5z" />
          <path d="M4 10v10h16V10" />
          <path d="M9 20v-5h6v5" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...stroke}>
          <rect x="2" y="7" width="12" height="9" rx="1" />
          <path d="M14 10h4l3 3v3h-7z" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </svg>
      );
    case 'microscope':
      return (
        <svg {...stroke}>
          <path d="M6 20h12" />
          <path d="M9 18a5 5 0 0 1 5-5" />
          <path d="M13 7l4 4-2 2-4-4z" />
          <path d="M11 5l2-2 4 4-2 2" />
          <path d="M7 20v-3h4v3" />
        </svg>
      );
    case 'scale':
      return (
        <svg {...stroke}>
          <path d="M12 3v18" />
          <path d="M6 21h12" />
          <path d="M5 8h14" />
          <path d="M7 8l-3 7a3 3 0 0 0 6 0z" />
          <path d="M17 8l-3 7a3 3 0 0 0 6 0z" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...stroke}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      );
    case 'building':
      return (
        <svg {...stroke}>
          <path d="M4 20V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15" />
          <path d="M14 20v-9h6v9" />
          <path d="M4 20h16" />
          <path d="M7 7h3M7 11h3M7 15h3M17 14h0M17 17h0" />
        </svg>
      );
    case 'bank':
      return (
        <svg {...stroke}>
          <path d="M3 10l9-6 9 6" />
          <path d="M5 10v9h14v-9" />
          <path d="M8 19v-6M12 19v-6M16 19v-6" />
          <path d="M3 21h18" />
        </svg>
      );
    default:
      return <svg {...stroke} />;
  }
}

// Navigational / UI icons
export const IconMapPin = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
  </svg>
);

export const IconCategory = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M7 10h4M7 14h7" />
  </svg>
);

export const IconArrow = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconSearch = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </svg>
);

export const IconChev = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
    <path d="M2.5 4.5 6 8l3.5-3.5" />
  </svg>
);

export const IconCheck = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 29 29" aria-label="Verified" {...props}>
    <rect x="1.4" y="2.1" width="24.9" height="24.9" rx="4" fill="#D5AE40" stroke="#B88F1F" strokeWidth={0.8} />
    <path d="M27 5.8 12.7 20.3 7 14.4l2.1-2 3.6 3.8L25.5 3.2z" fill="#fff" />
  </svg>
);

export const IconLock = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const IconEmail = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const IconGlobe = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);

export const IconClock = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const IconInfinity = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
    <path d="M6 12a3.5 3.5 0 0 1 5-3l5 6a3.5 3.5 0 1 0 0-6l-5 6a3.5 3.5 0 1 1 0-6" />
  </svg>
);
