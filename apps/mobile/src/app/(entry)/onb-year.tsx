import { useOnboarding } from '../../auth/onboarding';
import { StepHeader } from '../../ui/StepHeader';
import { makeStyles } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_71aef6, Art_f3b6e9 } from '../../ui/art';

const THIS_YEAR = new Date().getFullYear();
const YEARS = [THIS_YEAR + 1, THIS_YEAR + 2, THIS_YEAR + 3].map(String);
const HINTS = ['next year', 'a longer runway', 'starting early'];
const NOT_SURE = 'Not sure yet';

export default function OnbYearScreen() {
  const s = useStyles();
  const { draft, patch } = useOnboarding();
  const options = [...YEARS, NOT_SURE];
  // The server needs a year, so "Not sure yet" is stored as the nearest one and can be changed later.
  const picked = draft.year === '' ? '' : draft.year === YEARS[0] && draft.yearUnsure ? NOT_SURE : draft.year;

  const tile = (label: string, i: number) => {
    const on = picked === label;
    const hint = label === NOT_SURE ? 'decide later' : HINTS[i];
    return (
      <V key={label} style={s.s18}>
        <Press
          onPress={() => patch(label === NOT_SURE ? { year: YEARS[0], yearUnsure: true } : { year: label, yearUnsure: false })}
          style={on ? s.s14 : s.s16}
          accessibilityRole="radio"
          accessibilityState={{ checked: on }}
        >
          <T style={label === NOT_SURE ? s.s17 : s.s11}>{label}</T>
          <T style={on ? s.s12 : s.s15}>{hint}</T>
          {on ? (
            <V style={s.s13}>
              <Art_71aef6 />
            </V>
          ) : null}
        </Press>
      </V>
    );
  };

  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s27}>
        <StepHeader step={2} backTo="onb-exam" />
        <V style={s.s10}>
          <T style={s.s8}>{`Which year are you attempting ${draft.exam || 'your exam'}?`}</T>
          <T style={s.s9}>{"We use this to pace your plan and count down the days."}</T>
        </V>
        <V style={s.s20} accessibilityLabel={"Attempt year"}>
          <V style={s.s19}>{[0, 1].map((i) => tile(options[i], i))}</V>
          <V style={s.s19}>{[2, 3].map((i) => tile(options[i], i))}</V>
        </V>
        <V style={s.s22}>
          <Art_f3b6e9 />
          <T style={s.s21}>{"The date updates once the exam calendar is published."}</T>
        </V>
        <V style={s.s23} />
        <V style={s.s26}>
          <Press style={[s.s24, !draft.year && { opacity: 0.4 }]} disabled={!draft.year} onPress={go('onb-goal')}>
            <T style={s.s25}>{"Continue"}</T>
          </Press>
        </V>
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1, height: 7, borderRadius: 3, backgroundColor: c.pri },
  s2: { flex: 1, height: 12, borderRadius: 3, backgroundColor: c.pri },
  s3: { flex: 1, height: 17, borderRadius: 3, backgroundColor: c.ln },
  s4: { flex: 1, height: 22, borderRadius: 3, backgroundColor: c.ln },
  s5: { flex: 1, gap: 4, height: 22, flexDirection: 'row', alignItems: 'flex-end' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, marginLeft: 6, flexShrink: 1 },
  s7: { gap: 8, paddingTop: 10, paddingRight: 20, paddingLeft: 8, flexDirection: 'row', alignItems: 'center' },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, lineHeight: 31, letterSpacing: -0.52 },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, marginTop: 8 },
  s10: { paddingTop: 20, paddingRight: 24, paddingLeft: 24 },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, textAlign: 'center' },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s13: { position: 'absolute', top: 10, right: 10 },
  s14: { height: 88, borderRadius: 16, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, paddingHorizontal: 16, gap: 2, alignItems: 'flex-start', justifyContent: 'center' },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, textAlign: 'center' },
  s16: { height: 88, borderRadius: 16, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, paddingHorizontal: 16, gap: 2, alignItems: 'flex-start', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink, textAlign: 'center' },
  s18: { flex: 1, minWidth: 0 },
  s19: { flexDirection: 'row', gap: 10 },
  s20: { paddingTop: 24, paddingRight: 20, paddingLeft: 20, gap: 10 },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 21, flexShrink: 1 },
  s22: { marginTop: 20, marginRight: 20, marginLeft: 20, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, gap: 12, flexDirection: 'row', alignItems: 'flex-start' },
  s23: { flex: 1 },
  s24: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s25: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s26: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20 },
  s27: { backgroundColor: c.bg, flex: 1 },
}));
