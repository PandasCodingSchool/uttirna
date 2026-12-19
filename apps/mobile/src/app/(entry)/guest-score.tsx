import { router } from 'expo-router';
import { Alert } from 'react-native';
import { useGuest } from '../../auth/guest';
import { useGoogleSignIn } from '../../auth/useGoogleSignIn';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_5df8a9, Art_785cc7, Art_ce7be6, Art_e02685, Art_f2ee12 } from '../../ui/art';

export default function GuestScoreScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const google = useGoogleSignIn((message) => Alert.alert('Google sign-in', message));
  const { questions, answers, start } = useGuest();
  const results = questions.map((q) => !!answers[q.question_id]?.correct);
  const right = results.filter(Boolean).length;
  const again = () => {
    start('next');
    router.replace('/guest-question');
  };
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s25}><V style={s.s1}><Press style={s.s0} onPress={back('guest-language')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press></V><V style={s.s10}><Art_5df8a9 /><T style={s.s2}>{`${right} of ${results.length}`}</T><T style={s.s3}>{"right on your first try"}</T><V style={s.s8} accessibilityLabel={"Question results"}>{results.map((ok, i) => (<V key={i} style={ok ? s.s5 : s.s7}>{ok ? <Art_ce7be6 color={c.okInk} /> : <Art_785cc7 color={c.badInk} />}<T style={ok ? s.s4 : s.s6}>{`Q${i + 1}`}</T></V>))}</V></V><V style={s.s11} /><V style={s.s24}><V><T style={s.s12}>{"Keep this score and your progress"}</T><V style={s.s15}><V style={s.s14}><Art_f2ee12 /><T style={s.s13}>{"20 free questions every day"}</T></V><V style={s.s14}><Art_f2ee12 /><T style={s.s13}>{"Your mistakes saved for revision"}</T></V><V style={s.s14}><Art_f2ee12 /><T style={s.s13}>{"A 7-day study plan for your exam"}</T></V></V></V><Press style={s.s19} onPress={google.signInWithGoogle}><V style={s.s16}><T style={s.s17}>{"G"}</T></V><T style={s.s18}>{"Continue with Google"}</T></Press><Press style={s.s20} onPress={go('entry-signup')}><T style={s.s21}>{"Sign up with email"}</T></Press><Press style={s.s22} onPress={again}><T style={s.s23}>{"Not now, try 5 more"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { paddingTop: 10, paddingRight: 8, paddingLeft: 8 },
  s2: { fontFamily: 'Manrope_800ExtraBold', fontSize: 48, color: c.ink, lineHeight: 48, letterSpacing: -1.44, textAlign: 'center', marginTop: 10 },
  s3: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink2, textAlign: 'center', marginTop: 6 },
  s4: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.okInk, textAlign: 'center' },
  s5: { height: 32, paddingHorizontal: 10, borderRadius: 16, backgroundColor: c.okT, gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.badInk, textAlign: 'center' },
  s7: { height: 32, paddingHorizontal: 10, borderRadius: 16, backgroundColor: c.badT, gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s8: { gap: 6, marginTop: 16, flexDirection: 'row' },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, textAlign: 'center', marginTop: 14 },
  s10: { paddingTop: 4, paddingRight: 24, paddingLeft: 24, alignItems: 'center' },
  s11: { flex: 1 },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 18, color: c.ink },
  s13: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2 },
  s14: { gap: 8, flexDirection: 'row', alignItems: 'center' },
  s15: { marginTop: 8, gap: 6 },
  s16: { width: 27, height: 27, borderRadius: 999, borderWidth: 1.5, borderColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  s18: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s19: { height: 54, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s20: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s21: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
  s22: { height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s23: { fontFamily: 'Manrope_600SemiBold', fontSize: 14, color: c.ink2 },
  s24: { marginRight: 12, marginBottom: 12, marginLeft: 12, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 22, paddingTop: 20, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, gap: 12 },
  s25: { backgroundColor: c.bg, flex: 1 },
}));
