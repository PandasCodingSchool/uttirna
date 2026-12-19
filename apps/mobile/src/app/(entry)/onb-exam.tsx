import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';
import { ExamType, fetchExamTypes } from '../../api/auth';
import { useOnboarding } from '../../auth/onboarding';
import { StepHeader } from '../../ui/StepHeader';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { go, switchTab } from '../../ui/nav';
import { Art_37d227, Art_5a9ba1 } from '../../ui/art';

export default function OnbExamScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { draft, patch } = useOnboarding();
  const [exams, setExams] = useState<ExamType[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');

  const load = useCallback(() => {
    setFailed(false);
    fetchExamTypes().then(setExams).catch(() => setFailed(true));
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a fetch on mount; state is set after the request starts
  useEffect(load, [load]);

  const shown = (exams ?? []).filter((e) => e.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s28}>
        <StepHeader step={1} backTo="entry-verify" />
        <V style={s.s10}>
          <T style={s.s8}>{"Which exam are you preparing for?"}</T>
          <T style={s.s9}>{"We’ll show that exam’s PYQs first. You can add more later."}</T>
        </V>
        <V style={s.s13}>
          <V>
            <V style={s.s11}>
              <Art_5a9ba1 />
            </V>
            <Field style={s.s12} placeholder={"Search, e.g. RPSC, UPPSC"} value={query} onChangeText={setQuery} autoCorrect={false} />
          </V>
        </V>
        <ScrollView style={s.s17} contentContainerStyle={s.s24} accessibilityLabel={"Target exam"}>
          {exams === null && !failed ? <ActivityIndicator color={c.pri} style={{ marginTop: 24 }} /> : null}
          {failed ? (
            <Press onPress={load} style={s.s22}>
              <T style={s.s19}>{"Couldn’t load exams. Tap to retry."}</T>
            </Press>
          ) : null}
          {exams && exams.length && !shown.length ? <T style={[s.s20, { textAlign: 'center', marginTop: 16 }]}>{"No exam matches that search."}</T> : null}
          {exams && !exams.length ? <T style={[s.s20, { textAlign: 'center', marginTop: 16 }]}>{"Exams haven’t been added yet. You can set yours up later."}</T> : null}
          {shown.map((e) => {
            const on = draft.exam === e.name;
            return (
              <Press key={e.id} onPress={() => patch({ exam: e.name })} style={on ? s.s18 : s.s22} accessibilityRole="radio" accessibilityState={{ checked: on }}>
                <V style={s.s17}>
                  <T style={on ? s.s14 : s.s19}>{e.name}</T>
                  {e.description ? <T style={on ? s.s15 : s.s20} numberOfLines={1}>{e.description}</T> : null}
                </V>
                {on ? <Art_37d227 /> : <V style={s.s23} />}
              </Press>
            );
          })}
        </ScrollView>
        <V style={s.s27}>
          {exams && !exams.length ? (<Press style={s.s25} onPress={switchTab('home')}><T style={s.s26}>{"Skip for now"}</T></Press>) : (<Press style={[s.s25, !draft.exam && { opacity: 0.4 }]} disabled={!draft.exam} onPress={go('onb-year')}>
            <T style={s.s26}>{"Continue"}</T>
          </Press>)}
        </V>
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1, height: 7, borderRadius: 3, backgroundColor: c.pri },
  s2: { flex: 1, height: 12, borderRadius: 3, backgroundColor: c.ln },
  s3: { flex: 1, height: 17, borderRadius: 3, backgroundColor: c.ln },
  s4: { flex: 1, height: 22, borderRadius: 3, backgroundColor: c.ln },
  s5: { flex: 1, gap: 4, height: 22, flexDirection: 'row', alignItems: 'flex-end' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, marginLeft: 6, flexShrink: 1 },
  s7: { gap: 8, paddingTop: 10, paddingRight: 20, paddingLeft: 8, flexDirection: 'row', alignItems: 'center' },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, lineHeight: 31, letterSpacing: -0.52 },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, marginTop: 8 },
  s10: { paddingTop: 20, paddingRight: 24, paddingLeft: 24 },
  s11: { position: 'absolute', left: 14, top: 16 },
  s12: { width: '100%', height: 52, paddingRight: 14, paddingLeft: 44, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s13: { paddingTop: 18, paddingRight: 20, paddingLeft: 20 },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s16: { fontFamily: 'Mukta_400Regular', fontSize: 14, color: c.ink2 },
  s17: { flex: 1 },
  s18: { minHeight: 64, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 14, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s19: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s20: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s21: { fontFamily: 'Mukta_400Regular', fontSize: 14, color: c.mut },
  s22: { minHeight: 64, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s23: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, borderColor: c.faint },
  s24: { paddingTop: 14, paddingRight: 20, paddingLeft: 20, gap: 8 },
  s25: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s27: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20 },
  s28: { backgroundColor: c.bg, flex: 1 },
}));
