import { useState } from 'react';
import { CalendarPlus, ExternalLink, MapPin } from 'lucide-react';
import { DEFAULT_VENUE_IMAGE } from '../config/themes';
import type { InvitationData } from '../types/invitation';
import { buildGoogleCalendarUrl } from '../utils/invitationHash';
import { HairlineDivider } from './RoyalOrnament';

interface VenueSectionProps {
  data: InvitationData;
}

export function VenueSection({ data }: VenueSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const venuePhoto =
    data.vp && !imgFailed ? data.vp : !imgFailed ? DEFAULT_VENUE_IMAGE : '';

  const calendarUrl = buildGoogleCalendarUrl(data);
  const mapsUrl =
    data.map ||
    (data.vn || data.ad
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          [data.vn, data.ad].filter(Boolean).join(', ')
        )}`
      : '');

  if (!data.vn && !data.ad && !mapsUrl) {
    return null;
  }

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="px-6 sm:px-9 py-12 text-center"
    >
      <p
        className="text-xs font-medium tracking-[0.16em]"
        style={{ color: 'var(--theme-gold-deep)' }}
      >
        શુભ સ્થળ
      </p>
      <h2
        id="venue-heading"
        className="font-display mt-1.5 text-[28px] sm:text-[32px] font-semibold"
        style={{ color: 'var(--theme-primary-deep)' }}
      >
        ક્યાં આવવાનું છે?
      </h2>
      <HairlineDivider className="mt-3 mb-7" />

      <div
        className="overflow-hidden rounded-2xl border shadow-[0_14px_34px_rgba(46,21,32,0.08)]"
        style={{
          backgroundColor: 'var(--theme-ivory)',
          borderColor: 'var(--theme-hairline)',
        }}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#3b1525] to-[#1e0a12]">
          {venuePhoto ? (
            <img
              src={venuePhoto}
              alt={data.vn || 'રાજવી વિવાહ સ્થળ'}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-[#f4dc91]/85 gap-2">
              <MapPin className="h-8 w-8" aria-hidden="true" />
              <span className="font-display text-base">{data.vn || 'શુભ સ્થળ'}</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
          />
        </div>

        <div className="px-5 py-6 text-center">
          {data.vn && (
            <h3
              className="font-display text-xl sm:text-2xl font-semibold"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              {data.vn}
            </h3>
          )}
          {data.ad && (
            <p
              className="mt-2 text-sm leading-relaxed max-w-sm mx-auto"
              style={{ color: 'var(--theme-ink-muted)' }}
            >
              {data.ad}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {mapsUrl && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#fcf8f1] transition-transform hover:brightness-110 active:scale-95 whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--theme-primary)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.14)',
                }}
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>રસ્તો જુઓ</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            )}

            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-black/5 whitespace-nowrap"
              style={{
                borderColor: 'var(--theme-gold)',
                color: 'var(--theme-primary-deep)',
                backgroundColor: 'var(--theme-ivory-deep)',
              }}
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>કેલેન્ડરમાં ઉમેરો</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
