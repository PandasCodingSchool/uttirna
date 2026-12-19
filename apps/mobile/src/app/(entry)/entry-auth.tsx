import { Alert } from 'react-native';
import { useGoogleSignIn } from '../../auth/useGoogleSignIn';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_3adbe6, Art_4d5a2f, Art_a3b104, Art_e4181c } from '../../ui/art';

export default function EntryAuthScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const google = useGoogleSignIn((message) => Alert.alert('Google sign-in', message));
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s25}><V style={s.s1}><Press style={s.s0} onPress={back('entry-welcome')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press></V><V style={s.s4}><Art_3adbe6 /><T style={s.s2}>{"Create your account"}</T><T style={s.s3}>{"Free to start: 20 questions a day, test scores with solutions, and a 7-day study plan."}</T></V><V style={s.s11}><Press style={s.s8} onPress={google.signInWithGoogle}><V style={s.s5}><T style={s.s6}>{"G"}</T></V><T style={s.s7}>{"Continue with Google"}</T></Press><Press style={s.s10} onPress={go('entry-signup')}><Art_a3b104 color={c.onPri} /><T style={s.s9}>{"Sign up with email"}</T></Press></V><V style={s.s14}><V style={s.s12} /><T style={s.s13}>{"or"}</T><V style={s.s12} /></V><Press style={s.s19} onPress={go('guest-language')}><V style={s.s15}><Art_e4181c /></V><V style={s.s18}><T style={s.s16}>{"Try 5 PYQs first"}</T><T style={s.s17}>{"No account needed. English, हिंदी or मराठी."}</T></V><Art_4d5a2f /></Press><V style={s.s18} /><V style={s.s24}><T style={s.s20}>{"Already have an account? "}<T style={s.s21} onPress={go('entry-signin')}>{"Sign in"}</T></T><T style={s.s22}>{"By continuing you agree to the "}<T style={s.s23}>{"Terms"}</T>{" and "}<T style={s.s23}>{"Privacy Policy"}</T>{"."}</T></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { paddingTop: 10, paddingRight: 8, paddingLeft: 8 },
  s2: { fontFamily: 'Manrope_800ExtraBold', fontSize: 28, color: c.ink, letterSpacing: -0.56, marginTop: 8 },
  s3: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22 },
  s4: { paddingTop: 12, paddingRight: 24, paddingLeft: 24, gap: 8 },
  s5: { width: 27, height: 27, borderRadius: 999, borderWidth: 1.5, borderColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  s7: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s8: { height: 54, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.onPri },
  s10: { height: 52, borderRadius: 14, backgroundColor: c.pri, gap: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s11: { paddingTop: 28, paddingRight: 20, paddingLeft: 20, gap: 10 },
  s12: { flex: 1, height: 1, backgroundColor: c.ln },
  s13: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, flexShrink: 1 },
  s14: { gap: 12, padding: 24, flexDirection: 'row', alignItems: 'center' },
  s15: { width: 44, height: 44, borderRadius: 12, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s17: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, marginTop: 2 },
  s18: { flex: 1 },
  s19: { marginHorizontal: 20, backgroundColor: c.ambT, borderRadius: 16, padding: 16, gap: 14, flexDirection: 'row', alignItems: 'center' },
  s20: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink },
  s21: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.priInk, textDecorationLine: 'underline' },
  s22: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, lineHeight: 18, textAlign: 'center' },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.ink2, lineHeight: 18, textAlign: 'center', textDecorationLine: 'underline' },
  s24: { paddingRight: 24, paddingBottom: 28, paddingLeft: 24, gap: 14, alignItems: 'center' },
  s25: { backgroundColor: c.bg, flex: 1 },
}));
