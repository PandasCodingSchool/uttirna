import { router } from 'expo-router';
import { useEffect } from 'react';
import EntrySplash from './(entry)/entry-splash';

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => router.replace('/entry-welcome'), 1200);
    return () => clearTimeout(timer);
  }, []);
  return <EntrySplash />;
}
