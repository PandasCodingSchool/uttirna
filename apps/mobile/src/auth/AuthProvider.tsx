import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as authApi from '../api/auth';
import { clearSession, hasStoredSession, refreshSession, setSessionLostHandler, User } from '../api/client';

type Status = 'loading' | 'signedOut' | 'signedIn';

type AuthValue = {
  status: Status;
  user: User | null;
  signIn: (email: string, password: string) => Promise<User | null>;
  signUp: (name: string, email: string, password: string) => Promise<User | null>;
  signInWithClerk: (clerkToken: string) => Promise<User | null>;
  signOut: () => Promise<void>;
  /** Re-reads the profile after it has been edited. */
  refreshUser: () => Promise<void>;
  completeOnboarding: (p: authApi.OnboardingPayload) => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading');
  const [user, setUser] = useState<User | null>(null);

  const adopt = useCallback((u: User | null | undefined) => {
    setUser(u ?? null);
    setStatus(u ? 'signedIn' : 'signedOut');
    return u ?? null;
  }, []);

  // Restore the session from the stored refresh token on launch.
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        if ((await hasStoredSession()) && (await refreshSession())) {
          const me = await authApi.fetchMe();
          if (live) adopt(me);
          return;
        }
      } catch {
        /* fall through to signed out */
      }
      if (live) adopt(null);
    })();
    return () => {
      live = false;
    };
  }, [adopt]);

  useEffect(() => {
    setSessionLostHandler(() => adopt(null));
    return () => setSessionLostHandler(null);
  }, [adopt]);

  const value = useMemo<AuthValue>(
    () => ({
      status,
      user,
      // Staff never onboard; for students only the profile says whether they have.
      signIn: async (email, password) => {
        await authApi.login(email, password);
        return adopt(await authApi.fetchMe());
      },
      // The register response reports onboarding as done, so read the real profile.
      signUp: async (name, email, password) => {
        await authApi.register(name, email, password);
        return adopt(await authApi.fetchMe());
      },
      // Like sign-up, the exchange response doesn't say whether onboarding is done.
      signInWithClerk: async (clerkToken) => {
        await authApi.googleExchange(clerkToken);
        return adopt(await authApi.fetchMe());
      },
      signOut: async () => {
        await authApi.logout();
        await clearSession();
        adopt(null);
      },
      refreshUser: async () => {
        adopt(await authApi.fetchMe());
      },
      completeOnboarding: async (p) => {
        adopt(await authApi.submitOnboarding(p));
      },
    }),
    [status, user, adopt],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const v = useContext(AuthContext);
  if (!v) throw new Error('useAuth must be used inside AuthProvider');
  return v;
}

/** Where a signed-in user belongs. */
export const homeFor = (u: User | null) => (u && !u.onboarding_completed ? '/onb-exam' : '/home');
