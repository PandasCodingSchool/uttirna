import React from 'react';

export function ClerkProvider({ children }: { children: React.ReactNode; publishableKey?: string }) {
  return <>{children}</>;
}

export function AuthenticateWithRedirectCallback() {
  return null;
}

export function useAuth() {
  return {
    isLoaded: true,
    isSignedIn: false,
    userId: null as string | null,
    sessionId: null as string | null,
    getToken: async (_opts?: any) => null as string | null,
    signOut: async (_opts?: any) => {},
  };
}

export function useUser() {
  return {
    isLoaded: true,
    isSignedIn: false,
    user: null as any,
  };
}

export function useClerk() {
  return {
    loaded: true,
    isSignedIn: false,
    user: null as any,
    session: null as any,
    signOut: async (_opts?: any) => {},
    openSignIn: (_opts?: any) => {},
    openSignUp: (_opts?: any) => {},
  };
}

export function useSignIn() {
  return {
    signIn: {
      sso: async (_opts?: any): Promise<{ error: Error | null }> => ({
        error: new Error('Clerk is not configured'),
      }),
    },
  };
}
