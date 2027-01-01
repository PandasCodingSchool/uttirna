import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { makeStyles } from '../theme';
import { Press, T, V } from './primitives';
import { Sheet } from './sheet';

/** How question text is shown. Kept on this phone. */
export type Reading = { scale: number; spacing: 'compact' | 'comfortable' | 'airy'; both: boolean };

export const SPACING = { compact: 1.4, comfortable: 1.6, airy: 1.85 };
const SCALES = [0.85, 1, 1.15, 1.3, 1.5];
const KEY = 'uttirna.reading';

let current: Reading = { scale: 1, spacing: 'comfortable', both: false };
const listeners = new Set<() => void>();

const publish = (next: Reading) => {
  current = next;
  listeners.forEach((l) => l());
};

AsyncStorage.getItem(KEY)
  .then((v) => v && publish({ ...current, ...(JSON.parse(v) as Partial<Reading>) }))
  .catch(() => {});

const save = (patch: Partial<Reading>) => {
  publish({ ...current, ...patch });
  AsyncStorage.setItem(KEY, JSON.stringify(current)).catch(() => {});
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const useReading = () => useSyncExternalStore(subscribe, () => current);

export function ReadingSheet({ visible, onClose, secondName }: { visible: boolean; onClose: () => void; secondName: string | null }) {
  const s = useStyles();
  const r = useReading();
  return (
    <Sheet
      visible={visible}
      title="Reading"
      onClose={onClose}
      footer={
        <Press style={s.button} onPress={onClose}>
          <T style={s.buttonText}>Done</T>
        </Press>
      }
    >
      <T style={s.label}>Text size</T>
      <V style={s.segment}>
        {SCALES.map((v) => (
          <Press key={v} style={[s.part, r.scale === v && s.partOn]} onPress={() => save({ scale: v })} accessibilityState={{ selected: r.scale === v }}>
            <T style={r.scale === v ? s.partTextOn : s.partText}>{`${Math.round(v * 100)}%`}</T>
          </Press>
        ))}
      </V>
      <T style={s.label}>Line spacing</T>
      <V style={s.segment}>
        {(['compact', 'comfortable', 'airy'] as const).map((v) => (
          <Press key={v} style={[s.part, r.spacing === v && s.partOn]} onPress={() => save({ spacing: v })} accessibilityState={{ selected: r.spacing === v }}>
            <T style={r.spacing === v ? s.partTextOn : s.partText}>{v[0].toUpperCase() + v.slice(1)}</T>
          </Press>
        ))}
      </V>
      {secondName ? (
        <Press style={s.row} onPress={() => save({ both: !r.both })} accessibilityRole="switch" accessibilityState={{ checked: r.both }}>
          <V style={s.grow}>
            <T style={s.label}>Show both languages</T>
            <T style={s.sub}>{`English with ${secondName} below`}</T>
          </V>
          <V style={[s.track, r.both && s.trackOn]}>
            <V style={[s.knob, r.both && s.knobOn]} />
          </V>
        </Press>
      ) : null}
    </Sheet>
  );
}

const useStyles = makeStyles((c) => ({
  label: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  segment: { flexDirection: 'row', backgroundColor: c.sf2, borderRadius: 14, padding: 3 },
  part: { flex: 1, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  partOn: { backgroundColor: c.sf },
  partText: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2 },
  partTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
  grow: { flex: 1 },
  track: { width: 50, height: 30, borderRadius: 15, padding: 3, backgroundColor: c.ln2 },
  trackOn: { backgroundColor: c.pri },
  knob: { width: 24, height: 24, borderRadius: 12, backgroundColor: c.sf },
  knobOn: { alignSelf: 'flex-end' },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
}));
