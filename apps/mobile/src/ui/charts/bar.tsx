import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { makeStyles } from '../../theme';
import { T, V } from '../primitives';
import { useGrow } from './grow';

/** A labelled progress bar. `marker` is a percentage to compare against, such as the average of all students. */
export function Bar({ label, done, total, value, marker }: { label: string; done: number; total: number; value?: string; marker?: number | null }) {
  const s = useStyles();
  const percent = total ? Math.min(100, (done * 100) / total) : 0;
  const grow = useGrow(percent);
  const fill = useAnimatedStyle(() => ({ width: `${percent * grow.get()}%` }));
  return (
    <V style={s.row}>
      <V style={s.head}>
        <T style={s.label}>{label}</T>
        <T style={s.value}>{value ?? `${done}/${total}`}</T>
      </V>
      <V>
        <V style={s.track}>
          <Animated.View style={[s.fill, fill]} />
        </V>
        {marker === undefined || marker === null ? null : <V style={[s.marker, { left: `${Math.min(99, Math.max(0, marker))}%` }]} />}
      </V>
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  row: { gap: 5, paddingVertical: 4 },
  head: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  label: { flex: 1, fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  value: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  track: { height: 8, borderRadius: 4, backgroundColor: c.sf2, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4, backgroundColor: c.pri },
  marker: { position: 'absolute', top: -3, width: 2, height: 14, borderRadius: 1, backgroundColor: c.ink },
}));
