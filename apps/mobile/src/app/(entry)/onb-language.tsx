import { useState } from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { ApiError } from '../../api/client';
import { buildFirstWeek } from '../../api/planner';
import { useAuth } from '../../auth/AuthProvider';
import { useOnboarding } from '../../auth/onboarding';
import { StepHeader } from '../../ui/StepHeader';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { Art_37d227 } from '../../ui/art';

const LANGUAGES = [
  { code: 'hi', glyph: 'अ', name: 'हिंदी', sub: 'Hindi', preview: 'हिं', question: 'ऊपर दिए गए कथनों में से कौन-से सही हैं?' },
  { code: 'mr', glyph: 'म', name: 'मराठी', sub: 'Marathi · best for MPSC', preview: 'मरा', question: 'वरील विधानांपैकी कोणती बरोबर आहेत?' },
  { code: 'en', glyph: 'Aa', name: 'English only', sub: '', preview: '', question: '' },
];

export default function OnbLanguageScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { draft, patch } = useOnboarding();
  const { completeOnboarding } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pick = LANGUAGES.find((l) => l.code === draft.language) ?? LANGUAGES[2];

  const finish = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await completeOnboarding({
        target_exam: draft.exam,
        target_year: draft.year,
        weekly_hours: draft.hours,
        preferred_language: draft.language,
      });
      // The plan is a bonus: onboarding is done either way, and the planner can build one later
      await buildFirstWeek(Number(draft.hours), draft.days).catch(() => {});
      router.replace('/home');
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) return void router.replace('/home'); // already onboarded elsewhere
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen top="bg" bottom="bg">
      <ScrollView style={s.s40} contentContainerStyle={{ flexGrow: 1 }}>
        <StepHeader step={4} backTo="onb-goal" />
        <V style={s.s10}>
          <T style={s.s8}>{"Add a second language?"}</T>
          <T style={s.s9}>{"English stays your main language. The second one is a tap away on every question and solution."}</T>
        </V>
        <V style={s.s27} accessibilityLabel={"Second language"}>
          {LANGUAGES.map((l) => {
            const on = draft.language === l.code;
            const plain = l.code === 'en';
            return (
              <Press key={l.code} onPress={() => patch({ language: l.code })} style={on ? s.s16 : plain ? s.s26 : s.s20} accessibilityRole="radio" accessibilityState={{ checked: on }}>
                <V style={on ? s.s11 : s.s17}>
                  <T style={plain ? (on ? s.s22 : s.s24) : on ? s.s12 : s.s18}>{l.glyph}</T>
                </V>
                {plain ? (
                  <T style={on ? s.s23 : s.s25}>{l.name}</T>
                ) : (
                  <V style={s.s15}>
                    <T style={s.s13}>{l.name}</T>
                    <T style={on ? s.s14 : s.s19}>{l.sub}</T>
                  </V>
                )}
                {on ? <Art_37d227 /> : <V style={s.s21} />}
              </Press>
            );
          })}
        </V>
        {pick.code !== 'en' ? (
          <V style={s.s36} accessibilityLabel={"Preview"}>
            <V style={s.s34}>
              <T style={s.s28}>{"Preview"}</T>
              <V style={s.s33}>
                <V style={s.s29}>
                  <T style={s.s30}>{"EN"}</T>
                </V>
                <V style={s.s31}>
                  <T style={s.s32}>{pick.preview}</T>
                </V>
              </V>
            </V>
            <T style={s.s35}>{pick.question}</T>
          </V>
        ) : null}
        <V style={s.s15} />
        <V style={s.s39}>
          {error ? <T style={{ fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.bad, marginBottom: 10 }} accessibilityRole="alert">{error}</T> : null}
          <Press style={[s.s37, busy && { opacity: 0.6 }]} onPress={finish} disabled={busy}>
            {busy ? <ActivityIndicator color={c.onPri} /> : <T style={s.s38}>{"Build my first week"}</T>}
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
  s4: { flex: 1, height: 22, borderRadius: 3, backgroundColor: c.pri },
  s5: { flex: 1, gap: 4, height: 22, flexDirection: 'row', alignItems: 'flex-end' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, marginLeft: 6, flexShrink: 1 },
  s7: { gap: 8, paddingTop: 10, paddingRight: 20, paddingLeft: 8, flexDirection: 'row', alignItems: 'center' },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, lineHeight: 31, letterSpacing: -0.52 },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, marginTop: 8 },
  s10: { paddingTop: 20, paddingRight: 24, paddingLeft: 24 },
  s11: { width: 44, height: 44, borderRadius: 12, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s12: { fontFamily: 'Mukta_700Bold', fontSize: 20, color: c.priInk },
  s13: { fontFamily: 'Mukta_700Bold', fontSize: 19, color: c.ink, lineHeight: 25 },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s15: { flex: 1 },
  s16: { minHeight: 76, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, gap: 14, flexDirection: 'row', alignItems: 'center' },
  s17: { width: 44, height: 44, borderRadius: 12, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  s18: { fontFamily: 'Mukta_700Bold', fontSize: 20, color: c.ink },
  s19: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s20: { minHeight: 76, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 14, flexDirection: 'row', alignItems: 'center' },
  s21: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, borderColor: c.faint },
  s22: { fontFamily: 'Manrope_700Bold', fontSize: 20, color: c.priInk },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink, flex: 1 },
  s24: { fontFamily: 'Manrope_800ExtraBold', fontSize: 18, color: c.ink },
  s25: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, flex: 1 },
  s26: { minHeight: 64, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 14, flexDirection: 'row', alignItems: 'center' },
  s27: { paddingTop: 22, paddingRight: 20, paddingLeft: 20, gap: 10 },
  s28: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut, letterSpacing: 0.72, textTransform: 'uppercase', flexShrink: 1 },
  s29: { paddingVertical: 3, paddingHorizontal: 9 },
  s30: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink2 },
  s31: { paddingVertical: 2, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.pri },
  s32: { fontFamily: 'Mukta_700Bold', fontSize: 13, color: c.onPri },
  s33: { backgroundColor: c.sf2, borderRadius: 14, padding: 2, flexDirection: 'row', flexShrink: 1 },
  s34: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s35: { fontFamily: 'Mukta_400Regular', fontSize: 17, color: c.ink, lineHeight: 27, marginTop: 8 },
  s36: { marginTop: 18, marginRight: 20, marginLeft: 20, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln },
  s37: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s38: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s39: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20 },
  s40: { backgroundColor: c.bg, flex: 1 },
}));
