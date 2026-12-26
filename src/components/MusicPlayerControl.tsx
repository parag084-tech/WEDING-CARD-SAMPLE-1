import { useRef, useState } from 'react';
import {
  Link2,
  Music2,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { isValidAudioUrl, type MusicSettings } from '../utils/musicStorage';

interface MusicPlayerControlProps {
  isPlaying: boolean;
  settings: MusicSettings;
  onTogglePlay: () => void;
  onVolumeChange: (volume: number) => void;
  onUploadFile: (file: File) => Promise<void>;
  onSaveUrl: (url: string) => void;
  onResetDefault: () => Promise<void>;
  onNotify: (message: string) => void;
}

const MAX_AUDIO_BYTES = 30 * 1024 * 1024; // 30 MB

export function MusicPlayerControl({
  isPlaying,
  settings,
  onTogglePlay,
  onVolumeChange,
  onUploadFile,
  onSaveUrl,
  onResetDefault,
  onNotify,
}: MusicPlayerControlProps) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [urlInput, setUrlInput] = useState(settings.mode === 'url' ? settings.url || '' : '');
  const [urlError, setUrlError] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const trackLabel =
    settings.mode === 'file' && settings.fileName
      ? settings.fileName
      : settings.mode === 'url' && settings.url
      ? 'કસ્ટમ ઓડિયો લિંક'
      : 'મૂળભૂત શરણાઈ સંગીત';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('audio/') && !/\.(mp3|m4a|wav|ogg|aac|webm)$/i.test(file.name)) {
      onNotify('કૃપા કરીને માન્ય ઓડિયો ફાઇલ (MP3/M4A/WAV) પસંદ કરો.');
      return;
    }
    if (file.size > MAX_AUDIO_BYTES) {
      onNotify('ફાઇલ 30 MB થી નાની હોવી જોઈએ.');
      return;
    }

    setUploading(true);
    try {
      await onUploadFile(file);
      setUrlError('');
    } finally {
      setUploading(false);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!isValidAudioUrl(trimmed)) {
      setUrlError('કૃપા કરીને માન્ય https:// ઓડિયો લિંક નાખો.');
      return;
    }
    setUrlError('');
    onSaveUrl(trimmed);
  };

  return (
    <>
      {/* Symmetrical Top-Left Floating Music Controls */}
      <div
        aria-label="સંગીત નિયંત્રણ"
        className="fixed top-3 left-3 sm:top-4 sm:left-5 z-40 flex items-center gap-2"
      >
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો'}
          title={isPlaying ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105 active:scale-95"
          style={{
            backgroundColor: isPlaying
              ? 'var(--theme-primary)'
              : 'rgba(252, 248, 241, 0.94)',
            borderColor: isPlaying
              ? 'var(--theme-gold-bright)'
              : 'var(--theme-gold)',
            color: isPlaying ? '#fcf8f1' : 'var(--theme-primary-deep)',
            boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
          }}
        >
          {isPlaying ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            setUrlInput(settings.mode === 'url' ? settings.url || '' : '');
            setUrlError('');
            setPanelOpen((v) => !v);
          }}
          aria-label="તમારું સંગીત ઉમેરો અથવા બદલો"
          aria-expanded={panelOpen}
          title="સંગીત ઉમેરો / બદલો"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105 active:scale-95"
          style={{
            backgroundColor: 'rgba(252, 248, 241, 0.94)',
            borderColor: 'var(--theme-gold)',
            color: 'var(--theme-primary-deep)',
            boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
          }}
        >
          <Music2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Compact Music Picker Dialog */}
      {panelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="music-dialog-title"
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/55 p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPanelOpen(false);
          }}
        >
          <div
            className="w-full max-w-[380px] rounded-2xl border p-5 shadow-[0_24px_60px_rgba(0,0,0,0.48)]"
            style={{
              backgroundColor: 'var(--theme-ivory)',
              borderColor: 'var(--theme-gold)',
              color: 'var(--theme-ink)',
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  className="text-[11px] font-medium tracking-[0.14em]"
                  style={{ color: 'var(--theme-gold-deep)' }}
                >
                  લગ્નનું સંગીત
                </p>
                <h2
                  id="music-dialog-title"
                  className="font-display mt-0.5 text-xl font-semibold"
                  style={{ color: 'var(--theme-primary-deep)' }}
                >
                  તમારું મનપસંદ ગીત ઉમેરો
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label="સંગીત વિન્ડો બંધ કરો"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-black/5"
                style={{
                  borderColor: 'var(--theme-hairline)',
                  color: 'var(--theme-ink-muted)',
                }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Active Track Bar */}
            <div
              className="mt-4 flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5"
              style={{
                backgroundColor: 'var(--theme-ivory-deep)',
                borderColor: 'var(--theme-hairline)',
              }}
            >
              <div className="min-w-0 flex-1">
                <p
                  className="text-[11px]"
                  style={{ color: 'var(--theme-ink-muted)' }}
                >
                  હાલનું સંગીત
                </p>
                <p
                  className="truncate text-sm font-medium"
                  style={{ color: 'var(--theme-primary-deep)' }}
                >
                  {trackLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={onTogglePlay}
                className="shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#fcf8f1] transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                {isPlaying ? 'બંધ કરો' : 'વગાડો'}
              </button>
            </div>

            {/* Volume Slider */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label
                  htmlFor="kankotri-volume"
                  className="font-medium"
                  style={{ color: 'var(--theme-ink)' }}
                >
                  અવાજ (Volume)
                </label>
                <span
                  className="tabular-nums font-medium"
                  style={{ color: 'var(--theme-gold-deep)' }}
                >
                  {Math.round(settings.volume * 100)}%
                </span>
              </div>
              <input
                id="kankotri-volume"
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(settings.volume * 100)}
                onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
                className="w-full cursor-pointer accent-[#a61c5c]"
              />
            </div>

            {/* Upload Local Audio File */}
            <div className="mt-5">
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,.mp3,.m4a,.wav,.ogg,.aac"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium text-[#fcf8f1] transition-opacity hover:opacity-95 disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--theme-primary)',
                  borderColor: 'var(--theme-gold)',
                }}
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>
                  {uploading
                    ? 'અપલોડ થઈ રહ્યું છે...'
                    : 'ફોન/કમ્પ્યુટરમાંથી ગીત પસંદ કરો'}
                </span>
              </button>
              <p
                className="mt-1.5 text-center text-[11px]"
                style={{ color: 'var(--theme-ink-muted)' }}
              >
                MP3, M4A, WAV અથવા OGG (મહત્તમ 30 MB) — તમારા બ્રાઉઝરમાં સેવ રહેશે
              </p>
            </div>

            {/* Paste Audio URL */}
            <form onSubmit={handleUrlSubmit} className="mt-4 pt-4 border-t" style={{ borderColor: 'var(--theme-hairline)' }}>
              <label
                htmlFor="custom-audio-url"
                className="flex items-center gap-1.5 text-xs font-medium mb-1.5"
                style={{ color: 'var(--theme-ink)' }}
              >
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>અથવા સીધી ઓડિયો લિંક (.mp3) પેસ્ટ કરો</span>
              </label>
              <div className="flex gap-2">
                <input
                  id="custom-audio-url"
                  type="url"
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    if (urlError) setUrlError('');
                  }}
                  placeholder="https://example.com/song.mp3"
                  className="min-w-0 flex-1 rounded-xl border bg-white/85 px-3 py-2 text-xs sm:text-sm focus:border-[var(--theme-gold)]"
                  style={{ borderColor: 'var(--theme-hairline)', color: 'var(--theme-ink)' }}
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors hover:bg-black/5"
                  style={{
                    borderColor: 'var(--theme-gold)',
                    color: 'var(--theme-primary-deep)',
                    backgroundColor: 'var(--theme-ivory-deep)',
                  }}
                >
                  સેવ કરો
                </button>
              </div>
              {urlError && (
                <p className="mt-1.5 text-xs text-red-700">{urlError}</p>
              )}
            </form>

            {/* Reset to Default */}
            {settings.mode !== 'default' && (
              <button
                type="button"
                onClick={async () => {
                  await onResetDefault();
                  setUrlInput('');
                  setUrlError('');
                }}
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-medium transition-colors hover:bg-black/5"
                style={{
                  borderColor: 'var(--theme-hairline)',
                  color: 'var(--theme-ink-muted)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>મૂળભૂત શરણાઈ સંગીત પાછું રાખો</span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
