import { router } from 'expo-router';
import { useEffect } from 'react';

/** Google sends the browser back to this link. The sign-in itself finishes on the screen that started it. */
export default function SsoCallback() {
  useEffect(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }, []);
  return null;
}
