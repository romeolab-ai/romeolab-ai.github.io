export default function PortraitSilhouette({
  portraitUrl,
  variant = 'hero',
  className = '',
}) {
  if (portraitUrl) {
    const imgToneClass =
      variant === 'duotone'
        ? 'max-h-full h-full w-auto max-w-full object-contain object-bottom grayscale contrast-[1.22] brightness-[1.08] mix-blend-multiply'
        : variant === 'natural'
          ? 'w-full h-auto block'
          : variant === 'hero-tall'
            ? 'h-full w-auto max-w-[56vw] object-contain object-right-bottom contrast-[1.05] brightness-[1.03]'
            : 'max-h-full w-full h-auto object-contain object-bottom contrast-[1.06] brightness-[1.04]';

    return (
      <img
        src={portraitUrl}
        alt="Pratyush Kumar portrait"
        className={`select-none ${imgToneClass} ${className}`}
      />
    );
  }

  // Fallback editorial silhouette if portraitUrl is empty
  const fillPrimary = variant === 'duotone' ? '#111113' : '#18181D';
  const strokeEdge = variant === 'duotone' ? '#111113' : 'rgba(242, 239, 233, 0.35)';

  return (
    <svg
      viewBox="0 0 420 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label="Pratyush Kumar stylized portrait silhouette"
    >
      <defs>
        <radialGradient id={`halo-${variant}`} cx="50%" cy="38%" r="45%">
          <stop
            offset="0%"
            stopColor={variant === 'duotone' ? '#F7EE4D' : '#E8DC1E'}
            stopOpacity={variant === 'duotone' ? '0.45' : '0.32'}
          />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="190" r="175" fill={`url(#halo-${variant})`} />
      <path
        d="M52 500C62 404 106 348 164 332L182 324V292H238V324L256 332C314 348 358 404 368 500H52Z"
        fill={fillPrimary}
        stroke={strokeEdge}
        strokeWidth="1.5"
      />
      <path
        d="M180 264H240V326C240 342 226 356 210 356C194 356 180 342 180 326V264Z"
        fill={fillPrimary}
      />
      <path
        d="M142 186C142 126 172 94 210 94C248 94 278 126 278 186C278 242 246 286 210 286C174 286 142 242 142 186Z"
        fill={fillPrimary}
        stroke={strokeEdge}
        strokeWidth="1.5"
      />
    </svg>
  );
}
