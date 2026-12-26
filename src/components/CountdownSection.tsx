import { useEffect, useState } from 'react';
import { getCountdown } from '../utils/invitationHash';

interface CountdownSectionProps {
  date: string;
  time: string;
}

export function CountdownSection({ date, time }: CountdownSectionProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const { days, hours, minutes, seconds, isPast, isToday } = getCountdown(
    date,
    time,
    now
  );

  if (isPast) {
    return (
      <div
        className="mt-8 rounded-2xl border px-5 py-4 text-center"
        style={{
          backgroundColor: 'var(--theme-primary-soft)',
          borderColor: 'var(--theme-hairline)',
        }}
      >
        <p
          className="font-display text-lg font-semibold"
          style={{ color: 'var(--theme-primary-deep)' }}
        >
          {isToday
            ? 'આજે શુભ લગ્નનો પાવન દિવસ છે!'
            : 'નવદંપતીના સુખી દામ્પત્ય જીવન માટે હાર્દિક શુભેચ્છાઓ'}
        </p>
      </div>
    );
  }

  const units = [
    { value: String(days), label: 'દિવસ' },
    { value: String(hours).padStart(2, '0'), label: 'કલાક' },
    { value: String(minutes).padStart(2, '0'), label: 'મિનિટ' },
    { value: String(seconds).padStart(2, '0'), label: 'સેકન્ડ' },
  ];

  return (
    <div
      aria-label="લગ્નનું કાઉન્ટડાઉન"
      className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-3"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center rounded-xl border py-3.5 px-1.5"
          style={{
            backgroundColor: 'var(--theme-ivory-deep)',
            borderColor: 'var(--theme-hairline)',
          }}
        >
          <span
            className="font-serif-latin tabular-nums text-[28px] sm:text-[34px] font-bold leading-none"
            style={{ color: 'var(--theme-primary-deep)' }}
          >
            {unit.value}
          </span>
          <span
            className="mt-1.5 text-xs font-medium"
            style={{ color: 'var(--theme-ink-muted)' }}
          >
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
