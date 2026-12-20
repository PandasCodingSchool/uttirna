import { api, post } from './client';

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export type Bookmark = {
  question_id: string;
  question_text: string;
  difficulty: Difficulty;
  exam_name: string | null;
  source_year: number | null;
};

export const listBookmarks = (opts: { limit: number; q?: string; difficulty?: Difficulty | null }) =>
  api<{ items: Bookmark[]; total: number }>(
    `/users/me/bookmarks?limit=${opts.limit}${opts.q ? `&q=${encodeURIComponent(opts.q)}` : ''}${opts.difficulty ? `&difficulty=${opts.difficulty}` : ''}`,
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
