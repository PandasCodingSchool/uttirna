import { useState } from 'react';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { makeStyles } from '../../theme';
import { Press, T, V } from '../primitives';
import { useGrow } from './grow';

export type Point = { label: string; value: number | null; text?: string };

function Column({ height, grow, on }: { height: number; grow: SharedValue<number>; on: boolean }) {
  const s = useStyles();
  const style = useAnimatedStyle(() => ({ height: Math.max(3, height * grow.get()) }));
  return <Animated.View style={[s.bar, on && s.barOn, style]} />;
}

/** A small column chart, oldest on the left. Tapping a column highlights it; the latest is highlighted to begin with. */
export function Columns({ points }: { points: Point[] }) {
  const s = useStyles();
  const [picked, setPicked] = useState<number | null>(null);
  const grow = useGrow(points.length);
  const top = Math.max(...points.map((p) => p.value ?? 0), 0);
  const chosen = picked ?? points.length - 1;
  return (
    <V style={s.chart}>
      {points.map((p, i) => {
        const text = p.value === null ? '–' : String(p.text ?? p.value);
        return (
          <Press key={i} style={s.column} onPress={() => setPicked(i)} accessibilityLabel={`${p.label}: ${text}`} accessibilityState={{ selected: i === chosen }}>
            <T style={i === chosen ? s.valueOn : s.label}>{text}</T>
            <Column height={top && p.value ? (p.value * 76) / top : 0} grow={grow} on={i === chosen} />
            <T style={s.label} numberOfLines={1}>{p.label}</T>
          </Press>
        );
      })}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, borderBottomColor: c.ln },
  column: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 4 },
  bar: { width: '70%', maxWidth: 28, borderTopLeftRadius: 6, borderTopRightRadius: 6, borderBottomLeftRadius: 2, borderBottomRightRadius: 2, backgroundColor: c.stair },
  barOn: { backgroundColor: c.pri },
  label: { fontFamily: 'Manrope_400Regular', fontSize: 11, color: c.mut, textAlign: 'center' },
  valueOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.ink, textAlign: 'center' },
}));
