import { adoptSession, api, post, TokenResponse, User } from './client';

export type ExamType = { id: number; name: string; slug?: string; description?: string | null };

export type OnboardingPayload = {
  target_exam: string;
  target_year: string;
  weekly_hours: string;
  preferred_language: string;
  optional_subject?: string | null;
};

async function session(t: TokenResponse): Promise<TokenResponse> {
  await adoptSession(t);
  return t;
}

export const login = (email: string, password: string) =>
  post<TokenResponse>('/auth/login', { email, password }, false).then(session);

export const register = (full_name: string, email: string, password: string) =>
  post<TokenResponse>('/auth/register', { full_name, email, password, role: 'STUDENT' }, false).then(session);

/** Trades a Clerk session (Google sign-in) for our own tokens, exactly as the website does. */
export const googleExchange = (clerk_token: string) =>
  post<TokenResponse>('/auth/clerk-exchange', { clerk_token }, false).then(session);

export const logout = () => post('/auth/logout').catch(() => undefined);
export const forgotPassword = (email: string) => post('/auth/forgot-password', { email }, false);
export const resetPassword = (token: string, new_password: string) =>
  post('/auth/reset-password', { token, new_password }, false);

export const fetchMe = () => api<User>('/auth/me');
export const submitOnboarding = (p: OnboardingPayload) => post<User>('/auth/me/onboarding', p);
export const fetchExamTypes = () => api<ExamType[]>('/exam-types', { auth: false });
