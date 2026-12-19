import { makeStyles, useTheme } from '../../theme';
import type { Language } from '../../api/questions';
import { useGuest } from '../../auth/guest';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_37d227 } from '../../ui/art';

const CHOICES: Language[] = ['en', 'hi', 'mr'];

export default function GuestLanguageScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { language, setLanguage, start } = useGuest();
  const g0 = CHOICES.indexOf(language);
  const set_g0 = (i: number) => setLanguage(CHOICES[i]);
  const begin = () => {
    start();
    go('guest-question')();
  };
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s31}><V style={s.s3}><Press style={s.s0} onPress={back('entry-auth')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s1}><T style={s.s2}>{"Guest · no account"}</T></V></V><V style={s.s6}><T style={s.s4}>{"Try 5 real PYQs"}</T><T style={s.s5}>{"Untimed, with full solutions. First, which language should questions appear in?"}</T></V><V style={s.s26} accessibilityLabel={"Question language"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s13} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s7}><T style={s.s8}>{"Aa"}</T></V><V style={s.s11}><V><T style={s.s9}>{"English"}</T></V><V><T style={s.s10}>{"Which of the statements given above…"}</T></V></V><V style={s.s12} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(0)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s14}><T style={s.s15}>{"Aa"}</T></V><V style={s.s11}><V><T style={s.s16}>{"English"}</T></V><V><T style={s.s17}>{"Which of the statements given above…"}</T></V></V><V style={s.s12} /></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s13} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s7}><T style={s.s19}>{"अ"}</T></V><V style={s.s11}><V><T style={s.s20}>{"हिंदी"}</T></V><V><T style={s.s10}>{"Hindi · "}<T style={s.s21}>{"ऊपर दिए गए कथनों में…"}</T></T></V></V><V style={s.s12} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(1)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s14}><T style={s.s22}>{"अ"}</T></V><V style={s.s11}><V><T style={s.s20}>{"हिंदी"}</T></V><V><T style={s.s17}>{"Hindi · "}<T style={s.s23}>{"ऊपर दिए गए कथनों में…"}</T></T></V></V><V style={s.s12} /></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s13} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s7}><T style={s.s19}>{"म"}</T></V><V style={s.s11}><V><T style={s.s20}>{"मराठी"}</T></V><V><T style={s.s10}>{"Marathi · "}<T style={s.s21}>{"वरीलपैकी कोणती विधाने…"}</T></T></V></V><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(2)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s14}><T style={s.s24}>{"म"}</T></V><V style={s.s11}><V><T style={s.s25}>{"मराठी"}</T></V><V><T style={s.s17}>{"Marathi · "}<T style={s.s23}>{"वरीलपैकी कोणती विधाने…"}</T></T></V></V></Press>)}</V><T style={s.s27}>{"You can switch to English on any question with one tap."}</T><V style={s.s11} /><V style={s.s30}><Press style={s.s28} onPress={begin}><T style={s.s29}>{"Start practice"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { marginRight: 12, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 1 },
  s2: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ambInk },
  s3: { paddingTop: 10, paddingRight: 8, paddingLeft: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, lineHeight: 31, letterSpacing: -0.52 },
  s5: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, marginTop: 8 },
  s6: { paddingTop: 8, paddingRight: 24, paddingLeft: 24 },
  s7: { width: 44, height: 44, borderRadius: 12, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s8: { fontFamily: 'Manrope_700Bold', fontSize: 20, color: c.priInk },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 19, color: c.ink, lineHeight: 25 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s11: { flex: 1 },
  s12: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, borderColor: c.faint },
  s13: { minHeight: 72, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, gap: 14, flexDirection: 'row', alignItems: 'center' },
  s14: { width: 44, height: 44, borderRadius: 12, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  s15: { fontFamily: 'Manrope_800ExtraBold', fontSize: 18, color: c.ink },
  s16: { fontFamily: 'Manrope_700Bold', fontSize: 17, color: c.ink },
  s17: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s18: { minHeight: 72, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 14, flexDirection: 'row', alignItems: 'center' },
  s19: { fontFamily: 'Mukta_700Bold', fontSize: 20, color: c.priInk },
  s20: { fontFamily: 'Mukta_700Bold', fontSize: 19, color: c.ink, lineHeight: 25 },
  s21: { fontFamily: 'Mukta_400Regular', fontSize: 14, color: c.ink2 },
  s22: { fontFamily: 'Mukta_700Bold', fontSize: 20, color: c.ink },
  s23: { fontFamily: 'Mukta_400Regular', fontSize: 14, color: c.mut },
  s24: { fontFamily: 'Mukta_700Bold', fontSize: 18, color: c.ink },
  s25: { fontFamily: 'Mukta_700Bold', fontSize: 17, color: c.ink },
  s26: { paddingTop: 24, paddingRight: 20, paddingLeft: 20, gap: 10 },
  s27: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, lineHeight: 20, marginTop: 14, marginRight: 24, marginLeft: 24 },
  s28: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s29: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s30: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20 },
  s31: { backgroundColor: c.bg, flex: 1 },
}));
