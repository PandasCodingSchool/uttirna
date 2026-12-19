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

export type Response = { question_id: string; selected_option_id: string | null; is_marked_for_review: boolean; time_spent_seconds: number };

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
export const inProgress = (examId: string) => api<{ attempt_id: string | null; language?: Language }>(`/attempts/in-progress?exam_id=${examId}`);
export const attemptState = (id: string) => api<AttemptState>(`/attempts/${id}/status`);
export const attemptQuestions = (id: string) => api<{ questions: TestQuestion[] }>(`/attempts/${id}/questions/bulk`);
export const savedResponse = (id: string, number: number) =>
  api<{ response_state: { selected_option_id: string | null; is_marked_for_review: boolean; time_spent_seconds: number } }>(
    `/attempts/${id}/questions/${number}`,
  );
export const saveResponses = (id: string, responses: Response[]) =>
  post<{ daily_limit_skipped?: number }>(`/attempts/${id}/responses/batch`, { responses });
export const heartbeat = (id: string, remaining: number) =>
  post<{ remaining_time_seconds: number; status: string }>(`/attempts/${id}/heartbeat`, { remaining_time_seconds: remaining });
export const submitAttempt = (id: string, responses: Response[], reason: string) =>
  post<Result>(`/attempts/${id}/submit`, { responses, submission_reason: reason });
type Report = Result & { scoring?: Omit<Result, 'raw_score'> & { net_score: number } };

/** A just-submitted test returns the numbers directly; once evaluated they move under `scoring`. */
export async function attemptResult(id: string): Promise<Result> {
  const report = await api<Report>(`/attempts/${id}/result`);
  return report.scoring ? { ...report.scoring, raw_score: report.scoring.net_score } : report;
}
