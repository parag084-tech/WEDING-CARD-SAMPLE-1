export function HairlineDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 w-full max-w-xs mx-auto ${className}`}
    >
      <span className="h-px flex-1 gold-divider opacity-80" />
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
        style={{ color: 'var(--theme-gold)' }}
      >
        <path
          d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
      </svg>
      <span className="h-px flex-1 gold-divider opacity-80" />
    </div>
  );
}

export function CornerFiligree({
  position,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
}) {
  const rotateMap = {
    tl: 'rotate(0)',
    tr: 'rotate(90)',
    br: 'rotate(180)',
    bl: 'rotate(270)',
  };
  const posMap = {
    tl: 'top-3 left-3',
    tr: 'top-3 right-3',
    bl: 'bottom-3 left-3',
    br: 'bottom-3 right-3',
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none absolute w-9 h-9 sm:w-11 sm:h-11 ${posMap[position]} opacity-70`}
      style={{ transform: rotateMap[position], color: 'var(--theme-gold)' }}
    >
      <path
        d="M3 38V14C3 7.9 7.9 3 14 3H38"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M9 30V16C9 12.1 12.1 9 16 9H30"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
        fill="none"
      />
      <circle cx="9" cy="9" r="2" fill="currentColor" />
    </svg>
  );
}
