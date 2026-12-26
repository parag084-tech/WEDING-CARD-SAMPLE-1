import type { BlessingItem } from '../utils/invitationHash';
import { HairlineDivider } from './RoyalOrnament';

interface BlessingsWallProps {
  blessings: BlessingItem[];
}

export function BlessingsWall({ blessings }: BlessingsWallProps) {
  const half = Math.ceil(blessings.length / 2);
  const row1 = blessings.slice(0, half);
  const row2 = blessings.slice(half);

  const renderCard = (item: BlessingItem, key: string, ariaHidden = false) => (
    <div
      key={key}
      aria-hidden={ariaHidden || undefined}
      className="w-[260px] shrink-0 rounded-2xl border p-4 text-left shadow-[0_6px_18px_rgba(46,21,32,0.05)]"
      style={{
        backgroundColor: 'var(--theme-ivory)',
        borderColor: 'var(--theme-hairline)',
      }}
    >
      <p
        className="text-sm leading-relaxed"
        style={{ color: 'var(--theme-ink)' }}
      >
        “{item.text}”
      </p>
      <p
        className="mt-2.5 text-xs font-semibold"
        style={{ color: 'var(--theme-primary)' }}
      >
        — {item.author}
      </p>
    </div>
  );

  return (
    <section
      id="blessings"
      aria-labelledby="blessings-heading"
      className="py-12 text-center overflow-hidden"
    >
      <div className="px-6 sm:px-9">
        <p
          className="text-xs font-medium tracking-[0.16em]"
          style={{ color: 'var(--theme-gold-deep)' }}
        >
          શુભેચ્છાઓની દીવાલ
        </p>
        <h2
          id="blessings-heading"
          className="font-display mt-1.5 text-[28px] sm:text-[32px] font-semibold"
          style={{ color: 'var(--theme-primary-deep)' }}
        >
          સૌનો પ્રેમ, એક જગ્યાએ
        </h2>
        <HairlineDivider className="mt-3 mb-7" />
      </div>

      {/* Two-row infinite counter-scrolling marquee with soft edge fades */}
      <div className="relative marquee-container space-y-3.5 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-14"
          style={{
            background:
              'linear-gradient(to right, var(--theme-ivory), transparent)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-14"
          style={{
            background:
              'linear-gradient(to left, var(--theme-ivory), transparent)',
          }}
        />

        <div className="flex w-max gap-3.5 marquee-track-left px-3">
          {row1.map((item, i) => renderCard(item, `r1a-${i}`))}
          {row1.map((item, i) => renderCard(item, `r1b-${i}`, true))}
        </div>

        <div className="flex w-max gap-3.5 marquee-track-right px-3">
          {row2.map((item, i) => renderCard(item, `r2a-${i}`))}
          {row2.map((item, i) => renderCard(item, `r2b-${i}`, true))}
        </div>
      </div>

      <p
        className="mt-6 px-6 text-xs"
        style={{ color: 'var(--theme-ink-muted)' }}
      >
        ઉપર RSVP માં લખેલી તમારી શુભેચ્છા પણ અહીં તરત જ જોડાઈ જશે.
      </p>
    </section>
  );
}
