import type { SVGProps } from 'react';

// Custom category icons. Each uses a duotone treatment — a sage-filled accent shape
// under forest strokes — to read as a designed system, not stock glyphs.
export function CatIcon({ name, ...rest }: { name: string } & SVGProps<SVGSVGElement>) {
  const base: SVGProps<SVGSVGElement> = {
    viewBox: '0 0 32 32',
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    ...rest,
  };
  const sage = '#b9cfbf';
  const forest = 'currentColor';
  switch (name) {
    case 'sprout':
      return (
        <svg {...base}>
          <ellipse cx="16" cy="26.5" rx="9" ry="1.5" fill={sage} />
          <path d="M16 26V14" stroke={forest} strokeWidth="1.8" />
          <path d="M16 18c-5 0-8-3-8-7 4 0 7 2 8 6" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M16 14c0-4 2-7 7-8-1 5-3 8-7 9" fill={sage} stroke={forest} strokeWidth="1.6" />
        </svg>
      );
    case 'factory':
      return (
        <svg {...base}>
          <path d="M5 26V13l6 4V13l6 4V13l6 4v9H5z" fill={sage} stroke={forest} strokeWidth="1.6" />
          <rect x="9" y="19" width="2.5" height="5" fill={forest} />
          <rect x="15" y="19" width="2.5" height="5" fill={forest} />
          <rect x="21" y="19" width="2.5" height="5" fill={forest} />
          <path d="M7 13V7h3v6" stroke={forest} strokeWidth="1.6" />
        </svg>
      );
    case 'beaker':
      return (
        <svg {...base}>
          <path d="M12 5h8" stroke={forest} strokeWidth="1.8" />
          <path d="M13 5v6l-5 11a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-11V5" stroke={forest} strokeWidth="1.6" />
          <path d="M10 16l12 0-3 6a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z" fill={sage} />
          <circle cx="14" cy="19" r="1" fill={forest} />
          <circle cx="18" cy="21" r="0.8" fill={forest} />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...base}>
          <rect x="4" y="10" width="24" height="16" rx="2" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M11 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" stroke={forest} strokeWidth="1.6" />
          <rect x="4" y="16" width="24" height="2" fill={forest} opacity=".25" />
          <rect x="14" y="16" width="4" height="3" rx="0.5" fill={forest} />
        </svg>
      );
    case 'package':
      return (
        <svg {...base}>
          <path d="M4 10l12-5 12 5v12l-12 5-12-5z" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M4 10l12 5 12-5M16 15v12" stroke={forest} strokeWidth="1.6" />
          <path d="M10 7.5l12 5" stroke={forest} strokeWidth="1.4" />
        </svg>
      );
    case 'storefront':
      return (
        <svg {...base}>
          <path d="M4 13l2-6h20l2 6" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M6 13v14h20V13" stroke={forest} strokeWidth="1.6" />
          <rect x="12" y="18" width="8" height="9" fill={forest} opacity=".18" />
          <path d="M12 27v-9h8v9" stroke={forest} strokeWidth="1.6" />
          <path d="M4 13h24" stroke={forest} strokeWidth="1.6" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...base}>
          <rect x="2" y="9" width="17" height="13" rx="1" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M19 13h5l4 4v5H19z" fill={sage} stroke={forest} strokeWidth="1.6" />
          <circle cx="9" cy="24" r="2.6" fill={forest} />
          <circle cx="9" cy="24" r="1" fill={sage} />
          <circle cx="23" cy="24" r="2.6" fill={forest} />
          <circle cx="23" cy="24" r="1" fill={sage} />
        </svg>
      );
    case 'microscope':
      return (
        <svg {...base}>
          <path d="M6 28h20" stroke={forest} strokeWidth="1.8" />
          <path d="M10 25a7 7 0 0 1 7-7" stroke={forest} strokeWidth="1.6" />
          <rect x="15" y="7" width="6" height="10" rx="1" transform="rotate(-25 18 12)" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M14 4l3-1 4 8-3 1z" stroke={forest} strokeWidth="1.4" fill={sage} />
          <path d="M8 28v-4h6v4" fill={forest} />
        </svg>
      );
    case 'scale':
      return (
        <svg {...base}>
          <path d="M16 4v24" stroke={forest} strokeWidth="1.8" />
          <path d="M8 28h16" stroke={forest} strokeWidth="1.8" />
          <path d="M6 10h20" stroke={forest} strokeWidth="1.6" />
          <path d="M8 10l-4 8a4 4 0 0 0 8 0z" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M24 10l-4 8a4 4 0 0 0 8 0z" fill={sage} stroke={forest} strokeWidth="1.6" />
          <circle cx="16" cy="7" r="1.6" fill={forest} />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...base}>
          <rect x="7" y="7" width="18" height="18" rx="2" fill={sage} stroke={forest} strokeWidth="1.6" />
          <rect x="11" y="11" width="10" height="10" rx="1" fill="#fff" stroke={forest} strokeWidth="1.4" />
          <rect x="14" y="14" width="4" height="4" fill={forest} />
          {[0,1,2].map((i)=>(
            <g key={i}>
              <path d={`M${11+i*4} 7V4`} stroke={forest} strokeWidth="1.4" />
              <path d={`M${11+i*4} 28v-3`} stroke={forest} strokeWidth="1.4" />
              <path d={`M4 ${11+i*4}h3`} stroke={forest} strokeWidth="1.4" />
              <path d={`M28 ${11+i*4}h-3`} stroke={forest} strokeWidth="1.4" />
            </g>
          ))}
        </svg>
      );
    case 'building':
      return (
        <svg {...base}>
          <path d="M5 28V8a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v20" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M18 28v-12h8v12" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M5 28h22" stroke={forest} strokeWidth="1.8" />
          {[9,13,17,21].map((y)=>(
            <g key={y}>
              <rect x="8" y={y} width="2.5" height="2.5" fill={forest} />
              <rect x="13" y={y} width="2.5" height="2.5" fill={forest} />
            </g>
          ))}
          <rect x="20" y="19" width="2" height="2" fill={forest} />
          <rect x="23" y="19" width="2" height="2" fill={forest} />
          <rect x="20" y="23" width="2" height="2" fill={forest} />
          <rect x="23" y="23" width="2" height="2" fill={forest} />
        </svg>
      );
    case 'bank':
      return (
        <svg {...base}>
          <path d="M3 12l13-7 13 7v2H3z" fill={sage} stroke={forest} strokeWidth="1.6" />
          <path d="M6 14v11M12 14v11M20 14v11M26 14v11" stroke={forest} strokeWidth="1.6" />
          <path d="M3 25h26v3H3z" fill={forest} />
          <circle cx="16" cy="11" r="1.4" fill={forest} />
        </svg>
      );
    default:
      return <svg {...base} />;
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
