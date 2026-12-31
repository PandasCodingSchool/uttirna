import { api, post } from './client';
import { API_URL } from './config';

export type Language = 'en' | 'hi' | 'mr';

export type Option = { option_id: string; option_label: string; option_text: string; is_correct: boolean; translations?: Record<string, string> };

export type Question = {
  question_id: string;
  question_text: string;
  translations?: Translations;
  passage_text?: string | null;
  passage_translations?: Translations;
  options: Option[];
  assets?: { asset_id: string; url?: string | null; caption?: string | null; table_markdown?: string | null }[];
  hierarchy?: { subject_name?: string | null; is_primary?: boolean }[];
  exam_type?: string | null;
  source_year?: number | null;
};

export type Solution = { explanation?: { detailed_solution?: string | null; common_mistake?: string | null } | null };

/** The key the backend stores each translation under. */
const STORED: Record<Language, string> = { en: 'ENGLISH', hi: 'HINDI', mr: 'MARATHI' };

/** Practice endpoints send a translation as text; test endpoints wrap it, e.g. { question_text }. */
export type Translations = Record<string, string | { question_text?: string; passage_text?: string; text?: string } | null>;

/** The text in the wanted language, falling back to the original. */
export function inLanguage(lang: Language, translations: Translations | undefined, original: string): string {
  const found = translations?.[STORED[lang]] || translations?.[lang];
  const text = typeof found === 'string' ? found : found?.question_text || found?.passage_text || found?.text;
  return text || original;
}

export const assetUrl = (path: string) => (path.startsWith('http') ? path : `${API_URL}${path}`);

export const listQuestions = (page: number, limit: number) =>
  api<{ items: Question[]; pages: number }>(`/questions?page=${page}&limit=${limit}`, { auth: false });

export const getSolution = (questionId: string, lang: Language) =>
  api<Solution>(`/questions/${questionId}/solution?language=${lang}`, { auth: false });

export type ReportReason = 'WRONG_ANSWER' | 'TYPO' | 'OTHER';

/** `OTHER` needs a description; a second open report on the same question is refused with 409. */
export const reportQuestion = (questionId: string, reason: ReportReason, description?: string) =>
  post(`/questions/${questionId}/report`, { reason, description });
