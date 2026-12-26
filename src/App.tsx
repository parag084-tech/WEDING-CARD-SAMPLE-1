import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, DoorOpen, Film, Pencil, Share2 } from 'lucide-react';
import { BlessingsWall } from './components/BlessingsWall';
import { CinematicIntro } from './components/CinematicIntro';
import { CountdownSection } from './components/CountdownSection';
import { CoupleHeroPoster } from './components/CoupleHeroPoster';
import { CreatorModal } from './components/CreatorModal';
import { EventsSection } from './components/EventsSection';
import { MusicPlayerControl } from './components/MusicPlayerControl';
import { OpeningGate } from './components/OpeningGate';
import { CornerFiligree, HairlineDivider } from './components/RoyalOrnament';
import { RsvpSection } from './components/RsvpSection';
import { SampleWatermark } from './components/SampleWatermark';
import { ScratchDateCard } from './components/ScratchDateCard';
import { StorySection } from './components/StorySection';
import { TimelineSection } from './components/TimelineSection';
import { VenueSection } from './components/VenueSection';
import { COUPLE_3D_HERO_IMAGE, GANESH_CREST_IMAGE, THEME_MAP } from './config/themes';
import type { InvitationData } from './types/invitation';
import {
  buildShareUrl,
  decodeInvitation,
  DEFAULT_GUJARATI_INVITATION,
  encodeInvitation,
  getDefaultBlessings,
  getMonogram,
  type BlessingItem,
} from './utils/invitationHash';
import {
  clearCustomAudioBlob,
  createAmbientSynth,
  DEFAULT_MUSIC_SETTINGS,
  loadCustomAudioBlob,
  loadMusicSettings,
  saveCustomAudioBlob,
  saveMusicSettings,
  type AmbientSynthHandle,
  type MusicSettings,
} from './utils/musicStorage';

type Stage = 'gate' | 'intro' | 'card';

function getInitialInvitation(): InvitationData {
  if (typeof window === 'undefined') return structuredClone(DEFAULT_GUJARATI_INVITATION);
  const decoded = decodeInvitation(window.location.hash);
  return decoded ?? structuredClone(DEFAULT_GUJARATI_INVITATION);
}

function getInitialStage(): Stage {
  if (typeof window === 'undefined') return 'gate';
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1' ? 'card' : 'gate';
}

const CUSTOM_BLESSINGS_KEY = 'kankotri_wishes_v1';

function loadSavedBlessings(): BlessingItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_BLESSINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (x): x is BlessingItem =>
          x && typeof x.text === 'string' && typeof x.author === 'string'
      )
      .slice(0, 20);
  } catch {
    return [];
  }
}

export default function App() {
  const [data, setData] = useState<InvitationData>(getInitialInvitation);
  const [stage, setStage] = useState<Stage>(getInitialStage);
  const [toast, setToast] = useState<string>('');
  const [customBlessings, setCustomBlessings] = useState<BlessingItem[]>(loadSavedBlessings);
  const [musicSettings, setMusicSettings] = useState<MusicSettings>(loadMusicSettings);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const synthRef = useRef<AmbientSynthHandle | null>(null);

  const handleDataChange = useCallback((next: InvitationData) => {
    setData(next);
    try {
      const encoded = encodeInvitation(next);
      window.history.replaceState(null, '', `#c=${encoded}`);
    } catch {
      // ignore history errors
    }
  }, []);

  const theme = THEME_MAP[data.th];
  const monogram = useMemo(() => getMonogram(data), [data]);
  const allBlessings = useMemo(
    () => [...customBlessings, ...getDefaultBlessings(data.a, data.b)],
    [customBlessings, data.a, data.b]
  );

  // Sync document title & theme attribute
  useEffect(() => {
    document.title = `${data.a} & ${data.b} · શુભ લગ્ન કંકોત્રી`;
    document.documentElement.setAttribute('data-theme', data.th);
  }, [data.a, data.b, data.th]);

  // Respond to manual URL hash changes (e.g. pasting a #c= link)
  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeInvitation(window.location.hash);
      if (decoded) {
        setData(decoded);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? '' : prev));
    }, 2800);
  }, []);

  const handleShare = useCallback(async () => {
    const url = buildShareUrl(data, window.location.origin, window.location.pathname);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement('textarea');
        temp.value = url;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showToast('કંકોત્રીની લિંક કૉપી થઈ ગઈ! હવે WhatsApp પર શેર કરો.');
    } catch {
      showToast('લિંક તૈયાર છે — એડ્રેસ બારમાંથી કૉપી કરો.');
    }
  }, [data, showToast]);

  const handleAddBlessing = useCallback(
    (blessing: BlessingItem) => {
      setCustomBlessings((prev) => {
        const next = [blessing, ...prev].slice(0, 20);
        try {
          window.localStorage.setItem(CUSTOM_BLESSINGS_KEY, JSON.stringify(next));
        } catch {
          // ignore quota error
        }
        return next;
      });
      showToast('તમારી શુભેચ્છા દીવાલ પર ઉમેરાઈ ગઈ!');
    },
    [showToast]
  );

  const stopAllAudio = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.stop();
      synthRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsMusicPlaying(false);
  }, []);

  const ensureAudioObjectUrl = useCallback(async (settings: MusicSettings): Promise<string | null> => {
    if (settings.mode === 'url' && settings.url) {
      return settings.url;
    }
    if (settings.mode === 'file') {
      if (blobUrlRef.current) return blobUrlRef.current;
      const blob = await loadCustomAudioBlob();
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      blobUrlRef.current = url;
      return url;
    }
    return null;
  }, []);

  const startMusic = useCallback(
    async (overrideSettings?: MusicSettings) => {
      const target = overrideSettings ?? musicSettings;
      if (target.mode === 'default') {
        if (audioRef.current) audioRef.current.pause();
        if (!synthRef.current) {
          const synth = createAmbientSynth(target.volume);
          if (synth) {
            synthRef.current = synth;
            setIsMusicPlaying(true);
          }
        } else {
          synthRef.current.setVolume(target.volume);
          setIsMusicPlaying(true);
        }
        return;
      }

      // Custom file or URL mode
      if (synthRef.current) {
        synthRef.current.stop();
        synthRef.current = null;
      }
      const src = await ensureAudioObjectUrl(target);
      if (!src) {
        // Gracefully fall back to default ambient synth if blob missing
        const fallback = { ...DEFAULT_MUSIC_SETTINGS, volume: target.volume };
        setMusicSettings(fallback);
        saveMusicSettings(fallback);
        const synth = createAmbientSynth(fallback.volume);
        if (synth) {
          synthRef.current = synth;
          setIsMusicPlaying(true);
        }
        return;
      }

      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.loop = true;
      }
      const audio = audioRef.current;
      if (audio.src !== src) {
        audio.src = src;
      }
      audio.volume = target.volume;
      try {
        await audio.play();
        setIsMusicPlaying(true);
      } catch {
        setIsMusicPlaying(false);
        showToast('ઓડિયો પ્લે ન થયો — કૃપા કરીને બીજી ફાઇલ અથવા સીધી .mp3 લિંક વાપરો.');
      }
    },
    [ensureAudioObjectUrl, musicSettings, showToast]
  );

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      stopAllAudio();
    } else {
      void startMusic();
    }
  }, [isMusicPlaying, startMusic, stopAllAudio]);

  const handleVolumeChange = useCallback(
    (vol: number) => {
      setMusicSettings((prev) => {
        const next = { ...prev, volume: vol };
        saveMusicSettings(next);
        return next;
      });
      if (synthRef.current) synthRef.current.setVolume(vol);
      if (audioRef.current) audioRef.current.volume = vol;
    },
    []
  );

  const handleUploadMusic = useCallback(
    async (file: File) => {
      const saved = await saveCustomAudioBlob(file);
      if (!saved) {
        showToast('ગીત સેવ ન થઈ શક્યું — કૃપા કરીને ફરી પ્રયાસ કરો.');
        return;
      }
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
      blobUrlRef.current = URL.createObjectURL(file);
      const next: MusicSettings = {
        mode: 'file',
        fileName: file.name,
        volume: musicSettings.volume,
      };
      setMusicSettings(next);
      saveMusicSettings(next);
      showToast(`"${file.name}" ઉમેરાઈ ગયું!`);
      await startMusic(next);
    },
    [musicSettings.volume, showToast, startMusic]
  );

  const handleSaveMusicUrl = useCallback(
    (url: string) => {
      const next: MusicSettings = {
        mode: 'url',
        url,
        volume: musicSettings.volume,
      };
      setMusicSettings(next);
      saveMusicSettings(next);
      showToast('કસ્ટમ ઓડિયો લિંક સેવ થઈ ગઈ!');
      void startMusic(next);
    },
    [musicSettings.volume, showToast, startMusic]
  );

  const handleResetMusicDefault = useCallback(async () => {
    await clearCustomAudioBlob();
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
    const next: MusicSettings = {
      ...DEFAULT_MUSIC_SETTINGS,
      volume: musicSettings.volume,
    };
    setMusicSettings(next);
    saveMusicSettings(next);
    showToast('મૂળભૂત શરણાઈ સંગીત પાછું સેટ થઈ ગયું.');
    if (isMusicPlaying) {
      await startMusic(next);
    }
  }, [isMusicPlaying, musicSettings.volume, showToast, startMusic]);

  useEffect(() => {
    return () => {
      stopAllAudio();
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
    };
  }, [stopAllAudio]);

  const handleOpenGate = useCallback(() => {
    setStage('intro');
    void startMusic();
  }, [startMusic]);

  const handleFinishIntro = useCallback(() => {
    setStage('card');
    window.scrollTo({ top: 0 });
  }, []);

  const petals = useMemo(
    () => [
      { left: '7%', size: 11, duration: 15, delay: 0, drift: 34, color: theme.petalColors[0] },
      { left: '22%', size: 9, duration: 18, delay: 3, drift: -26, color: theme.petalColors[1] },
      { left: '41%', size: 10, duration: 16, delay: 6, drift: 28, color: theme.petalColors[2] },
      { left: '63%', size: 12, duration: 17, delay: 1.5, drift: -32, color: theme.petalColors[0] },
      { left: '82%', size: 9, duration: 14, delay: 4.5, drift: 22, color: theme.petalColors[1] },
      { left: '93%', size: 10, duration: 19, delay: 8, drift: -28, color: theme.petalColors[2] },
    ],
    [theme.petalColors]
  );

  return (
    <div
      data-theme={data.th}
      className="relative min-h-screen w-full royal-canvas-bg overflow-x-hidden"
    >
      {/* Ambient floating petals around the folio when viewing the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {stage === 'card' &&
          petals.map((petal, idx) => (
            <span
              key={idx}
              className="floating-petal absolute -top-6 rounded-full"
              style={
                {
                  left: petal.left,
                  width: `${petal.size}px`,
                  height: `${Math.round(petal.size * 1.45)}px`,
                  backgroundColor: petal.color,
                  borderRadius: '70% 30% 70% 30%',
                  opacity: 0.65,
                  '--duration': `${petal.duration}s`,
                  '--delay': `${petal.delay}s`,
                  '--drift': `${petal.drift}px`,
                } as React.CSSProperties
              }
            />
          ))}
      </div>

      {/* Stage 1: Animated Royal Palace Door Gate */}
      <OpeningGate
        data={data}
        isOpen={stage !== 'gate'}
        onOpen={handleOpenGate}
      />

      {/* Stage 2: Cinematic Ganesh & Couple Intro Sequence */}
      <CinematicIntro
        active={stage === 'intro'}
        data={data}
        isPlaying={isMusicPlaying}
        onTogglePlay={handleToggleMusic}
        onFinish={handleFinishIntro}
      />

      {/* Non-interactive diagonal "SAMPLE DEMO" watermark across all views */}
      <SampleWatermark variant={stage === 'card' ? 'light' : 'dark'} />

      {/* Top-Left Custom Music Player (Play/Mute + Add Your Own Song) */}
      {stage === 'card' && (
        <MusicPlayerControl
          isPlaying={isMusicPlaying}
          settings={musicSettings}
          onTogglePlay={handleToggleMusic}
          onVolumeChange={handleVolumeChange}
          onUploadFile={handleUploadMusic}
          onSaveUrl={handleSaveMusicUrl}
          onResetDefault={handleResetMusicDefault}
          onNotify={showToast}
        />
      )}

      {/* Quiet Top-Right Utility Controls (subtle Edit + Replay + Share) */}
      {stage === 'card' && (
        <nav
          aria-label="કંકોત્રી ક્રિયાઓ"
          className="fixed top-3 right-3 sm:top-4 sm:right-5 z-40 flex items-center gap-1.5 sm:gap-2"
        >
          <button
            type="button"
            onClick={() => setEditorOpen(true)}
            aria-label="કંકોત્રી સુધારો"
            title="વિગતો સુધારો (Customize / Edit)"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(252, 248, 241, 0.94)',
              borderColor: 'var(--theme-gold)',
              color: 'var(--theme-primary-deep)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
            }}
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setStage('gate')}
            aria-label="રાજવી દ્વાર ફરીથી જુઓ"
            title="દ્વાર ફરીથી જુઓ"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(252, 248, 241, 0.94)',
              borderColor: 'var(--theme-gold)',
              color: 'var(--theme-primary-deep)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
            }}
          >
            <DoorOpen className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setStage('intro')}
            aria-label="સિનેમેટિક ઝલક ફરીથી જુઓ"
            title="ઝલક ફરીથી જુઓ"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'rgba(252, 248, 241, 0.94)',
              borderColor: 'var(--theme-gold)',
              color: 'var(--theme-primary-deep)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
            }}
          >
            <Film className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="કંકોત્રીની લિંક શેર કરો"
            className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 sm:px-3.5 text-xs font-semibold text-[#fcf8f1] transition-transform hover:scale-105 active:scale-95 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--theme-primary)',
              border: '1px solid var(--theme-gold-bright)',
              boxShadow: '0 6px 18px rgba(0,0,0,0.28)',
            }}
          >
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>શેર કરો</span>
          </button>
        </nav>
      )}

      {/* Stage 3: Full Royal Gujarati Wedding Invitation Folio */}
      <div className="relative z-20 flex justify-center px-0 py-0 sm:px-6 sm:py-10">
        <main
          aria-label="ગુજરાતી લગ્ન કંકોત્રી"
          className="ivory-paper relative w-full sm:max-w-[540px] sm:rounded-[28px] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.52)]"
          style={{
            border: '1px solid rgba(230, 198, 117, 0.55)',
          }}
        >
          {/* 1. Full-Bleed Couple Hero Poster */}
          <CoupleHeroPoster data={data} />

          {/* 2. Sacred Ganesh Invitation Header */}
          <header
            id="invitation-header"
            className="relative px-6 pt-14 pb-12 sm:px-10 sm:pt-16 sm:pb-14 text-center"
          >
            <CornerFiligree position="tl" />
            <CornerFiligree position="tr" />

            <div
              className="mx-auto mb-5 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border p-1.5"
              style={{ borderColor: 'var(--theme-gold)' }}
            >
              <img
                src={GANESH_CREST_IMAGE}
                alt="શ્રી ગણેશ"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-cover mix-blend-multiply"
              />
            </div>

            {data.bl === 1 && (
              <p
                className="font-display text-sm sm:text-base font-medium tracking-wide"
                style={{ color: 'var(--theme-primary)' }}
              >
                ॥ શ્રી ગણેશાય નમઃ ॥
              </p>
            )}

            <h1
              className="font-display mt-2 text-[38px] sm:text-[46px] font-semibold leading-[1.15] text-balance"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              શુભ લગ્ન
            </h1>

            {/* Adorable 3D Bride & Groom Couple Showcase */}
            <div className="mx-auto mt-5 mb-3 flex flex-col items-center">
              <div
                className="relative h-[250px] w-[250px] sm:h-[280px] sm:w-[280px] overflow-hidden rounded-[26px] border shadow-[0_14px_34px_rgba(46,21,32,0.1)]"
                style={{
                  borderColor: 'rgba(198, 154, 63, 0.45)',
                  backgroundColor: '#f8eedc',
                }}
              >
                <img
                  src={COUPLE_3D_HERO_IMAGE}
                  alt={`${data.a} અને ${data.b} 3D કપલ`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                aria-label="દંપતી મોનોગ્રામ"
                className="-mt-7 relative z-10 flex h-[64px] w-[64px] sm:h-[68px] sm:w-[68px] items-center justify-center rounded-full border-2 text-sm sm:text-base font-display font-semibold tracking-normal whitespace-nowrap shadow-md"
                style={{
                  borderColor: 'var(--theme-gold)',
                  backgroundColor: 'var(--theme-ivory)',
                  color: 'var(--theme-primary-deep)',
                }}
              >
                {monogram}
              </div>
            </div>

            {/* Couple Names */}
            <p
              className="font-display text-[32px] sm:text-[38px] font-semibold leading-tight text-balance"
              style={{ color: 'var(--theme-ink)' }}
            >
              <span>{data.a}</span>
              <span
                className="mx-2.5 font-serif-latin italic text-3xl sm:text-4xl"
                style={{ color: 'var(--theme-gold-deep)' }}
              >
                &amp;
              </span>
              <span>{data.b}</span>
            </p>

            <HairlineDivider className="my-5" />

            <p
              className="mx-auto max-w-[36ch] text-[15px] leading-[1.8]"
              style={{ color: 'var(--theme-ink-muted)' }}
            >
              {data.fm
                ? data.fm
                : `${data.a} અને ${data.b} ના શુભ લગ્ન પ્રસંગે આપ સહપરિવાર સાદર આમંત્રિત છો.`}
            </p>

            {data.fam && (
              <div className="mt-6">
                <p
                  className="text-xs font-medium tracking-[0.16em]"
                  style={{ color: 'var(--theme-gold-deep)' }}
                >
                  નિવેદક
                </p>
                <p
                  className="font-display mt-1 text-base sm:text-lg font-semibold"
                  style={{ color: 'var(--theme-primary-deep)' }}
                >
                  {data.fam}
                </p>
              </div>
            )}

            <a
              href="#our-story"
              className="mt-8 inline-flex min-h-[40px] flex-col items-center gap-1 text-xs font-medium transition-opacity hover:opacity-75"
              style={{ color: 'var(--theme-gold-deep)' }}
            >
              <span>નીચે જુઓ</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </header>

          <HairlineDivider />

          {/* 3. Illustrated Our Story Section */}
          <StorySection data={data} />

          <HairlineDivider />

          {/* 4. Scratch-to-Reveal Date + Live Countdown */}
          <section
            id="save-the-date"
            aria-labelledby="date-heading"
            className="px-6 sm:px-9 py-12 text-center"
          >
            <p
              className="text-xs font-medium tracking-[0.16em]"
              style={{ color: 'var(--theme-gold-deep)' }}
            >
              શુભ તારીખ
            </p>
            <h2
              id="date-heading"
              className="font-display mt-1.5 text-[28px] sm:text-[32px] font-semibold"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              લગ્ન ક્યારે છે?
            </h2>
            <HairlineDivider className="mt-3 mb-7" />

            <ScratchDateCard date={data.date} time={data.time} />
            <CountdownSection date={data.date} time={data.time} />
          </section>

          <HairlineDivider />

          {/* 5. Wedding Events with Color Swatches */}
          <EventsSection events={data.ev} />

          <HairlineDivider />

          {/* 6. Wedding Day Timeline */}
          <TimelineSection data={data} />

          {(data.vn || data.ad || data.map) && (
            <>
              <HairlineDivider />
              {/* 7. Venue with Google Maps & Google Calendar */}
              <VenueSection data={data} />
            </>
          )}

          <HairlineDivider />

          {/* 8. Interactive WhatsApp RSVP */}
          <RsvpSection
            data={data}
            onShare={handleShare}
            onAddBlessing={handleAddBlessing}
          />

          <HairlineDivider />

          {/* 9. Two-Row Marquee Blessings Wall */}
          <BlessingsWall blessings={allBlessings} />

          {/* 10. Clean Editorial Footer (NO Create/Edit card CTA) */}
          <footer
            className="relative border-t px-6 sm:px-9 py-12 text-center"
            style={{
              borderColor: 'var(--theme-hairline)',
              backgroundColor: 'var(--theme-ivory-deep)',
            }}
          >
            <CornerFiligree position="bl" />
            <CornerFiligree position="br" />

            <div className="mx-auto mb-5 h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border p-1 shadow-[0_8px_22px_rgba(46,21,32,0.08)]"
              style={{
                borderColor: 'var(--theme-gold)',
                backgroundColor: '#fdf5e7',
              }}
            >
              <img
                src={COUPLE_3D_HERO_IMAGE}
                alt={`${data.a} અને ${data.b}`}
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>

            <p
              className="font-display text-xl font-medium leading-relaxed"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              આપના આગમનથી જ આ ખુશી પૂરી થશે
            </p>
            <p
              className="mt-2.5 text-sm font-medium"
              style={{ color: 'var(--theme-ink-muted)' }}
            >
              સપ્રેમ, {data.fam ? data.fam : `${data.a} & ${data.b}`}
            </p>
          </footer>
        </main>
      </div>

      {/* Hidden Creator / Editor Modal */}
      <CreatorModal
        open={editorOpen}
        data={data}
        onChange={handleDataChange}
        onClose={() => setEditorOpen(false)}
        onNotify={showToast}
      />

      {/* Toast Confirmation */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 transition-all duration-300 ${
          toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        {toast && (
          <div
            className="max-w-[90vw] rounded-full border px-5 py-2.5 text-center text-xs sm:text-sm font-medium text-[#fcf8f1] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
            style={{
              backgroundColor: 'rgba(34, 14, 20, 0.94)',
              borderColor: 'var(--theme-gold)',
            }}
          >
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
