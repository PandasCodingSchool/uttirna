import { API_BASE } from './config';
import { secureDelete, secureGet, secureSet } from './storage';

const REFRESH_KEY = 'uttirna.refresh_token';
const TIMEOUT_MS = 30_000;
const UPLOAD_TIMEOUT_MS = 90_000;

export class ApiError extends Error {
  /** `code` names a known refusal, such as the free plan's daily limit. */
  constructor(public status: number, message: string, public code?: string) {
    super(message);
  }
}

export type User = {
  id: number;
  full_name: string;
  email: string;
  role: string;
  status: string;
  subscription_tier: string;
  subscription_ends_at?: string | null;
  subscription_days_remaining?: number | null;
  target_exam?: string | null;
  target_year?: string | null;
  weekly_hours?: string | null;
  preferred_language: string;
  username?: string | null;
  state?: string | null;
  leaderboard_display?: 'USERNAME' | 'NAME' | null;
  subject_proficiency?: Record<string, number> | null;
  onboarding_completed: boolean;
  profile_image?: string | null;
  phone?: string | null;
  bio?: string | null;
  must_change_password: boolean;
  mfa_setup_required: boolean;
  today_questions_attempted?: number | null;
  current_streak?: number | null;
  total_xp?: number | null;
  level?: number | null;
};

export type TokenResponse = {
  access_token?: string | null;
  refresh_token?: string | null;
  user?: User | null;
  is_pending_approval?: boolean;
  message?: string | null;
};

let accessToken: string | null = null;
let onSessionLost: (() => void) | null = null;
let refreshing: Promise<boolean> | null = null;

export const setSessionLostHandler = (fn: (() => void) | null) => {
  onSessionLost = fn;
};

/** Backend errors come as { detail: string } or { detail: [{ msg }] } (validation). */
function messageFrom(body: unknown, fallback: string): string {
  const detail = (body as { detail?: unknown } | null)?.detail;
  if (typeof detail === 'string') return detail;
  const message = (detail as { message?: unknown } | undefined)?.message;
  if (typeof message === 'string') return message;
  if (Array.isArray(detail) && detail.length) {
    const first = detail[0] as { msg?: string; loc?: unknown[] };
    const field = Array.isArray(first.loc) ? String(first.loc[first.loc.length - 1]) : '';
    return first.msg ? (field && field !== 'body' ? `${field}: ${first.msg}` : first.msg) : fallback;
  }
  return fallback;
}

async function send(path: string, init: RequestInit & { auth?: boolean } = {}): Promise<Response> {
  const { auth = true, headers, ...rest } = init;
  // fetch has no time limit of its own: a connection that never opens would leave a button spinning for good.
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), rest.body instanceof FormData ? UPLOAD_TIMEOUT_MS : TIMEOUT_MS);
  try {
    return await fetch(`${API_BASE}${path}`, {
      signal: stop.signal,
      ...rest,
      headers: {
        // A form upload sets its own content type, with the part boundary.
        ...(rest.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
        // Tells the server to return the refresh token in the body: the app has no cookie jar.
        'X-Client-Platform': 'mobile',
        ...(auth && accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...headers,
      },
    });
  } catch {
    throw new ApiError(0, 'Can’t reach the server. Check your connection and try again.');
  } finally {
    clearTimeout(timer);
  }
}

/** Stores the tokens from a login, register or refresh response. */
export async function adoptSession(t: TokenResponse): Promise<void> {
  if (t.access_token) accessToken = t.access_token;
  if (t.refresh_token) await secureSet(REFRESH_KEY, t.refresh_token);
}

export async function clearSession(): Promise<void> {
  accessToken = null;
  await secureDelete(REFRESH_KEY);
}

export const hasStoredSession = async () => !!(await secureGet(REFRESH_KEY));

/** Swaps the stored refresh token for a new pair. Calls made together share one request: the token rotates on use. */
export function refreshSession(): Promise<boolean> {
  refreshing ??= (async () => {
    const stored = await secureGet(REFRESH_KEY);
    if (!stored) return false;
    let res: Response;
    try {
      res = await send('/auth/refresh', { method: 'POST', auth: false, body: JSON.stringify({ refresh_token: stored }) });
    } catch {
      return false;
    }
    if (!res.ok) {
      // A rejected token is dead. A network failure above keeps it for the next launch.
      await clearSession();
      return false;
    }
    await adoptSession((await res.json()) as TokenResponse);
    return true;
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

export async function api<T>(path: string, init: RequestInit & { auth?: boolean } = {}): Promise<T> {
  let res = await send(path, init);
  if (res.status === 401 && init.auth !== false && (await refreshSession())) res = await send(path, init);
  if (res.status === 401 && init.auth !== false) onSessionLost?.();

  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    /* non-JSON error page */
  }
  if (!res.ok) {
    const code = (body as { detail?: { code?: string } } | null)?.detail?.code;
    throw new ApiError(res.status, messageFrom(body, `Something went wrong (${res.status}).`), code);
  }
  return body as T;
}

export const post = <T>(path: string, data?: unknown, auth = true) =>
  api<T>(path, { method: 'POST', auth, body: data === undefined ? undefined : JSON.stringify(data) });
