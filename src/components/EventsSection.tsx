import { getEventCharacterImage } from '../config/themes';
import type { WeddingEvent } from '../types/invitation';
import { formatGujaratiDate, formatGujaratiTime } from '../utils/invitationHash';
import { HairlineDivider } from './RoyalOrnament';

interface EventsSectionProps {
  events: WeddingEvent[];
}

export function EventsSection({ events }: EventsSectionProps) {
  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="px-6 sm:px-9 py-12 text-center"
    >
      <p
        className="text-xs font-medium tracking-[0.16em]"
        style={{ color: 'var(--theme-gold-deep)' }}
      >
        ઉત્સવ
      </p>
      <h2
        id="events-heading"
        className="font-display mt-1.5 text-[28px] sm:text-[32px] font-semibold"
        style={{ color: 'var(--theme-primary-deep)' }}
      >
        લગ્ન પ્રસંગો
      </h2>
      <HairlineDivider className="mt-3 mb-8" />

      <div className="space-y-5">
        {events.map((ev, index) => {
          const characterImg = getEventCharacterImage(ev.n);
          const formattedDate = ev.d ? formatGujaratiDate(ev.d).short : '';
          const formattedTime = ev.t ? formatGujaratiTime(ev.t) : '';

          return (
            <article
              key={`${ev.n}-${index}`}
              className="overflow-hidden rounded-[22px] border text-center shadow-[0_10px_28px_rgba(46,21,32,0.06)] transition-shadow hover:shadow-[0_14px_34px_rgba(46,21,32,0.1)]"
              style={{
                backgroundColor: 'var(--theme-ivory)',
                borderColor: 'var(--theme-hairline)',
              }}
            >
              {/* 3D Event Couple Character Showcase */}
              <div
                className="relative w-full pt-5 px-5 pb-3 flex items-center justify-center"
                style={{
                  background:
                    'linear-gradient(to bottom, #fdf6e9 0%, var(--theme-ivory) 100%)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 left-4 font-serif-latin tabular-nums text-xs font-semibold tracking-widest"
                  style={{ color: 'var(--theme-gold-deep)' }}
                >
                  0{index + 1}
                </span>

                <div
                  className="relative h-[220px] w-[220px] sm:h-[248px] sm:w-[248px] mx-auto overflow-hidden rounded-[22px] border shadow-[0_12px_28px_rgba(46,21,32,0.09)]"
                  style={{
                    borderColor: 'rgba(198, 154, 63, 0.38)',
                    backgroundColor: '#f8eedc',
                  }}
                >
                  <img
                    src={characterImg}
                    alt={`${ev.n} 3D કપલ`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Event Details */}
              <div className="px-5 pt-1 pb-6 sm:px-7">
                {(formattedDate || formattedTime) && (
                  <p
                    className="text-xs font-medium tracking-wide"
                    style={{ color: 'var(--theme-gold-deep)' }}
                  >
                    {formattedDate}
                    {formattedDate && formattedTime && (
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                    )}
                    {formattedTime}
                  </p>
                )}

                <h3
                  className="font-display mt-1.5 text-[22px] sm:text-2xl font-semibold leading-snug"
                  style={{ color: 'var(--theme-primary-deep)' }}
                >
                  {ev.n}
                </h3>

                {ev.dc && (
                  <p
                    className="mt-2 mx-auto max-w-[34ch] text-sm leading-relaxed"
                    style={{ color: 'var(--theme-ink-muted)' }}
                  >
                    <span
                      className="font-medium"
                      style={{ color: 'var(--theme-ink)' }}
                    >
                      ડ્રેસ કોડ:{' '}
                    </span>
                    {ev.dc}
                  </p>
                )}

                {ev.c && ev.c.length > 0 && (
                  <div
                    aria-label="પ્રસંગના રંગો"
                    className="mt-3.5 flex items-center justify-center gap-2"
                  >
                    {ev.c.map((hex, cIdx) => (
                      <span
                        key={`${hex}-${cIdx}`}
                        title={hex}
                        className="block h-6 w-6 rounded-full border-2 border-[#fcf8f1] shadow-sm ring-1 ring-black/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                )}

                <HairlineDivider className="mt-4" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
