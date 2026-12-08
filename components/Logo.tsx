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
          {/* C — drawn first so the N overlays it from in front. Opening on the right,
              body on the left, overlapping the N's lower-right at the interlock. */}
          <path
            d="M 46 41 A 10 10 0 1 0 46 55"
            fill="none"
            stroke="#fff"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* N — compact, upper-left, so its bottom-right corner sits inside the C's
              upper arm. The N renders on top of the C's left side, producing the
              interlocking monogram. */}
          <path d="M10 48V16h5l13 17V16h5v32h-5L15 28v20z" fill="#fff" />
        </svg>
      </span>
    </Link>
  );
}
