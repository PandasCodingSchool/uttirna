import { makeStyles } from '../theme';
import { Press, T, V } from './primitives';

export type Choice<V> = { label: string; value: V };

/** A row of equal parts, one of them on. */
export function Segment<K extends string | number>({ items, value, onChange }: { items: Choice<K>[]; value: K; onChange: (v: K) => void }) {
  const s = useStyles();
  return (
    <V style={s.segment}>
      {items.map((i) => (
        <Press key={i.value} style={[s.part, value === i.value && s.partOn]} onPress={() => onChange(i.value)} accessibilityState={{ selected: value === i.value }}>
          <T style={value === i.value ? s.partTextOn : s.partText}>{i.label}</T>
        </Press>
      ))}
    </V>
  );
}

/** Pills that wrap; `selected` may hold several values. */
export function Chips<K extends string | number>({ items, selected, onPress }: { items: Choice<K>[]; selected: K[]; onPress: (v: K) => void }) {
  const s = useStyles();
  return (
    <V style={s.chips}>
      {items.map((i) => {
        const on = selected.includes(i.value);
        return (
          <Press key={i.value} style={[s.chip, on && s.chipOn]} onPress={() => onPress(i.value)} accessibilityState={{ selected: on }}>
            <T style={on ? s.chipTextOn : s.chipText}>{i.label}</T>
          </Press>
        );
      })}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  segment: { flexDirection: 'row', backgroundColor: c.sf2, borderRadius: 14, padding: 3, gap: 4 },
  part: { flex: 1, minHeight: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 },
  partOn: { backgroundColor: c.sf },
  partText: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2, textAlign: 'center' },
  partTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 36, paddingHorizontal: 14, borderRadius: 18, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: c.ink, borderColor: c.ink },
  chipText: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2 },
  chipTextOn: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.bg },
}));
