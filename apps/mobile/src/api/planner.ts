import { api, post } from './client';

export const PRO_PLANNER_CODE = 'PRO_STUDY_PLANNER';

export type Syllabus = { id: number; name: string; label: string };
export type PlannerExams = { exam_types: { id: number; name: string; syllabi: Syllabus[] }[]; default_syllabus_id: number | null };

export type PlanRequest = {
  syllabus_id: number;
  days: number;
  exam_date: string | null;
  subjects: string[] | null;
  subject_days: Record<string, number>;
  hours: number;
  /** 0 = Sunday … 6 = Saturday. */
  mock: number | null;
  rest: number | null;
  /** Further weekdays without study. */
  off_days?: number[];
  tail: boolean;
  mix: number;
  ca: boolean;
  pyq: boolean;
  custom_title: string;
  weak_first: boolean;
  auto_catch: boolean;
};

export type PlannerSettings = {
  daily_goal: number;
  weekly_target: number;
  prefs: Partial<PlanRequest>;
  pro: boolean;
  free_max_days: number;
};

export type PlannerTask = {
  id: number;
  date: string;
  title: string;
  subject: string | null;
  topic: string | null;
  minutes: number;
  done: boolean;
  block: string | null;
  planned: boolean;
  /** Question-bank filters for this task; null = nothing to practise. */
  practice: { subject?: string; topic?: string } | null;
};

type CountRow = { name: string; total: number; done: number };
type DayRow = { date: string; total: number; done: number; subjects: string[] };

export type Overview = {
  plan: { exam_label: string | null; start_date: string; days: number; options: Partial<PlanRequest> } | null;
  topics: number;
  done: number;
  end_date: string | null;
  subjects: CountRow[];
  day_list: DayRow[];
  missed: number;
  auto_catchup: string | null;
};

export type Tracker = {
  percent: number;
  done: number;
  total: number;
  hours: number;
  streak: number;
  focus_minutes: number;
  daily_goal: number;
  today_done: number;
  calendar: { date: string; total: number; done: number }[];
  subjects: CountRow[];
  tips: string[];
};

export type SyllabusTree = {
  subjects: {
    id: number;
    name: string;
    total: number;
    done: number;
    topics: { id: number; name: string; subtopics: { id: number; name: string; covered: boolean }[] }[];
  }[];
  total: number;
  done: number;
  percent: number;
  week_done: number;
  weekly_target: number;
};

export type RevisionPlan = {
  sample: boolean;
  subjects: { name: string; accuracy: number; topic: string }[];
  mistakes: { question: string; subject: string; wrong: number; question_id: number }[];
  plan: { subject: string; title: string; minutes: number }[][];
};

const put = <T>(path: string, body: unknown) => api<T>(path, { method: 'PUT', body: JSON.stringify(body) });

export const plannerExams = () => api<PlannerExams>('/planner/exams');
export const plannerSettings = () => api<PlannerSettings>('/planner/settings');
export const saveGoals = (goals: { daily_goal?: number; weekly_target?: number }) => put('/planner/settings', goals);
export const syllabusTree = (id: number) => api<SyllabusTree>(`/planner/syllabus/${id}`);
export const setCovered = (subtopicId: number, covered: boolean) => put(`/planner/coverage/${subtopicId}`, { covered });
export const estimatePlan = (req: PlanRequest) => post<{ text: string; warning: string | null }>('/planner/estimate', req);
export const generatePlan = (req: PlanRequest) => post<{ message: string }>('/planner/generate', req);
export const clearPlan = () => api('/planner/plan', { method: 'DELETE' });
export const planOverview = () => api<Overview>('/planner/overview');
export const tasksBetween = (start: string, end: string) => api<PlannerTask[]>(`/planner/tasks?start=${start}&end=${end}`);
export const completeTask = (id: number) => post(`/study-plan/tasks/${id}/complete`, {});
export const reopenTask = (id: number) => post(`/planner/tasks/${id}/reopen`, {});
export const skipTask = (id: number) => post(`/planner/tasks/${id}/skip`, {});
export const catchUp = () => post<{ moved: number }>('/planner/catch-up', {});
export type Activity = 'NEW_TOPIC' | 'REVISION' | 'PYQ' | 'MOCK_TEST' | 'CURRENT_AFFAIRS' | 'ANSWER_WRITING';
export const logFocus = (minutes: number, taskId?: number, subject?: string, more?: { activity_type?: Activity; note?: string }) =>
  post('/planner/focus', { minutes, task_id: taskId, subject, ...more });
export const tracker = (range: 'week' | 'month') => api<Tracker>(`/planner/tracker?range=${range}`);
export const revisionPlan = () => api<RevisionPlan>('/planner/revision-plan');
export const addRevisionPlan = () => post<{ added: number }>('/planner/revision-plan/add', {});

// The planner works in India time, whatever the phone says.
export const todayKey = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
export const addDays = (day: string, n: number) => new Date(Date.parse(day) + n * 864e5).toISOString().slice(0, 10);
/** 0 = Monday. */
export const weekday = (day: string) => (new Date(day).getUTCDay() + 6) % 7;
export const dayLabel = (day: string) => {
  const d = new Date(day);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][weekday(day)]} ${d.getUTCDate()} ${months[d.getUTCMonth()]}`;
};

/** A week-long plan from the onboarding answers. `studyDays` count from 0 = Monday. */
export async function buildFirstWeek(weeklyHours: number, studyDays: number[]) {
  const { default_syllabus_id } = await plannerExams();
  if (!default_syllabus_id || !studyDays.length) return;
  // The server counts weekdays from Sunday
  const off = [0, 1, 2, 3, 4, 5, 6].filter((d) => !studyDays.includes(d)).map((d) => (d + 1) % 7);
  await generatePlan({
    syllabus_id: default_syllabus_id, days: 7, exam_date: null, subjects: null, subject_days: {},
    hours: Math.min(14, Math.max(1, Math.round((weeklyHours / studyDays.length) * 2) / 2)),
    mock: null, rest: off[0] ?? null, off_days: off, tail: false, mix: 2, ca: true, pyq: true,
    custom_title: '', weak_first: false, auto_catch: true,
  });
}
