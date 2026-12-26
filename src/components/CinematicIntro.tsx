import { useEffect, useState } from 'react';
import { ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { INTRO_COUPLE_IMAGE, INTRO_GANESH_IMAGE } from '../config/themes';
import type { InvitationData } from '../types/invitation';

interface CinematicIntroProps {
  active: boolean;
  data: InvitationData;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onFinish: () => void;
}

export function CinematicIntro({
  active,
  data,
  isPlaying,
  onTogglePlay,
  onFinish,
}: CinematicIntroProps) {
  const [scene, setScene] = useState<0 | 1>(0);

  useEffect(() => {
    if (!active) {
      setScene(0);
      return;
    }

    const t1 = window.setTimeout(() => setScene(1), 4300);
    const t2 = window.setTimeout(() => onFinish(), 9200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [active, onFinish]);

  if (!active) return null;

  const couplePhoto = data.ph || INTRO_COUPLE_IMAGE;

  const embers = [
    { left: '14%', bottom: '18%', size: 8, dur: 5.2, delay: 0, bx: '14px' },
    { left: '28%', bottom: '10%', size: 6, dur: 6.4, delay: 1.1, bx: '-10px' },
    { left: '46%', bottom: '14%', size: 10, dur: 5.8, delay: 0.6, bx: '18px' },
    { left: '62%', bottom: '8%', size: 7, dur: 4.9, delay: 1.8, bx: '-14px' },
    { left: '78%', bottom: '20%', size: 9, dur: 6.1, delay: 0.4, bx: '12px' },
    { left: '86%', bottom: '12%', size: 6, dur: 5.5, delay: 2.2, bx: '-16px' },
  ];

  return (
    <section
      aria-label="શુભ લગ્ન સિનેમેટિક ઝલક"
      className="fixed inset-0 z-[48] flex items-center justify-center bg-[#19080f] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden md:block opacity-30 blur-3xl scale-110 bg-cover bg-center transition-all duration-1000"
        style={{
          backgroundImage: `url("${scene === 0 ? INTRO_GANESH_IMAGE : couplePhoto}")`,
        }}
      />

      <div className="relative h-full w-full md:max-w-[520px] md:h-[96vh] md:rounded-2xl overflow-hidden md:shadow-[0_32px_90px_rgba(0,0,0,0.75)] bg-[#1d0911]">
        {/* Scene 1: Ganesh idol & bridal hands placing Rani pink card */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            scene === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={INTRO_GANESH_IMAGE}
            alt="શ્રી ગણેશજીને પ્રથમ આમંત્રણ"
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${scene === 0 ? 'cinema-ken-burns' : ''}`}
          />
        </div>

        {/* Scene 2: Bride & Groom under marigold mandap */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            scene === 1 ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={couplePhoto}
            alt={`${data.a} અને ${data.b}`}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${scene === 1 ? 'cinema-ken-burns' : ''}`}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/75"
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {embers.map((e, i) => (
            <span
              key={i}
              className="bokeh-ember absolute rounded-full"
              style={
                {
                  left: e.left,
                  bottom: e.bottom,
                  width: `${e.size}px`,
                  height: `${e.size}px`,
                  background:
                    'radial-gradient(circle, rgba(255,238,176,0.95), rgba(230,178,76,0.3) 65%, transparent)',
                  '--bdur': `${e.dur}s`,
                  '--bdelay': `${e.delay}s`,
                  '--bx': e.bx,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#ebd082]/45 bg-[#230e14]/75 text-[#fcf8f1] transition-colors hover:bg-[#230e14]/95"
          >
            {isPlaying ? (
              <Volume2 className="h-4.5 w-4.5 text-[#ebd082]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onFinish}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-[#ebd082]/50 bg-[#230e14]/78 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#fcf8f1] transition-transform hover:bg-[#230e14]/95 active:scale-95 whitespace-nowrap"
          >
            <span>આગળ વધો</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="absolute inset-x-6 bottom-[11%] z-20 text-center">
          <p className="font-display text-[26px] sm:text-[30px] font-medium leading-snug text-[#fcf8f1] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] text-balance">
            {scene === 0 ? (
              <>
                પ્રથમ આમંત્રણ...
                <span className="block text-[#f5da8e] mt-1">શ્રી ગણેશજીને</span>
              </>
            ) : (
              <>
                અને બીજું...
                <span className="block text-[#f5da8e] mt-1">આપને, ખૂબ પ્રેમથી</span>
              </>
            )}
          </p>

          <div className="mt-6 flex items-center justify-center gap-2">
            <span
              className={`h-1 rounded-full transition-all duration-500 ${
                scene === 0 ? 'w-10 bg-[#f5da8e]' : 'w-4 bg-white/40'
              }`}
            />
            <span
              className={`h-1 rounded-full transition-all duration-500 ${
                scene === 1 ? 'w-10 bg-[#f5da8e]' : 'w-4 bg-white/40'
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
