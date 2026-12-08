import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="NextCanna Connect home">
      <span className="sm">NEXTCANNA</span>
      <span className="bg">
        CONNECT
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <defs>
            <linearGradient id="nccLogoG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#04BF8A" stopOpacity="0" />
              <stop offset="1" stopColor="#04BF8A" />
            </linearGradient>
          </defs>
          <rect x="0" y="6" width="58" height="58" rx="9.5" fill="#196774" />
          <rect x="0" y="6" width="58" height="58" rx="9.5" fill="url(#nccLogoG)" />
          {/* C — thick arc, upper end anchored at the N's bottom-right corner, opening to the right */}
          <path
            d="M 40 48 A 13 13 0 1 1 40 22"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* N — filled, drawn on top so the C appears to pass behind its bottom-right */}
          <path d="M14 48V18h5l16 20V18h5v30h-5L19 28v20z" fill="#fff" />
        </svg>
      </span>
    </Link>
  );
}
