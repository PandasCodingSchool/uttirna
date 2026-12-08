import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_911a19 } from '../../ui/art';

export default function EntrySignupScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s24}><V style={s.s1}><Press style={s.s0} onPress={back('entry-auth')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press></V><V style={s.s4}><T style={s.s2}>{"Sign up with email"}</T><T style={s.s3}>{"We’ll send a link to confirm it’s you."}</T></V><V style={s.s17}><V style={s.s7}><T style={s.s5}>{"Full name"}</T><Field style={s.s6} defaultValue={"Aarti Kulkarni"} /></V><V style={s.s7}><T style={s.s5}>{"Email"}</T><Field style={s.s8} defaultValue={"aarti.kulkarni@gmail.com"} keyboardType="email-address" autoCapitalize="none" /></V><V style={s.s7}><T style={s.s5}>{"Password"}</T><V><Field style={s.s9} defaultValue={"pass2027prelims"} secureTextEntry /><Press style={s.s10} accessibilityLabel={"Show password"}><Art_911a19 color={c.ink2} /></Press></V><V style={s.s15}><V style={s.s13}><V style={s.s11} /></V><V style={s.s13}><V style={s.s11} /></V><V style={s.s13}><V style={s.s11} /></V><V style={s.s13}><V style={s.s12} /></V></V><T style={s.s16}>{"Strong. At least 8 characters with a number."}</T></V></V><V style={s.s18} /><V style={s.s23}><Press style={s.s19} onPress={go('entry-verify')}><T style={s.s20}>{"Create account"}</T></Press><T style={s.s21}>{"Have an account? "}<T style={s.s22} onPress={go('entry-signin')}>{"Sign in"}</T></T></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { paddingTop: 10, paddingRight: 8, paddingLeft: 8 },
  s2: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, letterSpacing: -0.52 },
  s3: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, marginTop: 6 },
  s4: { paddingTop: 8, paddingRight: 24, paddingLeft: 24 },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s6: { height: 52, paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s7: { gap: 6 },
  s8: { height: 52, paddingHorizontal: 14, borderWidth: 2, borderColor: c.pri, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s9: { width: '100%', height: 52, paddingRight: 56, paddingLeft: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s10: { position: 'absolute', right: 4, top: 4, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s11: { height: 4, borderRadius: 2, backgroundColor: c.pri },
  s12: { height: 4, borderRadius: 2, backgroundColor: c.ln },
  s13: { flex: 1, minWidth: 0 },
  s14: { flexDirection: 'row', gap: 4 },
  s15: { gap: 4, marginTop: 4, flexDirection: 'row' },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s17: { paddingTop: 24, paddingRight: 20, paddingLeft: 20, gap: 18 },
  s18: { flex: 1 },
  s19: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s20: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, textAlign: 'center' },
  s22: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.priInk, textAlign: 'center', textDecorationLine: 'underline' },
  s23: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20, gap: 12 },
  s24: { backgroundColor: c.bg, flex: 1 },
}));
