import { useClerk, useSSO } from '@clerk/expo';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useRef, useState } from 'react';
import { ApiError } from '../api/client';
import { homeFor, useAuth } from './AuthProvider';

WebBrowser.maybeCompleteAuthSession();

/**
 * "Continue with Google": Google through Clerk in the system browser, then our own session.
 * The Clerk session is only needed for that exchange, so it is closed straight after.
 */
export function useGoogleSignIn(onError: (message: string) => void) {
  const { startSSOFlow } = useSSO();
  const clerk = useClerk();
  const { signInWithClerk } = useAuth();
  const running = useRef(false);
  const [busy, setBusy] = useState(false);

  const signInWithGoogle = async () => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    try {
      // A session left over from an interrupted attempt would block a new one.
      if (clerk.session) await clerk.signOut();
      const { createdSessionId, setActive, authSessionResult } = await startSSOFlow({ strategy: 'oauth_google' });
      if (!createdSessionId || !setActive) {
        // Closing the browser is not an error.
        if (authSessionResult?.type === 'success') onError('Google sign-in didn’t finish. Try again.');
        return;
      }
      await setActive({ session: createdSessionId });
      const token = await clerk.session?.getToken();
      if (!token) return onError('Google sign-in didn’t finish. Try again.');
      const user = await signInWithClerk(token);
      router.replace(homeFor(user));
    } catch (e) {
      onError(e instanceof ApiError ? e.message : 'Google sign-in failed. Try again.');
    } finally {
      if (clerk.session) await clerk.signOut().catch(() => undefined);
      running.current = false;
      setBusy(false);
    }
  };

  return { signInWithGoogle, busy };
}
