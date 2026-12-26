export type MusicSourceMode = 'default' | 'file' | 'url';

export interface MusicSettings {
  mode: MusicSourceMode;
  fileName?: string;
  url?: string;
  volume: number;
}

export const DEFAULT_MUSIC_SETTINGS: MusicSettings = {
  mode: 'default',
  volume: 0.65,
};

const META_KEY = 'kankotri_music_meta_v1';
const DB_NAME = 'kankotri_music_db';
const STORE_NAME = 'tracks';
const TRACK_KEY = 'custom_song';

export function loadMusicSettings(): MusicSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_MUSIC_SETTINGS };
  try {
    const raw = window.localStorage.getItem(META_KEY);
    if (!raw) return { ...DEFAULT_MUSIC_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<MusicSettings>;
    const mode: MusicSourceMode =
      parsed.mode === 'file' || parsed.mode === 'url' ? parsed.mode : 'default';
    const volume =
      typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)
        ? Math.min(1, Math.max(0, parsed.volume))
        : DEFAULT_MUSIC_SETTINGS.volume;
    return {
      mode,
      fileName: typeof parsed.fileName === 'string' ? parsed.fileName : undefined,
      url: typeof parsed.url === 'string' ? parsed.url : undefined,
      volume,
    };
  } catch {
    return { ...DEFAULT_MUSIC_SETTINGS };
  }
}

export function saveMusicSettings(settings: MusicSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(META_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

function openMusicDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveCustomAudioBlob(blob: Blob): Promise<boolean> {
  const db = await openMusicDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, TRACK_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        resolve(false);
      };
    } catch {
      db.close();
      resolve(false);
    }
  });
}

export async function loadCustomAudioBlob(): Promise<Blob | null> {
  const db = await openMusicDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(TRACK_KEY);
      req.onsuccess = () => {
        db.close();
        resolve(req.result instanceof Blob ? req.result : null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

export async function clearCustomAudioBlob(): Promise<void> {
  const db = await openMusicDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(TRACK_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export interface AmbientSynthHandle {
  stop: () => void;
  setVolume: (volume: number) => void;
}

/**
 * Synthesizes a serene Indian tanpura drone + gentle temple chime melody.
 * Zero external audio files required when no custom song is added.
 */
export function createAmbientSynth(initialVolume = 0.65): AmbientSynthHandle | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const master = ctx.createGain();
    const targetGain = Math.max(0.0001, initialVolume * 0.14);
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(targetGain, ctx.currentTime + 0.9);
    master.connect(ctx.destination);

    const freqs = [130.81, 196.0, 261.63];
    const oscs: OscillatorNode[] = [];
    for (const f of freqs) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.value = f === 130.81 ? 0.36 : f === 196.0 ? 0.22 : 0.14;
      osc.connect(g);
      g.connect(master);
      osc.start();
      oscs.push(osc);
    }

    const bellNotes = [523.25, 659.25, 783.99, 659.25];
    let noteIdx = 0;
    const chime = () => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(bellNotes[noteIdx % bellNotes.length], now);
      noteIdx++;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.18, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + 3.0);
    };

    chime();
    const interval = window.setInterval(chime, 2600);

    return {
      setVolume: (vol: number) => {
        try {
          const nextGain = Math.max(0.0001, Math.min(1, vol) * 0.14);
          master.gain.setTargetAtTime(nextGain, ctx.currentTime, 0.12);
        } catch {
          // ignore closed context
        }
      },
      stop: () => {
        window.clearInterval(interval);
        try {
          master.gain.cancelScheduledValues(ctx.currentTime);
          master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
          master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
          window.setTimeout(() => {
            for (const o of oscs) {
              try {
                o.stop();
              } catch {
                // ignore
              }
            }
            void ctx.close();
          }, 420);
        } catch {
          void ctx.close();
        }
      },
    };
  } catch {
    return null;
  }
}

export function isValidAudioUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
