/** Reading preferences, saved on this device and applied to practice questions. */
export const TEXT_SIZES = [100, 115, 130, 145];
export const TEXT_SIZE_KEY = 'practice_text_size';
export const LINE_SPACINGS = [
  { id: 'compact', label: 'Compact', value: 1.45 },
  { id: 'comfortable', label: 'Comfortable', value: 1.65 },
  { id: 'airy', label: 'Airy', value: 1.95 },
];
export const LINE_SPACING_KEY = 'practice_line_spacing';
export const BILINGUAL_KEY = 'practice_show_both';

export const readLineSpacing = () => LINE_SPACINGS.find((s) => s.id === localStorage.getItem(LINE_SPACING_KEY)) ?? LINE_SPACINGS[1];
export const readShowBoth = () => localStorage.getItem(BILINGUAL_KEY) === '1';
