import { ReactNode } from 'react';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { useTheme } from '../../theme';
import { V } from '../primitives';
import { useGrow } from './grow';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);

export type Slice = { label: string; value: number; color: string };

function Arc({ size, stroke, length, start, color, grow }: { size: number; stroke: number; length: number; start: number; color: string; grow: SharedValue<number> }) {
  const r = (size - stroke) / 2;
  const around = 2 * Math.PI * r;
  const props = useAnimatedProps(() => ({ strokeDasharray: [length * grow.get(), around] }));
  return (
    <AnimatedCircle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDashoffset={-start} animatedProps={props} />
  );
}

/** Parts of a whole. The slices need a text legend nearby: the colours alone don't say which is which. */
export function Donut({ slices, size = 112, stroke = 14, label, children }: { slices: Slice[]; size?: number; stroke?: number; label: string; children?: ReactNode }) {
  const { colors: c } = useTheme();
  const total = slices.reduce((n, x) => n + x.value, 0);
  const grow = useGrow(total);
  const around = Math.PI * (size - stroke);
  const shown = slices.filter((x) => x.value > 0);
  const gap = shown.length > 1 ? 2 : 0;
  return (
    <V style={{ width: size, height: size }} accessible accessibilityRole="image" accessibilityLabel={label}>
      <Svg width={size} height={size}>
        <G rotation={-90} origin={`${size / 2}, ${size / 2}`}>
          <Circle cx={size / 2} cy={size / 2} r={(size - stroke) / 2} fill="none" stroke={c.sf2} strokeWidth={stroke} />
          {shown.map((x, i) => (
            <Arc
              key={x.label}
              size={size}
              stroke={stroke}
              color={x.color}
              grow={grow}
              start={(shown.slice(0, i).reduce((n, y) => n + y.value, 0) / total) * around}
              length={Math.max(0, (x.value / total) * around - gap)}
            />
          ))}
        </G>
      </Svg>
      <V style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>{children}</V>
    </V>
  );
}

/** A half circle filled to `value` out of 100. */
export function Gauge({ value, size = 220, stroke = 18, label, children }: { value: number | null; size?: number; stroke?: number; label: string; children?: ReactNode }) {
  const { colors: c } = useTheme();
  const filled = Math.min(100, Math.max(0, value ?? 0)) / 100;
  const grow = useGrow(filled);
  const r = (size - stroke) / 2;
  const half = Math.PI * r;
  const d = `M${stroke / 2} ${size / 2} A${r} ${r} 0 0 1 ${size - stroke / 2} ${size / 2}`;
  const props = useAnimatedProps(() => ({ strokeDasharray: [half * filled * grow.get(), half * 2] }));
  return (
    <V style={{ width: size, alignSelf: 'center' }} accessible accessibilityRole="image" accessibilityLabel={label}>
      <Svg width={size} height={size / 2 + stroke / 2}>
        <Path d={d} fill="none" stroke={c.sf2} strokeWidth={stroke} strokeLinecap="round" />
        {filled > 0 ? <AnimatedPath d={d} fill="none" stroke={c.pri} strokeWidth={stroke} strokeLinecap="round" animatedProps={props} /> : null}
      </Svg>
      <V style={{ position: 'absolute', left: 0, right: 0, bottom: 0, alignItems: 'center' }}>{children}</V>
    </V>
  );
}
