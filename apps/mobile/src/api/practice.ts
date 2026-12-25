import { api, post } from './client';
import type { Question, Solution, Language } from './questions';

export type Exam = {
  id: number;
  name: string;
  total_questions: number;
  total_duration_minutes: number;
  total_marks: number;
  marks_per_question?: number | null;
  negative_marks_per_question?: number | null;
};

/** Per exam id: the score of a finished attempt, when there is one. */
export type ExamStatuses = Record<string, { completed_attempt_id?: number | null; total_score?: number | null }>;

export const listExams = () => api<Exam[]>('/exams?is_active=true');
export const examStatuses = () => api<ExamStatuses>('/attempts/status-by-exam');

export async function listSubjects(): Promise<{ name: string; count: number }[]> {
  const { subjects } = await api<{ subjects: { name: string }[] }>('/syllabus');
  const counted = await Promise.all(
    subjects.map(async ({ name }) => ({
      name,
      count: (await api<{ total: number }>(`/questions?limit=1&subject_name=${encodeURIComponent(name)}`)).total,
    })),
  );
  return counted.filter((s) => s.count > 0);
}

export const subjectQuestions = (subject: string, page: number, topic?: string) =>
  api<{ items: Question[]; pages: number; total: number }>(
    `/questions?page=${page}&limit=20${subject ? `&subject_name=${encodeURIComponent(subject)}` : ''}${topic ? `&topic_name=${encodeURIComponent(topic)}` : ''}`,
  );

/** Counts toward the free plan's daily limit; fails with code DAILY_QUESTION_LIMIT-style errors once it is used up. */
export const recordAnswer = (questionId: string, optionId: string) =>
  post('/practice/answers', { question_id: Number(questionId), selected_option_id: Number(optionId) });

export type PracticeHistory = { answered: number; correct: number; days: { date: string; answered: number; correct: number }[] };

/** Totals for all practice so far, and one row per day practised in the last `days` days, newest first. */
export const practiceHistory = (days: number) => api<PracticeHistory>(`/practice/history?days=${days}`);

export const solutionFor = (questionId: string, lang: Language) => api<Solution>(`/questions/${questionId}/solution?language=${lang}`);

export type Mistake = {
  question_id: string;
  question_text: string;
  subject?: string | null;
  exam_name?: string | null;
  source_year?: number | null;
  wrong_count: number;
};

/** Free accounts get a 403 while the free plan's limits are on. */
export const listMistakes = (view: 'all' | 'frequent') =>
  api<{ items: Mistake[]; total: number; counts: { open: number; frequent: number } }>(`/users/me/mistakes?limit=100&view=${view}`);

/** Questions to work through again: open mistakes (Pro), what is due for revision today, bookmarks, or search matches. */
const REVIEW = { mistakes: '/users/me/mistakes/practice', revision: '/users/me/revision/practice', bookmarks: '/users/me/bookmarks/practice', search: '/search/questions/practice' };
export type ReviewSource = keyof typeof REVIEW;

export const reviewQuestions = (source: ReviewSource, query = '') =>
  api<{ items: Question[] }>(REVIEW[source] + query).then((r) => ({
    items: r.items,
    pages: 1,
    total: r.items.length,
  }));
