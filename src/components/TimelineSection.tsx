import type { InvitationData } from '../types/invitation';
import {
  DEFAULT_WEDDING_TIMELINE,
  formatGujaratiDate,
} from '../utils/invitationHash';
import { HairlineDivider } from './RoyalOrnament';

interface TimelineSectionProps {
  data: InvitationData;
}

export function TimelineSection({ data }: TimelineSectionProps) {
  const dateInfo = formatGujaratiDate(data.date);
  const subtitle = [dateInfo.weekday, dateInfo.short].filter(Boolean).join(', ');

  const steps =
    data.day && data.day.length > 0
      ? data.day.map((item, idx) => {
          if (typeof item === 'string') {
            return {
              time: '',
              title: item,
              note: DEFAULT_WEDDING_TIMELINE[idx]?.note || '',
            };
          }
          return {
            time: '',
            title: item.title,
            note: item.note,
          };
        })
      : DEFAULT_WEDDING_TIMELINE;

  return (
    <section
      id="wedding-day"
      aria-labelledby="timeline-heading"
      className="px-6 sm:px-9 py-12 text-center"
    >
      {subtitle && (
        <p
          className="text-xs font-medium tracking-[0.14em]"
          style={{ color: 'var(--theme-gold-deep)' }}
        >
          {subtitle}
        </p>
      )}
      <h2
        id="timeline-heading"
        className="font-display mt-1.5 text-[28px] sm:text-[32px] font-semibold"
        style={{ color: 'var(--theme-primary-deep)' }}
      >
        લગ્નનો દિવસ
      </h2>
      <HairlineDivider className="mt-3 mb-8" />

      <ol className="relative mx-auto max-w-md space-y-6 text-left pl-7">
        {/* Vertical antique gold hairline */}
        <span
          aria-hidden="true"
          className="absolute left-[9px] top-2 bottom-2 w-px"
          style={{
            background:
              'linear-gradient(180deg, transparent, var(--theme-gold) 12%, var(--theme-gold) 88%, transparent)',
          }}
        />

        {steps.map((step, idx) => (
          <li key={`${step.title}-${idx}`} className="relative">
            {/* Subtle diamond marker */}
            <span
              aria-hidden="true"
              className="absolute -left-[23px] top-1.5 h-2.5 w-2.5 rotate-45 border"
              style={{
                backgroundColor: 'var(--theme-ivory)',
                borderColor: 'var(--theme-primary)',
              }}
            />
            {step.time && (
              <time
                className="block text-xs font-medium tracking-wide"
                style={{ color: 'var(--theme-gold-deep)' }}
              >
                {step.time}
              </time>
            )}
            <h3
              className="font-display mt-0.5 text-lg sm:text-xl font-semibold"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              {step.title}
            </h3>
            {step.note && (
              <p
                className="mt-1 text-sm leading-relaxed"
                style={{ color: 'var(--theme-ink-muted)' }}
              >
                {step.note}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
