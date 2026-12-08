// Circular or square NC monogram used as an author avatar, favicon tile, etc.
// Renders just the interlocking NC glyph — no wordmark.
type Props = {
  size?: number;
  shape?: 'circle' | 'square';
  background?: string;
  className?: string;
};

export default function LogoMark({
  size = 36,
  shape = 'circle',
  background = '#196774',
  className,
}: Props) {
  return (
    <span
      className={className}
      aria-hidden
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: shape === 'circle' ? '50%' : 8,
        background,
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        aria-hidden="true"
        style={{ display: 'block' }}
      >
        {/* C — drawn first; the N overlays it. */}
        <path
          d="M 46 41 A 10 10 0 1 0 46 55"
          fill="none"
          stroke="#fff"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        {/* N — compact, upper-left; bottom-right sits inside the C's upper arm. */}
        <path d="M10 48V16h5l13 17V16h5v32h-5L15 28v20z" fill="#fff" />
      </svg>
    </span>
  );
}
