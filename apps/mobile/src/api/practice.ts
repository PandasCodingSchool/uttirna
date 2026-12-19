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

export const subjectQuestions = (subject: string, page: number) =>
  api<{ items: Question[]; pages: number; total: number }>(`/questions?page=${page}&limit=20&subject_name=${encodeURIComponent(subject)}`);

/** Counts toward the free plan's daily limit; fails with code DAILY_QUESTION_LIMIT-style errors once it is used up. */
export const recordAnswer = (questionId: string, optionId: string) =>
  post('/practice/answers', { question_id: Number(questionId), selected_option_id: Number(optionId) });

export const solutionFor = (questionId: string, lang: Language) => api<Solution>(`/questions/${questionId}/solution?language=${lang}`);
