import { useState } from 'react';
import { ScrollView } from 'react-native';
import { useOnboarding } from '../../auth/onboarding';
import { StepHeader } from '../../ui/StepHeader';
import { makeStyles } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_37d227 } from '../../ui/art';

const GOALS = [
  { hours: '7', title: 'Light · 7 h a week', sub: 'About 1 hour a day, fits a full-time job' },
  { hours: '14', title: 'Steady · 14 h a week', sub: 'About 2 hours a day' },
  { hours: '35', title: 'Full-time · 35 h a week', sub: 'About 5 hours a day' },
];
const DAYS = [
  ['M', 'Monday'], ['T', 'Tuesday'], ['W', 'Wednesday'], ['T', 'Thursday'], ['F', 'Friday'], ['S', 'Saturday'], ['S', 'Sunday, rest day'],
];

export default function OnbGoalScreen() {
  const s = useStyles();
  const { draft, patch } = useOnboarding();
  // Study days are not stored by the server yet: this only shapes the summary line for now.
  const [days, setDays] = useState<number[]>([0, 1, 2, 3, 4, 5]);
  const hours = Number(draft.hours) || 0;
  const perDay = days.length && hours ? Math.round((hours * 60) / days.length) : 0;
  const rest = DAYS.filter((_, i) => !days.includes(i)).map(([, n]) => n.split(',')[0]);
  const summary = days.length
    ? `${days.length} day${days.length > 1 ? 's' : ''} ${hours ? ` · about ${Math.floor(perDay / 60)} h ${perDay % 60} min a day` : ''}${rest.length ? ` · ${rest.join(', ')} off` : ''}`
    : 'Pick at least one study day';

  return (
    <Screen top="bg" bottom="bg">
      <ScrollView style={s.s34} contentContainerStyle={{ flexGrow: 1 }}>
        <StepHeader step={3} backTo="onb-year" />
        <V style={s.s10}>
          <T style={s.s8}>{"How much can you study each week?"}</T>
          <T style={s.s9}>{"Pick what you can keep up on a busy week. You can change it any time."}</T>
        </V>
        <V style={s.s19} accessibilityLabel={"Weekly goal"}>
          {GOALS.map((g) => {
            const on = draft.hours === g.hours;
            return (
              <Press key={g.hours} onPress={() => patch({ hours: g.hours })} style={on ? s.s15 : s.s18} accessibilityRole="radio" accessibilityState={{ checked: on }}>
                <V style={s.s13}>
                  <T style={on ? s.s11 : s.s16}>{g.title}</T>
                  <T style={on ? s.s12 : s.s17}>{g.sub}</T>
                </V>
                {on ? <Art_37d227 /> : <V style={s.s14} />}
              </Press>
            );
          })}
        </V>
        <V style={s.s30}>
          <T style={s.s20}>{"Study days"}</T>
          <T style={s.s21}>{"One rest day keeps the streak honest. Rest days never break it."}</T>
          <V style={s.s28} accessibilityLabel={"Study days"}>
            {DAYS.map(([letter, name], i) => {
              const on = days.includes(i);
              return (
                <V key={i} style={s.s26}>
                  <Press onPress={() => setDays((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]))} style={on ? s.s22 : s.s24} accessibilityLabel={name} accessibilityState={{ selected: on }}>
                    <T style={on ? s.s23 : s.s25}>{letter}</T>
                  </Press>
                </V>
              );
            })}
          </V>
          <T style={s.s29}>{summary}</T>
        </V>
        <V style={s.s13} />
        <V style={s.s33}>
          <Press style={[s.s31, !draft.hours && { opacity: 0.4 }]} disabled={!draft.hours} onPress={go('onb-language')}>
            <T style={s.s32}>{"Continue"}</T>
          </Press>
        </V>
      </ScrollView>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1, height: 7, borderRadius: 3, backgroundColor: c.pri },
  s2: { flex: 1, height: 12, borderRadius: 3, backgroundColor: c.pri },
  s3: { flex: 1, height: 17, borderRadius: 3, backgroundColor: c.pri },
  s4: { flex: 1, height: 22, borderRadius: 3, backgroundColor: c.ln },
  s5: { flex: 1, gap: 4, height: 22, flexDirection: 'row', alignItems: 'flex-end' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, marginLeft: 6, flexShrink: 1 },
  s7: { gap: 8, paddingTop: 10, paddingRight: 20, paddingLeft: 8, flexDirection: 'row', alignItems: 'center' },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, lineHeight: 31, letterSpacing: -0.52 },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, marginTop: 8 },
  s10: { paddingTop: 20, paddingRight: 24, paddingLeft: 24 },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s13: { flex: 1 },
  s14: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, borderColor: c.faint },
  s15: { minHeight: 64, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 14, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s16: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s17: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s18: { minHeight: 64, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s19: { paddingTop: 20, paddingRight: 20, paddingLeft: 20, gap: 8 },
  s20: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 2 },
  s22: { height: 44, borderRadius: 12, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s23: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.onPri, textAlign: 'center' },
  s24: { height: 44, borderRadius: 12, borderWidth: 1.5, borderColor: c.faint, borderStyle: 'dashed', backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s25: { fontFamily: 'Manrope_600SemiBold', fontSize: 14, color: c.ink2, textAlign: 'center' },
  s26: { flex: 1, minWidth: 0 },
  s27: { flexDirection: 'row', gap: 6 },
  s28: { gap: 6, marginTop: 10, flexDirection: 'row' },
  s29: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, marginTop: 10 },
  s30: { paddingTop: 22, paddingRight: 20, paddingLeft: 20 },
  s31: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s32: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s33: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20 },
  s34: { backgroundColor: c.bg, flex: 1 },
}));
