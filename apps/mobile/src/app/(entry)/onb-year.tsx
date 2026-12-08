import { useState } from 'react';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_71aef6, Art_f3b6e9 } from '../../ui/art';

export default function OnbYearScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s27}><V style={s.s7}><Press style={s.s0} onPress={back('onb-exam')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s5} accessibilityLabel={"Step 2 of 4"}><V style={s.s1} /><V style={s.s2} /><V style={s.s3} /><V style={s.s4} /></V><T style={s.s6}>{"2 of 4"}</T></V><V style={s.s10}><T style={s.s8}>{"Which year are you attempting UPSC Prelims?"}</T><T style={s.s9}>{"We use this to pace your plan and count down the days."}</T></V><V style={s.s20} accessibilityLabel={"Attempt year"}><V style={s.s19}><V style={s.s18}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s14} accessibilityRole="radio" accessibilityState={{ checked: true }}><T style={s.s11}>{"2027"}</T><T style={s.s12}>{"about 24 weeks away"}</T><V style={s.s13}><Art_71aef6 /></V></Press>) : (<Press onPress={() => set_g0(0)} style={s.s16} accessibilityRole="radio" accessibilityState={{ checked: false }}><T style={s.s11}>{"2027"}</T><T style={s.s15}>{"about 24 weeks away"}</T></Press>)}</V><V style={s.s18}>{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s14} accessibilityRole="radio" accessibilityState={{ checked: true }}><T style={s.s11}>{"2028"}</T><T style={s.s12}>{"a longer runway"}</T><V style={s.s13}><Art_71aef6 /></V></Press>) : (<Press onPress={() => set_g0(1)} style={s.s16} accessibilityRole="radio" accessibilityState={{ checked: false }}><T style={s.s11}>{"2028"}</T><T style={s.s15}>{"a longer runway"}</T></Press>)}</V></V><V style={s.s19}><V style={s.s18}>{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s14} accessibilityRole="radio" accessibilityState={{ checked: true }}><T style={s.s11}>{"2029"}</T><T style={s.s12}>{"starting early"}</T><V style={s.s13}><Art_71aef6 /></V></Press>) : (<Press onPress={() => set_g0(2)} style={s.s16} accessibilityRole="radio" accessibilityState={{ checked: false }}><T style={s.s11}>{"2029"}</T><T style={s.s15}>{"starting early"}</T></Press>)}</V><V style={s.s18}>{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s14} accessibilityRole="radio" accessibilityState={{ checked: true }}><T style={s.s11}>{"Not sure yet"}</T><T style={s.s12}>{"decide later"}</T><V style={s.s13}><Art_71aef6 /></V></Press>) : (<Press onPress={() => set_g0(3)} style={s.s16} accessibilityRole="radio" accessibilityState={{ checked: false }}><T style={s.s17}>{"Not sure yet"}</T><T style={s.s15}>{"decide later"}</T></Press>)}</V></V></V><V style={s.s22}><Art_f3b6e9 /><T style={s.s21}>{"The date updates once UPSC publishes its calendar. Until then we plan to late May."}</T></V><V style={s.s23} /><V style={s.s26}><Press style={s.s24} onPress={go('onb-goal')}><T style={s.s25}>{"Continue"}</T></Press></V></V>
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
