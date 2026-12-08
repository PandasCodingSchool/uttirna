import { useState } from 'react';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_37d227 } from '../../ui/art';

export default function OnbLanguageScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s40}><V style={s.s7}><Press style={s.s0} onPress={back('onb-goal')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s5} accessibilityLabel={"Step 4 of 4"}><V style={s.s1} /><V style={s.s2} /><V style={s.s3} /><V style={s.s4} /></V><T style={s.s6}>{"4 of 4"}</T></V><V style={s.s10}><T style={s.s8}>{"Add a second language?"}</T><T style={s.s9}>{"English stays your main language. The second one is a tap away on every question and solution."}</T></V><V style={s.s27} accessibilityLabel={"Second language"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s16} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s11}><T style={s.s12}>{"अ"}</T></V><V style={s.s15}><V><T style={s.s13}>{"हिंदी"}</T></V><V><T style={s.s14}>{"Hindi · all UPSC PYQs available"}</T></V></V><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(0)} style={s.s20} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s17}><T style={s.s18}>{"अ"}</T></V><V style={s.s15}><V><T style={s.s13}>{"हिंदी"}</T></V><V><T style={s.s19}>{"Hindi · all UPSC PYQs available"}</T></V></V></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s16} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s11}><T style={s.s12}>{"म"}</T></V><V style={s.s15}><V><T style={s.s13}>{"मराठी"}</T></V><V><T style={s.s14}>{"Marathi · best for MPSC"}</T></V></V><V style={s.s21} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(1)} style={s.s20} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s17}><T style={s.s18}>{"म"}</T></V><V style={s.s15}><V><T style={s.s13}>{"मराठी"}</T></V><V><T style={s.s19}>{"Marathi · best for MPSC"}</T></V></V><V style={s.s21} /></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s16} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s11}><T style={s.s22}>{"Aa"}</T></V><T style={s.s23}>{"English only"}</T><V style={s.s21} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(2)} style={s.s26} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s17}><T style={s.s24}>{"Aa"}</T></V><T style={s.s25}>{"English only"}</T><V style={s.s21} /></Press>)}</V><V style={s.s36} accessibilityLabel={"Preview"}><V style={s.s34}><T style={s.s28}>{"Preview"}</T><V style={s.s33}><V style={s.s29}><T style={s.s30}>{"EN"}</T></V><V style={s.s31}><T style={s.s32}>{"हिं"}</T></V></V></V><T style={s.s35}>{"ऊपर दिए गए कथनों में से कौन-से सही हैं?"}</T></V><V style={s.s15} /><V style={s.s39}><Press style={s.s37} onPress={go('home')}><T style={s.s38}>{"Build my first week"}</T></Press></V></V>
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
