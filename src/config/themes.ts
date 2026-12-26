import type { ThemeKey } from '../types/invitation';

import couple3dHeroImg from '../assets/images/couple_3d_hero_1798271651984.jpg';
import doorEmeraldImg from '../assets/images/door_emerald_1798269245919.jpg';
import doorMaroonImg from '../assets/images/door_maroon_1798269245516.jpg';
import doorRaniImg from '../assets/images/door_rani_1798269242266.jpg';
import event3dHaldiImg from '../assets/images/event_3d_haldi_1798271654965.jpg';
import event3dMehendiImg from '../assets/images/event_3d_mehendi_1798271653465.jpg';
import event3dSangeetImg from '../assets/images/event_3d_sangeet_1798271657068.jpg';
import event3dShaadiImg from '../assets/images/event_3d_shaadi_1798271655234.jpg';
import ganeshCrestImg from '../assets/images/ganesh_crest_1798269244618.jpg';
import introCoupleImg from '../assets/images/intro_couple_mandap_1798270903863.jpg';
import introGaneshImg from '../assets/images/intro_ganesh_card_1798270904408.jpg';
import storyChaiImg from '../assets/images/story_chai_sunset_1798270905420.jpg';
import storyGarbaImg from '../assets/images/story_garba_dance_1798270902749.jpg';
import storyGathbandhanImg from '../assets/images/story_gathbandhan_1798270903329.jpg';
import storyKiteImg from '../assets/images/story_kite_terrace_1798270904801.jpg';
import venueCourtyardImg from '../assets/images/venue_courtyard_1798269247895.jpg';

export interface ThemeMeta {
  key: ThemeKey;
  labelGu: string;
  subtitleGu: string;
  swatch: string;
  secondarySwatch: string;
  doorImage: string;
  petalColors: string[];
}

export const GANESH_CREST_IMAGE = ganeshCrestImg;
export const DEFAULT_VENUE_IMAGE = venueCourtyardImg;

export const INTRO_GANESH_IMAGE = introGaneshImg;
export const INTRO_COUPLE_IMAGE = introCoupleImg;

export const STORY_IMAGES = {
  kite: storyKiteImg,
  garba: storyGarbaImg,
  chai: storyChaiImg,
  gathbandhan: storyGathbandhanImg,
};

export const COUPLE_3D_HERO_IMAGE = couple3dHeroImg;

export const EVENT_3D_IMAGES = {
  haldi: event3dHaldiImg,
  mehendi: event3dMehendiImg,
  sangeet: event3dSangeetImg,
  shaadi: event3dShaadiImg,
};

/**
 * Matches a Gujarati or English wedding event name to its 3D couple illustration.
 */
export function getEventCharacterImage(name: string): string {
  const n = (name || '').toLowerCase();
  if (/haldi|pithi|પીઠી|હળદર/.test(n)) return EVENT_3D_IMAGES.haldi;
  if (/mehendi|mehndi|henna|મહેંદી|મહેં/.test(n)) return EVENT_3D_IMAGES.mehendi;
  if (/sangeet|garba|raas|dandiya|સંગીત|ગરબા|રાસ|દાંડિયા|dj/.test(n)) {
    return EVENT_3D_IMAGES.sangeet;
  }
  if (/shaadi|shadi|lagna|wedding|varmala|fera|reception|લગ્ન|વરમાળા|ફેરા|ભોજન|રિસેપ્શન/.test(n)) {
    return EVENT_3D_IMAGES.shaadi;
  }
  return COUPLE_3D_HERO_IMAGE;
}

export const THEME_MAP: Record<ThemeKey, ThemeMeta> = {
  rani: {
    key: 'rani',
    labelGu: 'રાણી પિંક',
    subtitleGu: 'શાહી ગુલાબી અને સોનેરી',
    swatch: '#a61c5c',
    secondarySwatch: '#c69a3f',
    doorImage: doorRaniImg,
    petalColors: ['#e06c9f', '#f4b5c9', '#e5a93b'],
  },
  emerald: {
    key: 'emerald',
    labelGu: 'નીલમ લીલો',
    subtitleGu: 'પન્ના લીલો અને સોનેરી',
    swatch: '#0f5c43',
    secondarySwatch: '#c8a24a',
    doorImage: doorEmeraldImg,
    petalColors: ['#e6f2ed', '#f2cf7e', '#d6e8d4'],
  },
  'royal-maroon': {
    key: 'royal-maroon',
    labelGu: 'રાજવી મરૂન',
    subtitleGu: 'ઘેરો મરૂન અને કસુંબલ',
    swatch: '#7a1c24',
    secondarySwatch: '#c99d43',
    doorImage: doorMaroonImg,
    petalColors: ['#a62c38', '#e5a93b', '#e0919a'],
  },
};

export const THEME_LIST: ThemeMeta[] = [
  THEME_MAP.rani,
  THEME_MAP.emerald,
  THEME_MAP['royal-maroon'],
];

export const SWATCH_PRESETS = [
  { name: 'હળદર પીળો', hex: '#f4c430' },
  { name: 'મહેંદી લીલો', hex: '#3e7d3a' },
  { name: 'રાજવી નીલો', hex: '#2b2a6b' },
  { name: 'રાણી પિંક', hex: '#d81b60' },
  { name: 'પેસ્ટલ ગુલાબી', hex: '#e9a7c0' },
  { name: 'કેસરી ગલગોટો', hex: '#ea6c1f' },
  { name: 'મરૂન કસુંબલ', hex: '#7a1c24' },
  { name: 'સોનેરી ચંપા', hex: '#c69a3f' },
  { name: 'આઇવરી શ્વેત', hex: '#f3e8d2' },
  { name: 'મોરપીંછ લીલો', hex: '#0f5c43' },
];
