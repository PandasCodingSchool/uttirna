import { api, post } from './client';
import { listExams } from './practice';

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export type Bookmark = {
  question_id: string;
  question_text: string;
  difficulty: Difficulty;
  exam_name: string | null;
  source_year: number | null;
};

export const listBookmarks = (opts: { limit: number; q?: string; difficulty?: Difficulty | null; subject?: string }) =>
  api<{ items: Bookmark[]; total: number; subjects?: string[] }>(
    `/users/me/bookmarks?limit=${opts.limit}${opts.q ? `&q=${encodeURIComponent(opts.q)}` : ''}${opts.difficulty ? `&difficulty=${opts.difficulty}` : ''}${opts.subject ? `&subject=${encodeURIComponent(opts.subject)}` : ''}`,
  );
export const addBookmark = (questionId: string) => post(`/users/me/bookmarks/${questionId}`, {});
export const removeBookmark = (questionId: string) => api(`/users/me/bookmarks/${questionId}`, { method: 'DELETE' });

/** A published announcement from the admin team. */
export type Announcement = {
  id: number;
  title: string;
  description: string | null;
  link: string | null;
  publishedAt: string | null;
  contentType?: string;
};

export type Unread = {
  id: string;
  /** Set when this is an announcement. */
  broadcast_id?: number;
  title: string;
  message: string;
  action_url: string | null;
  created_at: string | null;
};

export const notificationFeed = () => api<{ items: Announcement[]; notifications: Unread[] }>('/notifications?limit=50');
export const markRead = (id: string) => post(`/notifications/${id}/read`, {});
export const markAllRead = () => post('/notifications/mark-all-read', {});

export type SearchHit = { id: string; title: string; type: string };
export type SearchResults = { questions: SearchHit[]; pyqs: SearchHit[]; mocks: SearchHit[]; topics: SearchHit[] };

/** The server also matches papers that are switched off, so those are dropped here. */
export async function search(q: string): Promise<SearchResults> {
  const [found, open] = await Promise.all([api<SearchResults>(`/search?q=${encodeURIComponent(q)}`), listExams()]);
  const ids = new Set(open.map((e) => String(e.id)));
  return { ...found, pyqs: found.pyqs.filter((p) => ids.has(p.id)), mocks: found.mocks.filter((m) => ids.has(m.id)) };
}

export type Rank = {
  rank: number;
  name: string;
  state: string | null;
  xp: number;
  correct_answers: number;
  /** Places gained since yesterday; null when there is no earlier standing. */
  rank_change: number | null;
  is_me: boolean;
};

export type Leaderboard = {
  snapshot_date: string | null;
  exam: string | null;
  state: string | null;
  exams: string[];
  total: number;
  rows: Rank[];
  me: Rank | null;
  profile_incomplete: { state: boolean; username: boolean };
};

export const leaderboard = (scope: 'national' | 'state', exam: string | null, size: number) =>
  api<Leaderboard>(`/leaderboard?scope=${scope}&page_size=${size}${exam ? `&exam=${encodeURIComponent(exam)}` : ''}`);
