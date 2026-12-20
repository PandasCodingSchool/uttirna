import { go } from './nav';
import { Button, Note } from './form';
import { Card } from './planner';
import { T, V } from './primitives';
import { makeStyles } from '../theme';
import { isLocked } from '../api/reports';
import { Notice } from './state';

export function Locked({ what }: { what: string }) {
  return (
    <Card>
      <Note>{`${what} is part of Pro. Your score, answers and explanations stay free.`}</Note>
      <Button label="See Pro plans" onPress={go('plans')} />
    </Card>
  );
}

/** Shown while a Pro report loads, fails, or is refused. */
export function Pending({ error, reload, what }: { error: Error | null; reload: () => void; what: string }) {
  if (isLocked(error)) return <Locked what={what} />;
  return <Notice message={error?.message ?? null} action="Try again" onPress={reload} />;
}

export function Stats({ items }: { items: [string | number, string][] }) {
  const s = useStyles();
  return (
    <V style={s.row}>
      {items.map(([value, label]) => (
        <V key={label} style={s.stat}>
          <T style={s.value}>{value}</T>
          <T style={s.label}>{label}</T>
        </V>
      ))}
    </V>
  );
}

/** A small column chart, oldest on the left. */
export function Columns({ points }: { points: { label: string; value: number | null; text?: string }[] }) {
  const s = useStyles();
  const top = Math.max(...points.map((p) => p.value ?? 0), 0);
  return (
    <V style={s.chart}>
      {points.map((p, i) => (
        <V key={i} style={s.column}>
          <T style={s.label}>{p.value === null ? '–' : (p.text ?? p.value)}</T>
          <V style={[s.bar, { height: top && p.value ? Math.max(3, (p.value * 72) / top) : 3 }]} />
          <T style={s.label} numberOfLines={1}>{p.label}</T>
        </V>
      ))}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  row: { flexDirection: 'row', gap: 8 },
  stat: { flex: 1, alignItems: 'center', backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 4 },
  value: { fontFamily: 'Manrope_800ExtraBold', fontSize: 19, color: c.ink },
  label: { fontFamily: 'Manrope_400Regular', fontSize: 11, color: c.mut, textAlign: 'center' },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  column: { flex: 1, alignItems: 'center', gap: 4 },
  bar: { width: 28, borderRadius: 4, backgroundColor: c.pri },
}));
