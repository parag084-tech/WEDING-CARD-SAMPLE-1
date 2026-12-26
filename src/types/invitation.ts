export type ThemeKey = 'rani' | 'emerald' | 'royal-maroon';

export interface WeddingEvent {
  /** Event / ceremony name */
  n: string;
  /** Optional ceremony date (YYYY-MM-DD or short text) */
  d: string;
  /** Time in HH:MM (24h) or display string */
  t: string;
  /** Dress code guidance */
  dc: string;
  /** Array of hex color swatches */
  c: string[];
}

export interface DayHighlight {
  title: string;
  note: string;
}

export interface StoryItem {
  year: string;
  text: string;
}

/**
 * URL Hash State schema (#c=<base64-json>) matching the requested fields:
 * a, b, fam, date, time, ev, vn, ad, map, bl, th, ph, cp, vp, fm, wa, day, st
 */
export interface InvitationData {
  /** Groom name */
  a: string;
  /** Bride name */
  b: string;
  /** Host family name */
  fam: string;
  /** Wedding date (YYYY-MM-DD) */
  date: string;
  /** Shubh muhurat time (HH:MM) */
  time: string;
  /** Events / ceremonies list */
  ev: WeddingEvent[];
  /** Venue name */
  vn: string;
  /** Venue address */
  ad: string;
  /** Google Maps URL */
  map: string;
  /** Blessing / shloka toggle (1 = show, 0 = hide) */
  bl: 0 | 1;
  /** Theme key */
  th: ThemeKey;
  /** Couple photo / custom crest URL */
  ph: string;
  /** Couple monogram override */
  cp: string;
  /** Venue photo URL */
  vp: string;
  /** Family note / invitation message */
  fm: string;
  /** WhatsApp RSVP number */
  wa: string;
  /** Optional wedding day highlights */
  day: (string | DayHighlight)[];
  /** Optional couple story milestones */
  st: (string | StoryItem)[];
}

export type RsvpStatus = 'yes' | 'blessings';

export interface RsvpState {
  status: RsvpStatus;
  guests: number;
  guestName: string;
  note: string;
}
