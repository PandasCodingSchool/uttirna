import { useEffect } from 'react';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';

/** 0 → 1 when a chart first appears, and again when `key` changes. Reanimated skips it when the phone asks for reduced motion. */
export function useGrow(key: string | number = 0) {
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(0);
    progress.set(withTiming(1, { duration: 650, easing: Easing.out(Easing.cubic) }));
  }, [key, progress]);
  return progress;
}
