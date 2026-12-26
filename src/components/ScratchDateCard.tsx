import { useEffect, useRef, useState } from 'react';
import { formatGujaratiDate, formatGujaratiTime } from '../utils/invitationHash';

interface ScratchDateCardProps {
  date: string;
  time: string;
}

export function ScratchDateCard({ date, time }: ScratchDateCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const dateInfo = formatGujaratiDate(date);
  const timeInfo = formatGujaratiTime(time);

  // Paint the metallic gold foil cover whenever the date changes
  useEffect(() => {
    setRevealed(false);
    const canvas = canvasRef.current;
    const box = containerRef.current;
    if (!canvas || !box) return;

    const width = Math.max(260, Math.round(box.clientWidth || 300));
    const height = Math.max(180, Math.round(box.clientHeight || 200));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Rich brushed gold foil gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#a87c24');
    grad.addColorStop(0.28, '#e8cb76');
    grad.addColorStop(0.52, '#f6e3a1');
    grad.addColorStop(0.76, '#c79b3d');
    grad.addColorStop(1, '#8c6216');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle fine diagonal foil sheen lines
    ctx.strokeStyle = 'rgba(255, 250, 224, 0.22)';
    ctx.lineWidth = 1;
    for (let x = -height; x < width + height; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.45, height);
      ctx.stroke();
    }

    // Subtle inner ornate frame
    ctx.strokeStyle = 'rgba(84, 54, 10, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Center foil text
    ctx.fillStyle = '#4e2f08';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 18px "Noto Serif Gujarati", Georgia, serif';
    ctx.fillText('અહીં ઘસીને તારીખ જુઓ', width / 2, height / 2 - 10);
    ctx.font = '500 13px "Noto Sans Gujarati", sans-serif';
    ctx.fillStyle = 'rgba(78, 47, 8, 0.8)';
    ctx.fillText('શુભ મુહૂર્ત છુપાયેલું છે', width / 2, height / 2 + 18);
  }, [date]);

  const checkRevealProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imageData = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    const step = 32; // sample every 32nd byte (8th pixel) for speed
    let sampled = 0;
    for (let i = 3; i < imageData.length; i += step) {
      sampled++;
      if (imageData[i] < 128) cleared++;
    }
    if (sampled > 0 && cleared / sampled > 0.38) {
      setRevealed(true);
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={containerRef}
        className="relative w-full max-w-[330px] h-[206px] rounded-2xl overflow-hidden border shadow-[0_14px_34px_rgba(46,21,32,0.1)] select-none"
        style={{
          backgroundColor: 'var(--theme-ivory)',
          borderColor: 'var(--theme-gold)',
        }}
      >
        {/* Revealed Wedding Date underneath */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <div
            className="absolute inset-2.5 rounded-xl border border-dashed pointer-events-none"
            style={{ borderColor: 'var(--theme-hairline)' }}
          />
          {dateInfo.weekday && (
            <span
              className="text-sm font-medium tracking-wide"
              style={{ color: 'var(--theme-primary)' }}
            >
              {dateInfo.weekday}
            </span>
          )}
          <span
            className="font-serif-latin tabular-nums text-[62px] leading-none font-bold my-1"
            style={{ color: 'var(--theme-primary-deep)' }}
          >
            {dateInfo.dayNum}
          </span>
          <span
            className="font-display text-lg font-semibold"
            style={{ color: 'var(--theme-ink)' }}
          >
            {dateInfo.monthYear}
          </span>
          {timeInfo && (
            <span
              className="mt-2 text-xs sm:text-sm font-medium"
              style={{ color: 'var(--theme-ink-muted)' }}
            >
              શુભ મુહૂર્ત: {timeInfo}
            </span>
          )}
        </div>

        {/* Scratchable Gold Foil Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="તારીખ જોવા માટે સ્ક્રેચ કાર્ડ"
          onPointerDown={(e) => {
            isDrawingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current) return;
            scratchAt(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
            checkRevealProgress();
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
          }}
          className={`absolute inset-0 touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
            revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs sm:text-sm">
        <span style={{ color: 'var(--theme-ink-muted)' }}>
          {revealed
            ? 'આ શુભ દિવસની અમે આતુરતાથી રાહ જોઈએ છીએ'
            : 'આંગળીથી ઘસીને તારીખ જુઓ'}
        </span>
        {!revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="inline-flex min-h-[36px] cursor-pointer items-center underline underline-offset-4 font-medium transition-opacity hover:opacity-75 whitespace-nowrap shrink-0"
            style={{ color: 'var(--theme-primary)' }}
          >
            સીધું જુઓ
          </button>
        )}
      </div>
    </div>
  );
}
