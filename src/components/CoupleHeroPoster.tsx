import { ChevronDown } from 'lucide-react';
import { INTRO_COUPLE_IMAGE } from '../config/themes';
import type { InvitationData } from '../types/invitation';

interface CoupleHeroPosterProps {
  data: InvitationData;
}

export function CoupleHeroPoster({ data }: CoupleHeroPosterProps) {
  const posterImg = data.ph || INTRO_COUPLE_IMAGE;

  return (
    <section
      aria-label="વર અને કન્યા"
      className="relative aspect-[3/4.6] sm:aspect-[4/5.2] w-full overflow-hidden bg-[#2b0d1b]"
    >
      <img
        src={posterImg}
        alt={`${data.a} અને ${data.b}`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-[50%_18%]"
      />

      {/* Strong bottom contrast scrim so names pop without obscuring the couple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(25,6,14,0.94) 0%, rgba(25,6,14,0.72) 28%, rgba(25,6,14,0.18) 54%, rgba(0,0,0,0.22) 100%)',
        }}
      />

      <div className="absolute inset-x-0 bottom-0 px-6 pb-6 pt-16 text-center text-[#fcf8f1]">
        <p className="text-xs font-medium tracking-[0.26em] text-[#f5da8e] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
          શુભ લગ્ન
        </p>

        <h2 className="font-display mt-1.5 text-[36px] sm:text-[42px] font-semibold leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)] text-balance">
          <span>{data.a}</span>
          <span className="mx-2.5 font-serif-latin italic text-[#f5da8e] font-semibold">
            &amp;
          </span>
          <span>{data.b}</span>
        </h2>

        <p className="mt-1.5 text-sm sm:text-[15px] text-[#fcf8f1]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
          આપના માટે, ખૂબ પ્રેમથી
        </p>

        <a
          href="#invitation-header"
          className="mt-4 inline-flex flex-col items-center gap-0.5 text-xs font-medium text-[#f5da8e] transition-opacity hover:opacity-75 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
        >
          <span>નીચે અમારી કહાની છે</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
