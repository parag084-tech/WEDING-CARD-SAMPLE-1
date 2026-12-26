interface SampleWatermarkProps {
  /** Use lighter watermark ink when sitting over dark palace doors / intro film */
  variant?: 'light' | 'dark';
}

/**
 * Non-interactive diagonal repeating "SAMPLE DEMO" watermark overlay.
 * Uses pointer-events-none so guests can freely tap, scratch, scroll, and interact.
 */
export function SampleWatermark({ variant = 'light' }: SampleWatermarkProps) {
  const fill =
    variant === 'dark'
      ? 'rgba(255, 244, 214, 0.14)'
      : 'rgba(116, 24, 62, 0.105)';

  const stroke =
    variant === 'dark'
      ? 'rgba(25, 8, 14, 0.12)'
      : 'rgba(252, 248, 241, 0.28)';

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="290" height="210" viewBox="0 0 290 210">
      <g transform="rotate(-28 145 105)">
        <text
          x="145"
          y="108"
          text-anchor="middle"
          font-family="Georgia, 'Cormorant Garamond', serif"
          font-size="22"
          font-weight="700"
          letter-spacing="4.5"
          fill="${fill}"
          stroke="${stroke}"
          stroke-width="0.6"
        >SAMPLE DEMO</text>
      </g>
    </svg>
  `.trim();

  const dataUri = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  return (
    <div
      aria-hidden="true"
      data-testid="sample-demo-watermark"
      className="pointer-events-none fixed inset-0 z-[55] select-none overflow-hidden"
      style={{
        backgroundImage: dataUri,
        backgroundRepeat: 'repeat',
        backgroundSize: '290px 210px',
      }}
    />
  );
}
