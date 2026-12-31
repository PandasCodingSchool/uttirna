import { useState } from 'react';
import { LayoutChangeEvent, Pressable } from 'react-native';
import Animated, { useAnimatedProps } from 'react-native-reanimated';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../../theme';
import type { Colors } from '../../theme/colors';
import { T, V } from '../primitives';
import type { Point } from './columns';
import { useGrow } from './grow';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const LEFT = 34;
const RIGHT = 10;
const TOP = 22;
const BOTTOM = 20;

/** A range around the values whose three gridlines are whole, round numbers. */
function scale(low: number, high: number): [number, number] {
  for (let power = 1; Number.isFinite(power); power *= 10) {
    for (const nice of [1, 2, 3, 4, 5, 6, 8]) {
      const step = nice * power;
      const min = Math.floor(low / step) * step;
      if (min + 2 * step >= high) return [min, min + 2 * step];
    }
  }
  return [low, high];
}

/**
 * A line over time with three gridlines. The latest value is labelled; touching the chart moves the label.
 * `text` on a point is how its value reads; points without a value are left out of the line.
 */
export function Trend({ points, tone = 'pri', unit = '', label, height = 130 }: {
  points: Point[];
  tone?: keyof Colors;
  unit?: string;
  /** Read out by a screen reader in place of the drawing. */
  label: string;
  height?: number;
}) {
  const { colors: c } = useTheme();
  const [width, setWidth] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const known = points.filter((p): p is Point & { value: number } => p.value !== null);
  const grow = useGrow(`${known.length}-${width}`);

  const values = known.map((p) => p.value);
  const low = values.length ? Math.min(...values) : 0;
  const high = values.length ? Math.max(...values) : 0;
  // Some air above and below, so a flat series sits in the middle and the line never touches the frame
  const pad = (high - low) * 0.15 || Math.max(1, high * 0.1);
  const [min, max] = scale(Math.max(0, low - pad), unit === '%' && high <= 100 ? Math.min(100, high + pad) : high + pad);
  const plot = Math.max(0, width - LEFT - RIGHT);
  const bottom = height - BOTTOM;
  const x = (i: number) => (known.length > 1 ? LEFT + (i * plot) / (known.length - 1) : LEFT + plot / 2);
  const y = (v: number) => bottom - ((v - min) / (max - min || 1)) * (bottom - TOP);
  const line = known.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ');
  let length = 0;
  for (let i = 1; i < known.length; i++) length += Math.hypot(x(i) - x(i - 1), y(known[i].value) - y(known[i - 1].value));
  const dash = useAnimatedProps(() => ({ strokeDashoffset: length * (1 - grow.get()) }));

  if (!known.length) {
    return <T style={{ fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut }}>Nothing to plot yet.</T>;
  }

  const chosen = Math.min(picked ?? known.length - 1, known.length - 1);
  const read = (p: Point & { value: number }) => `${p.text ?? p.value}${unit}`;
  const stroke = c[tone];
  // About four dates, always including the first and last
  const every = Math.max(1, Math.ceil((known.length - 1) / 3));
  const pick = (at: number) => setPicked(known.length > 1 ? Math.round(Math.min(1, Math.max(0, (at - LEFT) / (plot || 1))) * (known.length - 1)) : 0);

  return (
    <V onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}>
      {width ? (
        <Pressable
          onPress={(e) => pick(e.nativeEvent.locationX)}
          accessibilityRole="image"
          accessibilityLabel={`${label}. Latest ${read(known[known.length - 1])} on ${known[known.length - 1].label}.`}>
          <Svg width={width} height={height}>
            <Defs>
              <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={stroke} stopOpacity={0.18} />
                <Stop offset="1" stopColor={stroke} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            {[min, (min + max) / 2, max].map((v) => (
              <Line key={`g${v}`} x1={LEFT} x2={width - RIGHT} y1={y(v)} y2={y(v)} stroke={c.ln} strokeWidth={1} />
            ))}
            {[min, (min + max) / 2, max].map((v) => (
              <SvgText key={`t${v}`} x={LEFT - 6} y={y(v) + 3.5} textAnchor="end" fontSize={10} fill={c.mut} fontFamily="Manrope_400Regular">
                {`${Math.round(v)}${unit}`}
              </SvgText>
            ))}
            {known.length > 1 ? (
              <>
                <Path d={`${line} L${x(known.length - 1)} ${bottom} L${x(0)} ${bottom} Z`} fill="url(#fade)" />
                <AnimatedPath d={line} animatedProps={dash} strokeDasharray={[length, length]} fill="none" stroke={stroke} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
              </>
            ) : null}
            {known.map((p, i) => (
              <Circle key={i} cx={x(i)} cy={y(p.value)} r={i === chosen ? 5 : 3} fill={i === chosen ? stroke : c.sf} stroke={stroke} strokeWidth={2} />
            ))}
            <SvgText
              x={x(chosen)}
              y={Math.max(11, y(known[chosen].value) - 10)}
              textAnchor={chosen === known.length - 1 && chosen ? 'end' : chosen ? 'middle' : 'start'}
              fontSize={12}
              fill={c.ink}
              fontFamily="Manrope_800ExtraBold">
              {read(known[chosen])}
            </SvgText>
            {known.map((p, i) =>
              (i % every === 0 && known.length - 1 - i >= every / 2) || i === known.length - 1 ? (
                <SvgText
                  key={`d${i}`}
                  x={x(i)}
                  y={height - 5}
                  textAnchor={known.length === 1 ? 'middle' : i === 0 ? 'start' : i === known.length - 1 ? 'end' : 'middle'}
                  fontSize={10}
                  fill={c.mut}
                  fontFamily="Manrope_400Regular">
                  {p.label}
                </SvgText>
              ) : null,
            )}
          </Svg>
          {picked !== null ? <T style={{ fontFamily: 'Manrope_600SemiBold', fontSize: 12, color: c.ink2, textAlign: 'center' }}>{`${known[chosen].label} · ${read(known[chosen])}`}</T> : null}
        </Pressable>
      ) : (
        <V style={{ height }} />
      )}
    </V>
  );
}
