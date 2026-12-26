import { useState } from 'react';
import { GANESH_CREST_IMAGE, THEME_MAP } from '../config/themes';
import type { InvitationData } from '../types/invitation';

interface OpeningGateProps {
  data: InvitationData;
  isOpen: boolean;
  onOpen: () => void;
}

export function OpeningGate({ data, isOpen, onOpen }: OpeningGateProps) {
  const theme = THEME_MAP[data.th];
  const [doorImgError, setDoorImgError] = useState(false);

  const doorStyle = (side: 'left' | 'right') => ({
    backgroundImage: doorImgError ? undefined : `url("${theme.doorImage}")`,
    backgroundSize: '200% 100%',
    backgroundPosition: side === 'left' ? 'left center' : 'right center',
    backgroundRepeat: 'no-repeat',
    backgroundColor:
      data.th === 'emerald'
        ? '#0d533c'
        : data.th === 'royal-maroon'
        ? '#6c1820'
        : '#9d1b57',
  });

  return (
    <section
      aria-label="કંકોત્રીનું રાજવી દ્વાર"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        isOpen ? 'gate-open pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        transitionDelay: isOpen ? '0.68s' : '0s',
      }}
    >
      {/* Hidden preloader to detect image errors gracefully */}
      <img
        src={theme.doorImage}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hidden"
        onError={() => setDoorImgError(true)}
      />

      {/* Ambient royal palace backdrop on wide desktop screens */}
      <div
        aria-hidden="true"
        className="absolute inset-0 royal-canvas-bg"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden md:block opacity-25 blur-2xl scale-110 bg-cover bg-center"
        style={{
          backgroundImage: doorImgError ? undefined : `url("${theme.doorImage}")`,
        }}
      />

      {/* Full-height 9:16-framed royal palace double doors */}
      <div className="relative h-full w-full md:max-w-[540px] md:h-[96vh] md:rounded-2xl md:shadow-[0_40px_90px_rgba(0,0,0,0.72)] overflow-hidden gate-perspective">
        {/* Left Carved Palace Door */}
        <div
          aria-hidden="true"
          className="door-panel door-panel-left absolute inset-y-0 left-0 w-1/2 overflow-hidden"
          style={doorStyle('left')}
        >
          {/* Fallback carved pattern if image ever fails */}
          {doorImgError && (
            <div className="h-full w-full border-r-2 border-[#c69a3f]/60 bg-gradient-to-br from-white/10 to-black/30 p-6 flex flex-col justify-between">
              <div className="h-1/3 border border-[#e6c675]/45 rounded-tl-[80px]" />
              <div className="h-1/3 border border-[#e6c675]/45" />
              <div className="h-1/4 border border-[#e6c675]/45" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-l from-black/30 via-transparent to-black/15" />
        </div>

        {/* Right Carved Palace Door */}
        <div
          aria-hidden="true"
          className="door-panel door-panel-right absolute inset-y-0 right-0 w-1/2 overflow-hidden"
          style={doorStyle('right')}
        >
          {doorImgError && (
            <div className="h-full w-full border-l-2 border-[#c69a3f]/60 bg-gradient-to-bl from-white/10 to-black/30 p-6 flex flex-col justify-between">
              <div className="h-1/3 border border-[#e6c675]/45 rounded-tr-[80px]" />
              <div className="h-1/3 border border-[#e6c675]/45" />
              <div className="h-1/4 border border-[#e6c675]/45" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/15" />
        </div>

        {/* Gold center seam shimmer */}
        <div
          aria-hidden="true"
          className="gate-overlay-fade absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#ebd082]/70 to-transparent"
        />

        {/* Top Ivory Scalloped-Arch Plaque */}
        <div className="gate-overlay-fade absolute inset-x-0 top-[9%] sm:top-[10.5%] flex justify-center px-6">
          <div
            className="relative w-full max-w-[330px] sm:max-w-[350px] px-6 pt-5 pb-5 text-center shadow-[0_18px_42px_rgba(25,8,14,0.42)]"
            style={{
              backgroundColor: 'var(--theme-ivory)',
              borderRadius: '140px 140px 26px 26px',
              border: '2px solid var(--theme-gold)',
              boxShadow:
                '0 18px 42px rgba(18, 6, 10, 0.42), inset 0 0 0 4px rgba(198,154,63,0.18)',
            }}
          >
            {data.bl === 1 && (
              <p
                className="font-display text-xs sm:text-[13px] font-medium tracking-wide"
                style={{ color: 'var(--theme-primary)' }}
              >
                ॥ શ્રી ગણેશાય નમઃ ॥
              </p>
            )}

            <h1
              className="font-display mt-1 text-[28px] sm:text-[32px] font-semibold leading-tight"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              શુભ લગ્ન
            </h1>

            <p
              className="font-display mt-2 text-[22px] sm:text-[25px] font-semibold leading-snug text-balance"
              style={{ color: 'var(--theme-ink)' }}
            >
              <span>{data.a}</span>
              <span
                className="mx-2 font-serif-latin italic font-semibold"
                style={{ color: 'var(--theme-gold-deep)' }}
              >
                &amp;
              </span>
              <span>{data.b}</span>
            </p>

            <div className="my-3 h-px w-28 mx-auto gold-divider" />

            <p
              className="text-xs font-medium tracking-[0.12em]"
              style={{ color: 'var(--theme-ink-muted)' }}
            >
              {data.fam ? data.fam : 'આપના માટે'}
            </p>
          </div>
        </div>

        {/* Center Embossed Gold Shri Ganesh Wax Seal / Mohar Button */}
        <button
          type="button"
          onClick={onOpen}
          aria-label="મોહર પર ટેપ કરીને કંકોત્રી ખોલો"
          className="gate-overlay-fade seal-breathe absolute left-1/2 top-[56%] flex h-[116px] w-[116px] sm:h-[128px] sm:w-[128px] cursor-pointer items-center justify-center rounded-full gold-seal-btn border-2 border-[#f4dc91]/85 transition-transform active:scale-95"
        >
          <div className="flex h-[92%] w-[92%] items-center justify-center rounded-full border border-dashed border-[#5c3a06]/55 p-1.5 overflow-hidden">
            <img
              src={GANESH_CREST_IMAGE}
              alt="શ્રી ગણેશ મોહર"
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-full object-cover mix-blend-multiply opacity-95 contrast-150 brightness-95"
            />
          </div>
        </button>

        {/* Bottom quiet tap hint */}
        <div className="gate-overlay-fade absolute inset-x-0 bottom-[6.5%] flex justify-center px-6">
          <button
            type="button"
            onClick={onOpen}
            aria-label="કંકોત્રી ખોલો"
            className="min-h-[44px] cursor-pointer rounded-full px-6 py-2.5 text-sm font-medium text-[#fcf8f1] transition-transform active:scale-95"
            style={{
              backgroundColor: 'rgba(34, 14, 20, 0.84)',
              border: '1px solid rgba(235, 208, 130, 0.5)',
              boxShadow: '0 10px 26px rgba(0,0,0,0.42)',
            }}
          >
            મોહર પર ટેપ કરીને ખોલો
          </button>
        </div>
      </div>
    </section>
  );
}
