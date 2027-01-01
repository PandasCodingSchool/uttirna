import { api, post } from './client';
import type { Language, Question } from './questions';

export type TestQuestion = Omit<Question, 'question_text' | 'options'> & {
  question_number: number;
  text: string;
  subject?: string;
  options: { option_id: string; option_label: string; text: string; translations?: Record<string, string> }[];
};

export type PaletteStatus = 'UNVISITED' | 'VISITED' | 'ANSWERED' | 'MARKED' | 'ANSWERED_AND_MARKED' | string;

export type AttemptState = {
  status: string;
  exam_name: string;
  remaining_seconds: number;
  current_question_index: number;
  language?: Language;
  palette: { question_number: number; question_id: string; question_status: PaletteStatus }[];
};

export type Confidence = 'SURE' | 'FIFTY_FIFTY' | 'GUESS';

export type Response = { question_id: string; selected_option_id: string | null; is_marked_for_review: boolean; time_spent_seconds: number; confidence_level?: Confidence | null };

export type Result = {
  raw_score: number;
  max_score: number;
  accuracy_percentage: number;
  correct_count: number;
  incorrect_count: number;
  unattempted_count: number;
};

/** Starts a test, or resumes the one already running for this exam. */
export const startAttempt = (examId: string, language?: Language) =>
  post<{ attempt_id: string }>('/attempts/start', { exam_id: examId, language });
/** Draws a new test from the question bank. The returned exam_id resumes it through startAttempt. */
export const startCustomAttempt = (
  filters: { subject?: string; subjects?: string[]; years?: string; difficulty?: string },
  count: number,
  language?: Language,
  weakFirst?: boolean,
) =>
  post<{ attempt_id: string; exam_id: string }>('/attempts/start', {
    exam_id: 'dynamic',
    language,
    dynamic_subject: filters.subject,
    dynamic_subjects: filters.subjects,
    dynamic_weak_first: weakFirst,
    dynamic_years: filters.years,
    dynamic_difficulty: filters.difficulty,
    dynamic_limit: count,
  });
export const inProgress = (examId: string) => api<{ attempt_id: string | null; language?: Language }>(`/attempts/in-progress?exam_id=${examId}`);
export const attemptState = (id: string) => api<AttemptState>(`/attempts/${id}/status`);
export const attemptQuestions = (id: string) => api<{ questions: TestQuestion[] }>(`/attempts/${id}/questions/bulk`);
export const savedResponse = (id: string, number: number) =>
  api<{ response_state: { selected_option_id: string | null; is_marked_for_review: boolean; time_spent_seconds: number; confidence_level?: Confidence | null } }>(
    `/attempts/${id}/questions/${number}`,
  );
export const saveResponses = (id: string, responses: Response[]) =>
  post<{ daily_limit_skipped?: number }>(`/attempts/${id}/responses/batch`, { responses });
export const heartbeat = (id: string, remaining: number) =>
  post<{ remaining_time_seconds: number; status: string }>(`/attempts/${id}/heartbeat`, { remaining_time_seconds: remaining });
export const submitAttempt = (id: string, responses: Response[], reason: string) =>
  post<Result>(`/attempts/${id}/submit`, { responses, submission_reason: reason });
type Report = Partial<Result> & { scoring?: Omit<Result, 'raw_score'> & { net_score: number } };

/**
 * A just-submitted test returns the numbers directly; once evaluated they move under `scoring`.
 * In between, a custom test answers with its stored filters and no numbers at all, so ask again until they arrive.
 */
export async function attemptResult(id: string): Promise<Result> {
  for (let tries = 0; tries < 15; tries += 1) {
    const report = await api<Report>(`/attempts/${id}/result`);
    if (report.scoring) return { ...report.scoring, raw_score: report.scoring.net_score };
    if (report.max_score !== undefined) return report as Result;
    await new Promise((done) => setTimeout(done, 2000));
  }
  throw new Error('Your test is still being marked. Try again in a minute.');
}
