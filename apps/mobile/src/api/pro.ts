import { api } from './client';

export type Badge = {
  id: string;
  name: string;
  description: string | null;
  required_xp: number | null;
  unlocked_at?: string;
  milestone?: { criteria_label: string; threshold: number | null; progress: number; xp_reward: number | null };
};

export const listBadges = () => api<{ unlocked: Badge[]; locked: Badge[] }>('/study-plan/badges');

export type Plan = { id: number; name: string; description: string | null; price_cents: number; currency: string; billing_interval: string };

export const listPlans = () => api<{ plans: Plan[] }>('/plans', { auth: false }).then((r) => r.plans);

export const SUPPORT_EMAIL = 'support@uttirna.app';
