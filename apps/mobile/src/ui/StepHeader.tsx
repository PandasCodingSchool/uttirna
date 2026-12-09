import { makeStyles, useTheme } from '../theme';
import { back } from './nav';
import { Press, T, V } from './primitives';
import { Art_34f6c7 } from './art';

/** Back button and the four-bar progress that grows with each onboarding step. */
export function StepHeader({ step, backTo }: { step: 1 | 2 | 3 | 4; backTo: string }) {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <V style={s.row}>
      <Press style={s.back} onPress={back(backTo)} accessibilityLabel="Back">
        <Art_34f6c7 color={c.ink} />
      </Press>
      <V style={s.bars} accessibilityLabel={`Step ${step} of 4`}>
        {[1, 2, 3, 4].map((i) => (
          <V key={i} style={[s.bar, { height: 2 + i * 5 }, i <= step ? s.on : s.off]} />
        ))}
      </V>
      <T style={s.count}>{`${step} of 4`}</T>
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  row: { gap: 8, paddingTop: 10, paddingRight: 20, paddingLeft: 8, flexDirection: 'row', alignItems: 'center' },
  back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  bars: { flex: 1, gap: 4, height: 22, flexDirection: 'row', alignItems: 'flex-end' },
  bar: { flex: 1, borderRadius: 3 },
  on: { backgroundColor: c.pri },
  off: { backgroundColor: c.ln },
  count: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, marginLeft: 6, flexShrink: 1 },
}));
