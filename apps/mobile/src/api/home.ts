import { attemptState } from './attempts';
import { api, User } from './client';
import { examStatuses } from './practice';

export type Task = { id: number; title: string; minutes?: number | null; done: boolean };

export type HomeData = {
  user: User;
  stats: { totalQuestionsAttempted: number; overallAccuracy: number; totalExams: number };
  /** The extras below are null when their request fails: Home still shows without them. */
  usage: { limited: boolean; limit?: number; remaining?: number } | null;
  tasks: Task[] | null;
  revisionDue: number;
  unread: number;
  rank: number | null;
  resume: Resume | null;
  /** Whole weeks to the exam date of the study plan; null when the plan has none. */
  weeksToGo: number | null;
};

/** A test left part way. `exam` is what starting it again takes. */
export type Resume = { exam: string; name: string; question: number; total: number; minutes: number };

async function unfinished(): Promise<Resume | null> {
  const found = Object.entries(await examStatuses()).find(([, s]) => s.in_progress_attempt_id);
  if (!found) return null;
  const [exam, status] = found;
  const state = await attemptState(String(status.in_progress_attempt_id));
  if (state.status !== 'IN_PROGRESS' || state.remaining_seconds <= 0) return null;
  return {
    exam,
    name: state.exam_name,
    question: state.current_question_index + 1,
    total: state.palette.length,
    minutes: Math.ceil(state.remaining_seconds / 60),
  };
}

/** The phone's own date, so "today" matches what the student sees. */
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export async function fetchHome(): Promise<HomeData> {
  const optional = <T>(path: string) => api<T>(path).catch(() => null);
  const day = today();
  const [user, stats, usage, tasks, revision, notes, board, resume, plan] = await Promise.all([
    api<User>('/auth/me'),
    api<HomeData['stats']>('/attempts/student-dashboard-stats'),
    optional<NonNullable<HomeData['usage']>>('/users/me/daily-usage'),
    optional<Task[]>(`/planner/tasks?start=${day}&end=${day}`),
    optional<{ due_today: number }>('/users/me/revision?limit=1'),
    optional<{ unread_count: number }>('/notifications?limit=1'),
    optional<{ me: { rank?: number } | null }>('/leaderboard?limit=1'),
    unfinished().catch(() => null),
    optional<{ plan: { options: { exam_date?: string | null } } | null }>('/planner/overview'),
  ]);
  const examDate = plan?.plan?.options.exam_date;
  const left = examDate ? Math.ceil((Date.parse(examDate) - Date.parse(day)) / (7 * 864e5)) : 0;
  return {
    weeksToGo: left > 0 ? left : null,
    user,
    stats,
    usage,
    tasks,
    revisionDue: revision?.due_today ?? 0,
    unread: notes?.unread_count ?? 0,
    rank: board?.me?.rank ?? null,
    resume,
  };
}
