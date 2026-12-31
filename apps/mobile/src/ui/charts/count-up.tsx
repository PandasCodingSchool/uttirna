import { useEffect, useState } from 'react';
import { StyleProp, TextStyle } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { T } from '../primitives';

/** A number that counts up to `value`, keeping as many decimals as `value` has. */
export function CountUp({ value, style }: { value: number; style?: StyleProp<TextStyle> }) {
  const still = useReducedMotion();
  const [part, setPart] = useState(0);
  useEffect(() => {
    if (still) return;
    let frame = 0;
    let from: number | null = null;
    const step = (now: number) => {
      from ??= now;
      const t = Math.min(1, (now - from) / 700);
      setPart(1 - (1 - t) ** 3);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, still]);
  const decimals = String(value).split('.')[1]?.length ?? 0;
  return (
    <T style={style} accessibilityLabel={String(value)}>
      {still || part === 1 ? value : (value * part).toFixed(decimals)}
    </T>
  );
}
