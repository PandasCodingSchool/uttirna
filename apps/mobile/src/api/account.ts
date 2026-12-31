import { File } from 'expo-file-system';
import { login } from './auth';
import { adoptSession, api, post, TokenResponse, User } from './client';

export type ProfileChanges = Partial<
  Pick<User, 'full_name' | 'username' | 'state' | 'leaderboard_display' | 'subject_proficiency' | 'preferred_language'> & {
    profile_image: string;
    phone: string;
    bio: string;
    target_exam: string;
    target_year: string;
  }
>;

export const updateProfile = (changes: ProfileChanges) => api<User>('/auth/me', { method: 'PATCH', body: JSON.stringify(changes) });
export const usernameAvailable = (name: string) =>
  api<{ available: boolean; reason?: string | null }>(`/users/username-available?u=${encodeURIComponent(name)}`);

/** Changing the password ends every session, including this one, so sign straight back in. */
export async function changePassword(email: string, current: string, next: string) {
  await adoptSession(await post<TokenResponse>('/auth/change-password', { current_password: current, new_password: next }));
  await login(email, next);
}

export type Reminders = {
  notify_revision: boolean;
  notify_pending_tasks: boolean;
  notify_task_email: boolean;
  notify_weak_topic: boolean;
  notify_current_affairs: boolean;
  notify_full_paper: boolean;
  /** Monday is 0. */
  notify_full_paper_day: number;
  weekly_email_enabled: boolean;
  weekly_email_day: number;
};
export const getReminders = () => api<Reminders>('/notifications/settings');
export const saveReminders = (changes: Partial<Reminders>) =>
  api<Reminders>('/notifications/settings', { method: 'PUT', body: JSON.stringify(changes) });

export type FeedbackCategory = 'BUG' | 'CONTENT' | 'IDEA' | 'OTHER';
/** `uri` is the image's address on the phone. */
export type Screenshot = { uri: string; name: string };
export function sendFeedback(category: FeedbackCategory, message: string, screenshot?: Screenshot | null) {
  const form = new FormData();
  form.append('category', category);
  form.append('message', message);
  form.append('page_url', 'mobile app');
  // Expo's fetch reads the bytes from a File; it rejects React Native's { uri } form
  if (screenshot) form.append('screenshot', new File(screenshot.uri) as unknown as Blob, screenshot.name);
  return api('/feedback', { method: 'POST', body: form });
}

export const dailyUsage = () => api<{ limited: boolean; limit?: number; remaining?: number }>('/users/me/daily-usage');
export const subjectNames = () => api<{ subjects: { name: string }[] }>('/syllabus').then((r) => r.subjects.map((s) => s.name));

export const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];
