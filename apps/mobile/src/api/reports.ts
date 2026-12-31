import { api, ApiError, post } from './client';

export type AttemptRow = {
  attempt_id: string;
  exam_name: string;
  status: string;
  total_score: number | null;
  max_possible_score: number;
  total_questions: number;
  submitted_at: string | null;
};

export type ActionTask = {
  task_id?: string;
  title: string;
  subject?: string;
  topic?: string;
  subtopic?: string | null;
  priority?: string;
  reasoning?: string;
  due_in_days?: number;
  activity_type?: string;
  action_checklist?: string[];
  allocated_time_minutes?: number;
  linked_question_numbers?: number[];
  is_added_to_plan?: boolean;
};

export type AreaRow = {
  taxonomy_name: string;
  subject?: string;
  correct: number;
  total_questions: number;
  avg_time_per_question?: number;
};

export type ExamReport = {
  matrices_summary: {
    pacing?: { total_time_spent_sec: number; total_allocated_sec: number; avg_time_per_question_sec: number; ideal_time_per_q_sec: number };
    llm_insight?: { strengths?: string[]; weaknesses?: string[]; recommendations?: string[] };
    switch_regret?: { total_switches: number; positive_switches: number; negative_regret_switches: number };
    answer_rounds?: { tracked_count: number; round_1: Round; round_2: Round };
    cognitive_stamina?: { quartile_fatigue_curve?: { quartile: string; accuracy_pct: number; avg_time_sec: number; attempted_count: number }[] };
    unattempted_summary?: { total_unattempted: number; missed_easy_questions_count: number; potential_marks_left_on_table: number };
    difficulty_breakdown?: { difficulty: string; total: number; correct: number }[];
    actionable_tasks?: ActionTask[];
  };
  taxonomy_breakdown: { by_subject?: AreaRow[]; by_topic?: AreaRow[]; by_subtopic?: AreaRow[] };
};

type Round = { answered: number; correct: number; wrong: number; net_marks: number };

export type Trends = {
  tests: { attempt_id: number; date: string; seconds_per_question: number | null; negative_marks: number; accuracy: number | null }[];
  summary: { tests: number; average_seconds_per_question: number; average_negative_marks: number } | null;
};

export type SubjectAccuracy = { subject: string; accuracy: number; total_attempted: number; total_correct: number };

export type Monthly = {
  period: string;
  readiness_index: number | null;
  readiness_status: string;
  overall_accuracy: number | null;
  attempts_analyzed: number;
  monthly_growth_curve: { month: string; readiness_index: number | null; tests: number }[];
  subject_benchmark: { subject: string; user_accuracy: number; national_avg_accuracy: number | null; total_attempted: number }[];
};

export const finishedTests = async () => {
  const { items } = await api<{ items: AttemptRow[] }>('/attempts?limit=50');
  return items.filter((a) => a.submitted_at && a.status !== 'IN_PROGRESS');
};
export const examReport = (id: string) => api<ExamReport>(`/analytics/reports/attempts/${id}/exam`);
export const trends = () => api<Trends>('/analytics/trends/speed-negative?limit=8');
export const subjectAccuracy = () => api<SubjectAccuracy[]>('/analytics/subject-performance');
export const monthly = () => api<Monthly>('/analytics/monthly-benchmark');
export type QuestionResult = { question_number: number; is_correct: boolean; final_score: number; time_taken_seconds: number; confidence_level?: 'SURE' | 'FIFTY_FIFTY' | 'GUESS' | null };
export const questionReport = (id: string) => api<{ questions: QuestionResult[] }>(`/analytics/reports/attempts/${id}/questions`);
export const addReportTasks = (attemptId: string, tasks: ActionTask[]) =>
  post('/study-plan/tasks/bulk-from-report', { attempt_id: attemptId, tasks });

/** The server refuses analysis on the free plan. */
export const isLocked = (e: unknown) => e instanceof ApiError && e.status === 403;
export const shortDate = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
export const minutesText = (seconds: number) =>
  seconds < 60 ? `${Math.round(seconds)} s` : `${Math.floor(seconds / 60)} min ${Math.round(seconds % 60)} s`;
