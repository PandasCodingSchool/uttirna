export type AtlasCategoryId =
  | 'rivers'
  | 'lakes'
  | 'parks'
  | 'sanct'
  | 'passes'
  | 'peaks'
  | 'dams'
  | 'ramsar'
  | 'bio'
  | 'tiger';

export type AtlasLang = 'en' | 'hi';

export interface AtlasGrid {
  w: number;
  h: number;
  lon0: number;
  lat0: number;
  lon1: number;
  lat1: number;
}

export type LonLat = [number, number];

export interface AtlasTerrainData {
  grid: AtlasGrid;
  elev: string;
  india: LonLat[][];
}

export interface AtlasBordersData {
  states: LonLat[][];
  stateShapes: Record<string, LonLat[][]>;
}

export interface AtlasFeatureItem {
  name: string;
  hn: string;
  fact: string;
  hf: string;
  lat?: number;
  lon?: number;
  lines?: LonLat[][];
  st?: string;
  nopin?: number | boolean;
}

export interface AtlasMetaData {
  counts: Record<AtlasCategoryId, number>;
}

export interface AtlasCategoryConfig {
  id: AtlasCategoryId;
  en: string;
  hi: string;
  colorHex: string;
  colorInt: number;
  quizEnabled: boolean;
}

export const ATLAS_CATEGORIES: AtlasCategoryConfig[] = [
  { id: 'rivers', en: 'Rivers', hi: 'नदियाँ', colorHex: '#0b63c9', colorInt: 0x0b63c9, quizEnabled: true },
  { id: 'lakes', en: 'Lakes', hi: 'झीलें', colorHex: '#00a6c7', colorInt: 0x00a6c7, quizEnabled: true },
  { id: 'parks', en: 'National parks', hi: 'राष्ट्रीय उद्यान', colorHex: '#14672f', colorInt: 0x14672f, quizEnabled: true },
  { id: 'sanct', en: 'Wildlife sanctuaries', hi: 'वन्यजीव अभयारण्य', colorHex: '#f07c00', colorInt: 0xf07c00, quizEnabled: false },
  { id: 'passes', en: 'Mountain passes', hi: 'पर्वतीय दर्रे', colorHex: '#ffc400', colorInt: 0xffc400, quizEnabled: true },
  { id: 'peaks', en: 'Peaks', hi: 'पर्वत शिखर', colorHex: '#8c2f1b', colorInt: 0x8c2f1b, quizEnabled: true },
  { id: 'dams', en: 'Dams', hi: 'बाँध', colorHex: '#7b3fc4', colorInt: 0x7b3fc4, quizEnabled: true },
  { id: 'ramsar', en: 'Ramsar sites', hi: 'रामसर स्थल', colorHex: '#00897b', colorInt: 0x00897b, quizEnabled: true },
  { id: 'bio', en: 'Biosphere reserves', hi: 'जैवमंडल आरक्षित क्षेत्र', colorHex: '#d63384', colorInt: 0xd63384, quizEnabled: true },
  { id: 'tiger', en: 'Tiger reserves', hi: 'बाघ अभयारण्य', colorHex: '#d97706', colorInt: 0xd97706, quizEnabled: true },
];

export const ATLAS_CATEGORY_MAP: Record<AtlasCategoryId, AtlasCategoryConfig> = Object.fromEntries(
  ATLAS_CATEGORIES.map((c) => [c.id, c]),
) as Record<AtlasCategoryId, AtlasCategoryConfig>;

export const ATLAS_TEXT = {
  en: {
    title: 'Geography of India',
    subtitle: '3D study atlas',
    searchPlaceholder: 'Search name or state',
    defaultPrompt: 'Pick a name from the list, or tap it on the map.',
    quizMe: 'Quiz me',
    exitQuiz: 'Exit quiz',
    stateBorders: 'State borders',
    topView: 'Top view',
    reset: 'Reset',
    langToggle: 'हिन्दी',
    findPrefix: 'Find: ',
    tapOnMapScore: 'Tap it on the map. Score ',
    correctTitle: 'Correct!',
    wrongTitle: 'Not quite',
    youPickedPrefix: 'You picked ',
    highlightedPrefix: 'Highlighted: ',
    scorePrefix: 'Score ',
    controlsNote: 'Drag to rotate, scroll to zoom, right-drag to move. Heights exaggerated; locations approximate.',
    loadingMap: 'Loading 3D atlas of India…',
    loadingCategory: 'Loading layer…',
    noResults: 'No matching locations in this category.',
    webglUnavailableTitle: '3D view unavailable on this device — showing interactive study list',
    webglUnavailableSub: 'Browse all 10 exam geography topics, search by name or state, and switch between English and Hindi.',
    quizPromptBanner: 'Quiz mode active — tap the pin or river directly on the 3D map.',
  },
  hi: {
    title: 'भारत का भूगोल',
    subtitle: '3D अध्ययन एटलस',
    searchPlaceholder: 'नाम या राज्य खोजें',
    defaultPrompt: 'सूची से नाम चुनें या मानचित्र पर टैप करें।',
    quizMe: 'क्विज़',
    exitQuiz: 'क्विज़ बंद करें',
    stateBorders: 'राज्य सीमाएँ',
    topView: 'ऊपर से',
    reset: 'रीसेट',
    langToggle: 'English',
    findPrefix: 'खोजें: ',
    tapOnMapScore: 'मानचित्र पर टैप करें। अंक ',
    correctTitle: 'सही!',
    wrongTitle: 'गलत',
    youPickedPrefix: 'आपने चुना: ',
    highlightedPrefix: 'सही उत्तर: ',
    scorePrefix: 'अंक ',
    controlsNote: 'घुमाने के लिए खींचें, ज़ूम के लिए स्क्रॉल करें। ऊँचाई बढ़ाकर दिखाई गई है; स्थान अनुमानित हैं।',
    loadingMap: 'भारत का 3D मानचित्र लोड हो रहा है…',
    loadingCategory: 'श्रेणी लोड हो रही है…',
    noResults: 'इस श्रेणी में कोई परिणाम नहीं मिला।',
    webglUnavailableTitle: 'इस डिवाइस पर 3D दृश्य उपलब्ध नहीं है — अध्ययन सूची दिखाई जा रही है',
    webglUnavailableSub: 'सभी 10 भूगोल श्रेणियाँ ब्राउज़ करें, नाम या राज्य खोजें, और हिंदी/अंग्रेज़ी बदलें।',
    quizPromptBanner: 'क्विज़ मोड चालू है — 3D मानचित्र पर सही स्थान पर टैप करें।',
  },
} as const;

export function getItemName(item: AtlasFeatureItem, lang: AtlasLang): string {
  return lang === 'hi' && item.hn ? item.hn : item.name;
}

export function getItemFact(item: AtlasFeatureItem, lang: AtlasLang): string {
  return lang === 'hi' && item.hf ? item.hf : item.fact;
}

export function getCategoryLabel(cat: AtlasCategoryConfig, lang: AtlasLang): string {
  return lang === 'hi' ? cat.hi : cat.en;
}
