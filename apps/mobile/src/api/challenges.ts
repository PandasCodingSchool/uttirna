import { api, post } from './client';

export const CHALLENGE_LIMIT_CODE = 'CHALLENGE_LIMIT_REACHED';

export type Challenge = {
  id: number;
  title: string;
  question_count: number;
  time_limit_minutes: number;
  visibility: 'INVITE_ONLY' | 'PUBLIC';
  share_token: string;
  creator_name: string | null;
  expires_at: string | null;
  attempt_count: number;
  my_best_score: number | null;
  subject_names: string[];
  exam_name: string | null;
  difficulty: string | null;
  has_attempted: boolean;
  has_in_progress: boolean;
  relation: 'CREATED' | 'INVITED' | 'JOINED' | 'VIEWING';
};

export type Options = {
  exams: { id: number; name: string; years: number[]; subject_years: Record<string, number[]> }[];
  years: number[];
  subject_years: Record<string, number[]>;
};

export type NewChallenge = {
  title: string;
  question_count: number;
  time_limit_minutes: number;
  difficulty: string | null;
  exam_type_ids: number[];
  years: number[];
  subject_names: string[];
  visibility: Challenge['visibility'];
  duration: string;
};

export type Invitee = { user_id: number; name: string; email: string; has_attempted: boolean; score: number | null };
export type Standing = { user_id: number; user_name: string; total_correct: number; time_spent_seconds: number; is_current_user: boolean };
export type Attempt = {
  attempt_id: number;
  challenge_id: number;
  time_limit_minutes: number;
  questions: { question_id: number; text: string; options: { option_id: number; option_label: string; text: string }[] }[];
};

export const listChallenges = () => api<Challenge[]>('/challenges');
export const getChallenge = (id: string) => api<Challenge>(`/challenges/${id}`);
export const challengePreview = (token: string) => api<{ id: number; title: string; visibility: Challenge['visibility'] }>(`/challenges/public/${token}`);
export const challengeOptions = () => api<Options>('/challenges/options');
export const createChallenge = (body: NewChallenge) => post<Challenge>('/challenges', body);
export const listInvitees = (id: string) => api<Invitee[]>(`/challenges/${id}/invites`);
export const invite = (id: string, email: string) => post<Invitee>(`/challenges/${id}/invite`, { email });
export const standings = (id: string) => api<Standing[]>(`/challenges/${id}/leaderboard`);
export const startChallenge = (idOrToken: string) => post<Attempt>(`/challenges/${idOrToken}/attempts/start`, {});
export const saveChallengeAnswer = (attempt: number, question_id: number, selected_option_id: number, time_spent_seconds: number) =>
  post(`/challenges/attempts/${attempt}/responses`, { question_id, selected_option_id, time_spent_seconds });
export const submitChallenge = (attempt: number) => post(`/challenges/attempts/${attempt}/submit`, {});

export const isClosed = (c: Challenge) => !!c.expires_at && Date.parse(/[zZ]|\+\d\d:?\d\d$/.test(c.expires_at) ? c.expires_at : `${c.expires_at}Z`) < Date.now();
export const about = (c: Challenge) =>
  [`${c.question_count} questions`, `${c.time_limit_minutes} min`, c.exam_name, c.subject_names.join(', ') || null, c.difficulty?.toLowerCase()].filter(Boolean).join(' · ');
