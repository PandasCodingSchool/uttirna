import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { homeFor, useAuth } from '../auth/AuthProvider';
import EntrySplash from './(entry)/entry-splash';

export default function Index() {
  const { status, user } = useAuth();
  const [minShown, setMinShown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinShown(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Hold the splash until the stored session has been checked, so nobody sees the sign-in screen flash.
  useEffect(() => {
    if (!minShown || status === 'loading') return;
    router.replace(status === 'signedIn' ? homeFor(user) : '/entry-welcome');
  }, [minShown, status, user]);

  return <EntrySplash />;
}
