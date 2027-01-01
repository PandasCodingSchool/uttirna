import { ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../theme';
import { Art_34f6c7 } from './art';
import { back } from './nav';
import { Field, Press, Screen, T, V } from './primitives';

/** A titled, scrolling page with a back button. `footer` stays pinned under the content. */
export function Page({ title, subtitle, right, from, footer, children }: { title: string; subtitle?: string; right?: ReactNode; from: string; footer?: ReactNode; children: ReactNode }) {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.screen}>
        <V style={s.header}>
          <Press style={s.close} onPress={back(from)} accessibilityLabel="Back">
            <Art_34f6c7 color={c.ink} />
          </Press>
          <V style={s.screen0}>
            <T style={s.title}>{title}</T>
            {subtitle ? <T style={s.subtitle}>{subtitle}</T> : null}
          </V>
          {right}
        </V>
        <ScrollView style={s.screen} contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
        {footer ? <V style={s.footer}>{footer}</V> : null}
      </V>
    </Screen>
  );
}

export function Heading({ children }: { children: string }) {
  const s = useStyles();
  return <T style={s.heading}>{children}</T>;
}

export function Note({ children, tone }: { children: ReactNode; tone?: 'bad' | 'ok' }) {
  const s = useStyles();
  return <T style={[s.note, tone === 'bad' && s.bad, tone === 'ok' && s.ok]}>{children}</T>;
}

export function Input({ label, ...rest }: { label: string } & React.ComponentProps<typeof Field>) {
  const s = useStyles();
  return (
    <V style={s.group}>
      <T style={s.label}>{label}</T>
      <Field accessibilityLabel={label} autoCorrect={false} {...rest} style={s.input} />
    </V>
  );
}

export function Chips<V_ extends string | number>({ label, options, value, onChange, equal }: {
  /** Share the row evenly, as a rating scale does. */
  equal?: boolean;
  label?: string;
  options: readonly (readonly [V_, string])[];
  value: V_ | null | undefined;
  onChange: (v: V_) => void;
}) {
  const s = useStyles();
  return (
    <V style={s.group}>
      {label ? <T style={s.label}>{label}</T> : null}
      <V style={s.chips}>
        {options.map(([key, text]) => {
          const on = key === value;
          return (
            <Press key={key} style={[s.chip, equal && s.screen0, on && s.chipOn]} onPress={() => onChange(key)} accessibilityState={{ selected: on }}>
              <T style={on ? s.chipTextOn : s.chipText}>{text}</T>
            </Press>
          );
        })}
      </V>
    </V>
  );
}

/** Chips where any number can be on. */
export function MultiChips<V_ extends string | number>({ label, options, chosen, onToggle }: {
  label: string;
  options: V_[];
  chosen: V_[];
  onToggle: (v: V_) => void;
}) {
  const s = useStyles();
  return (
    <V style={s.group}>
      <T style={s.label}>{label}</T>
      <V style={s.chips}>
        {options.map((v) => {
          const on = chosen.includes(v);
          return (
            <Press key={v} style={[s.chip, on && s.chipOn]} onPress={() => onToggle(v)} accessibilityRole="checkbox" accessibilityState={{ checked: on }}>
              <T style={on ? s.chipTextOn : s.chipText}>{String(v)}</T>
            </Press>
          );
        })}
      </V>
    </V>
  );
}

export function Row({ title, detail, right, onPress }: { title: string; detail?: string | null; right?: ReactNode; onPress?: () => void }) {
  const s = useStyles();
  return (
    <Press style={s.row} onPress={onPress} disabled={!onPress}>
      <V style={s.screen0}>
        <T style={s.rowTitle}>{title}</T>
        {detail ? <T style={s.note}>{detail}</T> : null}
      </V>
      {right ?? (onPress ? <T style={s.arrow}>›</T> : null)}
    </Press>
  );
}

export function Toggle({ title, detail, on, onChange }: { title: string; detail?: string; on: boolean; onChange: (v: boolean) => void }) {
  const s = useStyles();
  return (
    <Press style={s.row} onPress={() => onChange(!on)} accessibilityRole="switch" accessibilityState={{ checked: on }} accessibilityLabel={title}>
      <V style={s.screen0}>
        <T style={s.rowTitle}>{title}</T>
        {detail ? <T style={s.note}>{detail}</T> : null}
      </V>
      <V style={[s.track, on && s.trackOn]}>
        <V style={[s.knob, on && s.knobOn]} />
      </V>
    </Press>
  );
}

export function Button({ label, onPress, disabled, quiet }: { label: string; onPress: () => void; disabled?: boolean; quiet?: boolean }) {
  const s = useStyles();
  return (
    <Press style={[s.button, quiet && s.quiet, disabled && s.off]} onPress={onPress} disabled={disabled}>
      <T style={quiet ? s.quietText : s.buttonText}>{label}</T>
    </Press>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  screen0: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  subtitle: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  body: { padding: 16, gap: 12 },
  footer: { padding: 16, gap: 8 },
  heading: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, marginTop: 8 },
  note: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, lineHeight: 19 },
  bad: { color: c.badInk },
  ok: { color: c.okInk },
  group: { gap: 6 },
  label: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink2 },
  input: { minHeight: 50, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, paddingHorizontal: 14, paddingVertical: 12, fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 40, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: c.pri, borderColor: c.pri },
  chipText: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2 },
  chipTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.onPri },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf },
  rowTitle: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  arrow: { fontSize: 22, color: c.mut },
  track: { width: 44, height: 26, borderRadius: 13, backgroundColor: c.ln2, padding: 3 },
  trackOn: { backgroundColor: c.pri },
  knob: { width: 20, height: 20, borderRadius: 10, backgroundColor: c.sf },
  knobOn: { alignSelf: 'flex-end' },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
  quiet: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2 },
  quietText: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  off: { opacity: 0.4 },
}));
