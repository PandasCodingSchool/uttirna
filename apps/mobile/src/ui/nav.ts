import { Href, router } from 'expo-router';

const href = (screen: string) => `/${screen}` as Href;

export const go = (screen: string) => () => router.push(href(screen));

/** Back and close buttons: pop if we can, otherwise open the screen the design points to. */
export const back = (fallback: string) => () =>
  router.canGoBack() ? router.back() : router.replace(href(fallback));

/** Bottom tabs swap the screen instead of stacking it. */
export const switchTab = (screen: string) => () => router.replace(href(screen));
