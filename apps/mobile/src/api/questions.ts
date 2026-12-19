import { api } from './client';
import { API_URL } from './config';

export type Language = 'en' | 'hi' | 'mr';

export type Option = { option_id: string; option_label: string; option_text: string; is_correct: boolean; translations?: Record<string, string> };

export type Question = {
  question_id: string;
  question_text: string;
  translations?: Record<string, string>;
  passage_text?: string | null;
  passage_translations?: Record<string, string>;
  options: Option[];
  assets?: { asset_id: string; url?: string | null; caption?: string | null; table_markdown?: string | null }[];
  hierarchy?: { subject_name?: string | null; is_primary?: boolean }[];
  exam_type?: string | null;
  source_year?: number | null;
};

export type Solution = { explanation?: { detailed_solution?: string | null; common_mistake?: string | null } | null };

/** The key the backend stores each translation under. */
const STORED: Record<Language, string> = { en: 'ENGLISH', hi: 'HINDI', mr: 'MARATHI' };

/** The text in the wanted language, falling back to the original. */
export const inLanguage = (lang: Language, translations: Record<string, string> | undefined, original: string) =>
  translations?.[STORED[lang]] || translations?.[lang] || original;

export const assetUrl = (path: string) => (path.startsWith('http') ? path : `${API_URL}${path}`);

export const listQuestions = (page: number, limit: number) =>
  api<{ items: Question[]; pages: number }>(`/questions?page=${page}&limit=${limit}`, { auth: false });

export const getSolution = (questionId: string, lang: Language) =>
  api<Solution>(`/questions/${questionId}/solution?language=${lang}`, { auth: false });
