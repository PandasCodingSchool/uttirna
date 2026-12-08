import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_165891, Art_e02685 } from '../../ui/art';

export default function EntryResetScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s20}><V style={s.s1}><Press style={s.s0} onPress={back('entry-signin')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press></V><V style={s.s4}><T style={s.s2}>{"Set a new password"}</T><T style={s.s3}>{"For aarti.kulkarni@gmail.com"}</T></V><V style={s.s15}><V style={s.s7}><T style={s.s5}>{"New password"}</T><Field style={s.s6} defaultValue={"steadyclimb27"} secureTextEntry /></V><V style={s.s7}><T style={s.s5}>{"Confirm new password"}</T><Field style={s.s8} defaultValue={"steadyclim"} secureTextEntry /></V><V style={s.s14} accessibilityLabel={"Password rules"}><V style={s.s12}><V style={s.s9}><Art_165891 /></V><T style={s.s10}>{"At least 8 characters"}</T><T style={s.s11}>{"· done"}</T></V><V style={s.s12}><V style={s.s9}><Art_165891 /></V><T style={s.s10}>{"Includes a number"}</T><T style={s.s11}>{"· done"}</T></V><V style={s.s12}><V style={s.s13} /><T style={s.s10}>{"Both passwords match"}</T><T style={s.s11}>{"· not yet"}</T></V></V></V><V style={s.s16} /><V style={s.s19}><Press style={s.s17} onPress={go('entry-signin')}><T style={s.s18}>{"Save and sign in"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { paddingTop: 10, paddingRight: 8, paddingLeft: 8 },
  s2: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, letterSpacing: -0.52 },
  s3: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, marginTop: 6 },
  s4: { paddingTop: 8, paddingRight: 24, paddingLeft: 24 },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s6: { height: 52, paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s7: { gap: 6 },
  s8: { height: 52, paddingHorizontal: 14, borderWidth: 2, borderColor: c.pri, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s9: { width: 20, height: 20, borderRadius: 999, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, flexShrink: 1 },
  s12: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s13: { width: 20, height: 20, borderRadius: 999, borderWidth: 2, borderColor: c.faint },
  s14: { gap: 8 },
  s15: { paddingTop: 24, paddingRight: 20, paddingLeft: 20, gap: 18 },
  s16: { flex: 1 },
  s17: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s19: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20 },
  s20: { backgroundColor: c.bg, flex: 1 },
}));
