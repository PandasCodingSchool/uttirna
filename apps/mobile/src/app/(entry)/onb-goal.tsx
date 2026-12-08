import { useState } from 'react';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_37d227 } from '../../ui/art';

export default function OnbGoalScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(1);
  const [g1, set_g1] = useState<number[]>([0, 1, 2, 3, 4, 5]);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s34}><V style={s.s7}><Press style={s.s0} onPress={back('onb-year')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s5} accessibilityLabel={"Step 3 of 4"}><V style={s.s1} /><V style={s.s2} /><V style={s.s3} /><V style={s.s4} /></V><T style={s.s6}>{"3 of 4"}</T></V><V style={s.s10}><T style={s.s8}>{"How much can you study each week?"}</T><T style={s.s9}>{"Pick what you can keep up on a busy week. You can change it any time."}</T></V><V style={s.s19} accessibilityLabel={"Weekly goal"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s15} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s13}><V><T style={s.s11}>{"Light · 7 h a week"}</T></V><V><T style={s.s12}>{"About 1 hour a day, fits a full-time job"}</T></V></V><V style={s.s14} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(0)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s13}><V><T style={s.s16}>{"Light · 7 h a week"}</T></V><V><T style={s.s17}>{"About 1 hour a day, fits a full-time job"}</T></V></V><V style={s.s14} /></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s15} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s13}><V><T style={s.s11}>{"Steady · 14 h a week"}</T></V><V><T style={s.s12}>{"About 2 hours a day"}</T></V></V><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(1)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s13}><V><T style={s.s16}>{"Steady · 14 h a week"}</T></V><V><T style={s.s17}>{"About 2 hours a day"}</T></V></V></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s15} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s13}><V><T style={s.s11}>{"Full-time · 35 h a week"}</T></V><V><T style={s.s12}>{"About 5 hours a day"}</T></V></V><V style={s.s14} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(2)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s13}><V><T style={s.s16}>{"Full-time · 35 h a week"}</T></V><V><T style={s.s17}>{"About 5 hours a day"}</T></V></V><V style={s.s14} /></Press>)}</V><V style={s.s30}><T style={s.s20}>{"Study days"}</T><T style={s.s21}>{"One rest day keeps the streak honest. Rest days never break it."}</T><V style={s.s28} accessibilityLabel={"Study days"}><V style={s.s26}>{g1.includes(0) ? (<Press onPress={() => set_g1((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s22} accessibilityLabel={"Monday"} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s23}>{"M"}</T></Press>) : (<Press onPress={() => set_g1((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s24} accessibilityLabel={"Monday"} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s25}>{"M"}</T></Press>)}</V><V style={s.s26}>{g1.includes(1) ? (<Press onPress={() => set_g1((v) => (v.includes(1) ? v.filter((x) => x !== 1) : [...v, 1]))} style={s.s22} accessibilityLabel={"Tuesday"} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s23}>{"T"}</T></Press>) : (<Press onPress={() => set_g1((v) => (v.includes(1) ? v.filter((x) => x !== 1) : [...v, 1]))} style={s.s24} accessibilityLabel={"Tuesday"} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s25}>{"T"}</T></Press>)}</V><V style={s.s26}>{g1.includes(2) ? (<Press onPress={() => set_g1((v) => (v.includes(2) ? v.filter((x) => x !== 2) : [...v, 2]))} style={s.s22} accessibilityLabel={"Wednesday"} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s23}>{"W"}</T></Press>) : (<Press onPress={() => set_g1((v) => (v.includes(2) ? v.filter((x) => x !== 2) : [...v, 2]))} style={s.s24} accessibilityLabel={"Wednesday"} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s25}>{"W"}</T></Press>)}</V><V style={s.s26}>{g1.includes(3) ? (<Press onPress={() => set_g1((v) => (v.includes(3) ? v.filter((x) => x !== 3) : [...v, 3]))} style={s.s22} accessibilityLabel={"Thursday"} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s23}>{"T"}</T></Press>) : (<Press onPress={() => set_g1((v) => (v.includes(3) ? v.filter((x) => x !== 3) : [...v, 3]))} style={s.s24} accessibilityLabel={"Thursday"} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s25}>{"T"}</T></Press>)}</V><V style={s.s26}>{g1.includes(4) ? (<Press onPress={() => set_g1((v) => (v.includes(4) ? v.filter((x) => x !== 4) : [...v, 4]))} style={s.s22} accessibilityLabel={"Friday"} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s23}>{"F"}</T></Press>) : (<Press onPress={() => set_g1((v) => (v.includes(4) ? v.filter((x) => x !== 4) : [...v, 4]))} style={s.s24} accessibilityLabel={"Friday"} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s25}>{"F"}</T></Press>)}</V><V style={s.s26}>{g1.includes(5) ? (<Press onPress={() => set_g1((v) => (v.includes(5) ? v.filter((x) => x !== 5) : [...v, 5]))} style={s.s22} accessibilityLabel={"Saturday"} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s23}>{"S"}</T></Press>) : (<Press onPress={() => set_g1((v) => (v.includes(5) ? v.filter((x) => x !== 5) : [...v, 5]))} style={s.s24} accessibilityLabel={"Saturday"} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s25}>{"S"}</T></Press>)}</V><V style={s.s26}>{g1.includes(6) ? (<Press onPress={() => set_g1((v) => (v.includes(6) ? v.filter((x) => x !== 6) : [...v, 6]))} style={s.s22} accessibilityLabel={"Sunday, rest day"} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s23}>{"S"}</T></Press>) : (<Press onPress={() => set_g1((v) => (v.includes(6) ? v.filter((x) => x !== 6) : [...v, 6]))} style={s.s24} accessibilityLabel={"Sunday, rest day"} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s25}>{"S"}</T></Press>)}</V></V><T style={s.s29}>{"6 days · about 2 h 20 min a day · Sunday off"}</T></V><V style={s.s13} /><V style={s.s33}><Press style={s.s31} onPress={go('onb-language')}><T style={s.s32}>{"Continue"}</T></Press></V></V>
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
