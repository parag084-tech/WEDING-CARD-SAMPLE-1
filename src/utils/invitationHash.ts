import type {
  DayHighlight,
  InvitationData,
  RsvpState,
  StoryItem,
  ThemeKey,
  WeddingEvent,
} from '../types/invitation';

const VALID_THEMES: ThemeKey[] = ['rani', 'emerald', 'royal-maroon'];

export const GUJARATI_WEEKDAYS = [
  'રવિવાર',
  'સોમવાર',
  'મંગળવાર',
  'બુધવાર',
  'ગુરુવાર',
  'શુક્રવાર',
  'શનિવાર',
];

export const GUJARATI_MONTHS = [
  'જાન્યુઆરી',
  'ફેબ્રુઆરી',
  'માર્ચ',
  'એપ્રિલ',
  'મે',
  'જૂન',
  'જુલાઈ',
  'ઑગસ્ટ',
  'સપ્ટેમ્બર',
  'ઑક્ટોબર',
  'નવેમ્બર',
  'ડિસેમ્બર',
];

export const DEFAULT_GUJARATI_INVITATION: InvitationData = {
  a: 'આદિત્ય',
  b: 'જીરી',
  fam: 'પટેલ અને શાહ પરિવાર',
  date: '2027-01-24',
  time: '19:30',
  ev: [
    {
      n: 'પીઠી (હળદર)',
      d: '2027-01-23',
      t: '10:00',
      dc: 'પીળો, હળદર અને કેસરી રંગના પરંપરાગત વસ્ત્રો',
      c: ['#f4c430', '#f08c2b'],
    },
    {
      n: 'મહેંદી રસમ',
      d: '2027-01-23',
      t: '16:30',
      dc: 'લીલો, મહેંદી અને પિસ્તા રંગના વસ્ત્રો',
      c: ['#3e7d3a', '#9fc18e'],
    },
    {
      n: 'સંગીત રાસ & ગરબા',
      d: '2027-01-23',
      t: '20:00',
      dc: 'રાજવી નીલો, ચમકદાર અને ઇન્ડો-વેસ્ટર્ન',
      c: ['#2b2a6b', '#c69a3f'],
    },
    {
      n: 'શુભ લગ્ન & ભોજન',
      d: '2027-01-24',
      t: '19:30',
      dc: 'પરંપરાગત, પેસ્ટલ અથવા રાણી પિંક',
      c: ['#a61c5c', '#e9a7c0'],
    },
  ],
  vn: 'રાજમહેલ પેલેસ & લોન્સ',
  ad: 'સિંધુ ભવન રોડ, થલતેજ, અમદાવાદ, ગુજરાત',
  map: 'https://maps.google.com/?q=Sindhu+Bhavan+Road+Ahmedabad',
  bl: 1,
  th: 'rani',
  ph: '',
  cp: '',
  vp: '',
  fm: 'સ્નેહીશ્રી, પરમ કૃપાળુ પરમાત્માની અસીમ કૃપાથી અમારા આંગણે આનંદ અને ઉલ્લાસનો રૂડો અવસર આવ્યો છે. નવદંપતીને આપના શુભાશીર્વાદ આપવા સહપરિવાર પધારવા અમારું ભાવભર્યું આમંત્રણ છે.',
  wa: '',
  day: [],
  st: [],
};

export function normalizeTheme(value: unknown): ThemeKey {
  if (typeof value === 'string') {
    const lower = value.trim().toLowerCase();
    if (VALID_THEMES.includes(lower as ThemeKey)) {
      return lower as ThemeKey;
    }
    if (lower === 'maroon' || lower === 'royal_maroon') {
      return 'royal-maroon';
    }
  }
  return 'rani';
}

export function sanitizeHexColor(color: unknown, fallback = '#c69a3f'): string {
  if (typeof color !== 'string') return fallback;
  const trimmed = color.trim();
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

export function sanitizeExternalUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function sanitizeEvent(raw: unknown): WeddingEvent | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const name = typeof obj.n === 'string' ? obj.n.trim() : '';
  if (!name) return null;
  const colors = Array.isArray(obj.c)
    ? obj.c.map((item) => sanitizeHexColor(item, '')).filter(Boolean).slice(0, 6)
    : [];
  return {
    n: name.slice(0, 80),
    d: typeof obj.d === 'string' ? obj.d.trim().slice(0, 40) : '',
    t: typeof obj.t === 'string' ? obj.t.trim().slice(0, 20) : '',
    dc: typeof obj.dc === 'string' ? obj.dc.trim().slice(0, 120) : '',
    c: colors.length > 0 ? colors : ['#c69a3f'],
  };
}

function sanitizeHighlights(raw: unknown): (string | DayHighlight)[] {
  if (!Array.isArray(raw)) return [];
  const result: (string | DayHighlight)[] = [];
  for (const item of raw.slice(0, 12)) {
    if (typeof item === 'string' && item.trim()) {
      result.push(item.trim().slice(0, 120));
    } else if (item && typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      const title = typeof obj.title === 'string' ? obj.title.trim() : '';
      const note = typeof obj.note === 'string' ? obj.note.trim() : '';
      if (title || note) {
        result.push({ title: title.slice(0, 80), note: note.slice(0, 180) });
      }
    }
  }
  return result;
}

function sanitizeStory(raw: unknown): (string | StoryItem)[] {
  if (!Array.isArray(raw)) return [];
  const result: (string | StoryItem)[] = [];
  for (const item of raw.slice(0, 12)) {
    if (typeof item === 'string' && item.trim()) {
      result.push(item.trim().slice(0, 160));
    } else if (item && typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      const year = typeof obj.year === 'string' ? obj.year.trim() : '';
      const text = typeof obj.text === 'string' ? obj.text.trim() : '';
      if (year || text) {
        result.push({ year: year.slice(0, 24), text: text.slice(0, 220) });
      }
    }
  }
  return result;
}

export function sanitizeInvitation(raw: unknown): InvitationData {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_GUJARATI_INVITATION);
  }
  const obj = raw as Record<string, unknown>;
  const events = Array.isArray(obj.ev)
    ? obj.ev.map(sanitizeEvent).filter((e): e is WeddingEvent => e !== null)
    : [];

  return {
    a:
      typeof obj.a === 'string' && obj.a.trim()
        ? obj.a.trim().slice(0, 60)
        : DEFAULT_GUJARATI_INVITATION.a,
    b:
      typeof obj.b === 'string' && obj.b.trim()
        ? obj.b.trim().slice(0, 60)
        : DEFAULT_GUJARATI_INVITATION.b,
    fam: typeof obj.fam === 'string' ? obj.fam.trim().slice(0, 100) : '',
    date:
      typeof obj.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(obj.date.trim())
        ? obj.date.trim()
        : DEFAULT_GUJARATI_INVITATION.date,
    time:
      typeof obj.time === 'string' && /^\d{1,2}:\d{2}$/.test(obj.time.trim())
        ? obj.time.trim().padStart(5, '0')
        : DEFAULT_GUJARATI_INVITATION.time,
    ev: events.length > 0 ? events : structuredClone(DEFAULT_GUJARATI_INVITATION.ev),
    vn: typeof obj.vn === 'string' ? obj.vn.trim().slice(0, 100) : '',
    ad: typeof obj.ad === 'string' ? obj.ad.trim().slice(0, 200) : '',
    map: sanitizeExternalUrl(obj.map),
    bl: obj.bl === 0 || obj.bl === false || obj.bl === '0' ? 0 : 1,
    th: normalizeTheme(obj.th),
    ph: sanitizeExternalUrl(obj.ph),
    cp: typeof obj.cp === 'string' ? obj.cp.trim().slice(0, 6) : '',
    vp: sanitizeExternalUrl(obj.vp),
    fm: typeof obj.fm === 'string' ? obj.fm.trim().slice(0, 420) : '',
    wa:
      typeof obj.wa === 'string'
        ? obj.wa.replace(/[^\d+]/g, '').slice(0, 16)
        : '',
    day: sanitizeHighlights(obj.day),
    st: sanitizeStory(obj.st),
  };
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(base64: string): Uint8Array {
  const normalized = base64.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Encodes InvitationData into a UTF-8 safe Base64 string (URL-friendly, preserves Gujarati text).
 */
export function encodeInvitation(data: InvitationData): string {
  const clean = sanitizeInvitation(data);
  const json = JSON.stringify(clean);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Extracts and decodes a #c=... URL hash token or raw Base64 JSON string.
 * Supports both legacy standard Base64 (ASCII) and UTF-8 Base64url (Gujarati Unicode).
 */
export function decodeInvitation(hashOrToken: string): InvitationData | null {
  if (!hashOrToken || typeof hashOrToken !== 'string') return null;
  let token = hashOrToken.trim();
  if (token.startsWith('#')) {
    token = token.slice(1);
  }
  const cMatch = token.match(/(?:^|&)c=([^&]+)/);
  if (cMatch) {
    token = cMatch[1];
  } else if (token.startsWith('c=')) {
    token = token.slice(2);
  }
  if (!token) return null;

  try {
    token = decodeURIComponent(token);
  } catch {
    // Keep raw token if already decoded
  }

  try {
    const bytes = base64ToBytes(token);
    const jsonText = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object') return null;
    return sanitizeInvitation(parsed);
  } catch {
    return null;
  }
}

export function buildShareUrl(
  data: InvitationData,
  origin = 'https://kankotri.app',
  pathname = '/'
): string {
  const encoded = encodeInvitation(data);
  return `${origin}${pathname}#c=${encoded}`;
}

export function parseDateParts(dateStr: string): {
  year: number;
  monthIndex: number;
  day: number;
  weekdayIndex: number;
} | null {
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dt = new Date(year, monthIndex, day);
  if (
    Number.isNaN(dt.getTime()) ||
    dt.getFullYear() !== year ||
    dt.getMonth() !== monthIndex ||
    dt.getDate() !== day
  ) {
    return null;
  }
  return { year, monthIndex, day, weekdayIndex: dt.getDay() };
}

export function formatGujaratiDate(dateStr: string): {
  weekday: string;
  dayNum: string;
  monthYear: string;
  short: string;
} {
  const parts = parseDateParts(dateStr);
  if (!parts) {
    return {
      weekday: '',
      dayNum: dateStr || '—',
      monthYear: '',
      short: dateStr || '',
    };
  }
  const weekday = GUJARATI_WEEKDAYS[parts.weekdayIndex];
  const month = GUJARATI_MONTHS[parts.monthIndex];
  const dayNum = String(parts.day);
  return {
    weekday,
    dayNum,
    monthYear: `${month} ${parts.year}`,
    short: `${dayNum} ${month} ${parts.year}`,
  };
}

export function formatGujaratiTime(timeStr: string): string {
  if (!timeStr) return '';
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return timeStr.trim();
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return timeStr.trim();

  let period = 'સવારે';
  if (h >= 12 && h < 16) period = 'બપોરે';
  else if (h >= 16 && h < 20) period = 'સાંજે';
  else if (h >= 20 || h < 4) period = 'રાત્રે';

  const h12 = h % 12 === 0 ? 12 : h % 12;
  const minPart = m === 0 ? '' : `:${String(m).padStart(2, '0')}`;
  return `${period} ${h12}${minPart} વાગ્યે`;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  isToday: boolean;
}

export function getCountdown(
  dateStr: string,
  timeStr: string,
  nowMs = Date.now()
): CountdownParts {
  const parts = parseDateParts(dateStr);
  if (!parts) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false, isToday: false };
  }
  const tMatch = (timeStr || '19:30').trim().match(/^(\d{1,2}):(\d{2})$/);
  const hh = tMatch ? Number(tMatch[1]) : 19;
  const mm = tMatch ? Number(tMatch[2]) : 30;
  const target = new Date(parts.year, parts.monthIndex, parts.day, hh, mm, 0).getTime();
  const diff = target - nowMs;

  if (diff <= 0) {
    const nowDate = new Date(nowMs);
    const isToday =
      nowDate.getFullYear() === parts.year &&
      nowDate.getMonth() === parts.monthIndex &&
      nowDate.getDate() === parts.day;
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, isToday };
  }

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return { days, hours, minutes, seconds, isPast: false, isToday: days === 0 };
}

function firstGrapheme(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const seg = new Intl.Segmenter('gu', { granularity: 'grapheme' });
    const iter = seg.segment(trimmed)[Symbol.iterator]();
    const first = iter.next();
    if (!first.done && first.value?.segment) {
      return first.value.segment;
    }
  }
  return Array.from(trimmed)[0] || '';
}

export function getMonogram(data: InvitationData): string {
  if (data.cp && data.cp.trim()) {
    return data.cp.trim().slice(0, 6);
  }
  const g1 = firstGrapheme(data.a);
  const g2 = firstGrapheme(data.b);
  if (!g1 && !g2) return 'શુભ';
  // Add a clean separator between Gujarati glyphs so combined vowel marks don't collide
  const isIndic = /[\u0A80-\u0AFF\u0900-\u097F]/.test(g1 + g2);
  if (isIndic) {
    return `${g1}·${g2}`;
  }
  return `${g1.toUpperCase()}${g2.toUpperCase()}`;
}

export function buildWhatsAppRsvpUrl(data: InvitationData, rsvp: RsvpState): string {
  const cleanPhone = data.wa.replace(/\D/g, '');
  const sender = rsvp.guestName.trim() ? `— ${rsvp.guestName.trim()}` : '';
  const coupleLine = `${data.a} અને ${data.b}`;

  const body =
    rsvp.status === 'yes'
      ? `નમસ્તે! 🙏 અમે ${coupleLine} ના શુભ લગ્ન પ્રસંગે ચોક્કસ પધારીશું (${rsvp.guests} વ્યક્તિ).`
      : `નમસ્તે! 💐 અમે ${coupleLine} ના શુભ લગ્નમાં હાજર રહી શકીશું નહીં, પણ અમારા અંતરના ખૂબ ખૂબ આશીર્વાદ અને શુભેચ્છાઓ પાઠવીએ છીએ.`;

  const extraNote = rsvp.note.trim() ? `\nશુભેચ્છા: ${rsvp.note.trim()}` : '';
  const signature = sender ? `\n${sender}` : '';
  const message = `${body}${extraNote}${signature}`;
  const encoded = encodeURIComponent(message);

  if (cleanPhone.length >= 8) {
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildGoogleCalendarUrl(data: InvitationData): string {
  const parts = parseDateParts(data.date);
  if (!parts) return 'https://calendar.google.com/calendar/render?action=TEMPLATE';
  const tMatch = (data.time || '19:30').trim().match(/^(\d{1,2}):(\d{2})$/);
  const hh = tMatch ? Number(tMatch[1]) : 19;
  const mm = tMatch ? Number(tMatch[2]) : 30;

  const pad = (n: number) => String(n).padStart(2, '0');
  const startStr = `${parts.year}${pad(parts.monthIndex + 1)}${pad(parts.day)}T${pad(hh)}${pad(mm)}00`;
  const endHour = Math.min(23, hh + 4);
  const endStr = `${parts.year}${pad(parts.monthIndex + 1)}${pad(parts.day)}T${pad(endHour)}${pad(mm)}00`;

  const location = [data.vn, data.ad].filter(Boolean).join(', ');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${data.a} & ${data.b} · શુભ લગ્ન`,
    dates: `${startStr}/${endStr}`,
    ctz: 'Asia/Kolkata',
    details: data.fm || `${data.a} અને ${data.b} ના શુભ લગ્ન પ્રસંગે આપ સહપરિવાર સાદર આમંત્રિત છો.`,
  });
  if (location) {
    params.set('location', location);
  }
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export interface BlessingItem {
  text: string;
  author: string;
}

export function getDefaultBlessings(a: string, b: string): BlessingItem[] {
  return [
    {
      text: `${a} બેટા, ઘોડી પર બહુ નાચતો નહીં, નહીંતર ઘોડી થાકી જશે!`,
      author: 'ફોઈજી, વડોદરા',
    },
    {
      text: `${b}, સંગીત રાસમાં મારું ફેવરિટ ગરબા ગીત પાક્કું રાખજે!`,
      author: 'રિયા, બેસ્ટ ફ્રેન્ડ',
    },
    {
      text: 'બે પરિવાર, એક અનમોલ ખુશી. બંનેને અંતરના ખૂબ આશીર્વાદ.',
      author: 'દાદીમા',
    },
    {
      text: 'ભાઈ ફાઇનલી! હવે ગ્રુપ ચેટમાં શુભ સમાચારની ધમાલ!',
      author: 'કૉલેજ મિત્રો',
    },
    {
      text: 'જમાઈરાજા, શાહી ભોજનમાં ઊંધિયું-જલેબી ગણીને ખાજો!',
      author: 'મામાજી, સુરત',
    },
    {
      text: 'તમારી પ્રેમ કહાની વાંચીને દિલ ખુશ થઈ ગયું.',
      author: 'માસી, અમદાવાદ',
    },
    {
      text: 'બંનેની જોડી હંમેશા આવી જ હસતી અને મહેકતી રહે.',
      author: 'નેહા દીદી',
    },
    {
      text: 'ફેરા સમયે મોબાઇલ બંધ — ફોટોગ્રાફીની જવાબદારી અમારી!',
      author: 'કઝિન્સ ટીમ',
    },
  ];
}

export interface WeddingDayStep {
  time: string;
  title: string;
  note: string;
}

export const DEFAULT_WEDDING_TIMELINE: WeddingDayStep[] = [
  {
    time: 'સાંજે 7:30 વાગ્યે',
    title: 'જાન આગમન',
    note: 'ઢોલ, સાફો અને ઘોડી. નાચવા માટે તૈયાર થઈને પધારજો!',
  },
  {
    time: 'રાત્રે 8:45 વાગ્યે',
    title: 'વરમાળા',
    note: 'હાર પહેલા કોણ પહેરાવશે? બંને તરફની ટીમ પૂરી તૈયાર છે.',
  },
  {
    time: 'રાત્રે 9:30 વાગ્યે',
    title: 'શાહી ભોજન',
    note: 'ગરમાગરમ ઊંધિયું-પૂરીથી લઈને શુદ્ધ ઘીની જલેબી સુધીની મિજબાની.',
  },
  {
    time: 'રાત્રે 11:15 વાગ્યે',
    title: 'હસ્તમેળાપ & ફેરા',
    note: 'સાત ફેરા, સાત વચન અને વડીલોના પાવન આશીર્વાદ.',
  },
  {
    time: 'સવારે 5:30 વાગ્યે',
    title: 'વિદાય',
    note: 'સવારના પ્રથમ કિરણ સાથે લાગણીભીની વિદાય. રૂમાલ સાથે રાખજો.',
  },
];
