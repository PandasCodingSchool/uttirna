import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_a086fc } from '../../ui/art';

export default function PlannerCreate3Screen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  const [g1, set_g1] = useState(1);
  const [g2, set_g2] = useState(1);
  const [g3, set_g3] = useState<number[]>([0, 1, 2]);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s27}><V style={s.s4}><Press style={s.s0} onPress={back('planner-create-2')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Create a plan"}</T><T style={s.s2} numberOfLines={1}>{"Step 3 of 3"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s22} contentContainerStyle={s.s23}><V style={s.s9}><V style={s.s8} accessibilityLabel={"Step 3 of 3"}><V style={s.s5} /><V style={s.s6} /><V style={s.s7} /></V></V><V><T style={s.s10}>{"Mock test day"}</T><V style={s.s15}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Sat"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Sat"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Sun"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Sun"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"None"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"None"}</T></Press>)}</V></V><V><T style={s.s10}>{"Rest day"}</T><V style={s.s15}>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Sat"}</T></Press>) : (<Press onPress={() => set_g1(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Sat"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Sun"}</T></Press>) : (<Press onPress={() => set_g1(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Sun"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"None"}</T></Press>) : (<Press onPress={() => set_g1(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"None"}</T></Press>)}</V></V><V><T style={s.s10}>{"Final revision period"}</T><V style={s.s15}>{g2 === 0 ? (<Press onPress={() => set_g2(0)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"2 weeks"}</T></Press>) : (<Press onPress={() => set_g2(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"2 weeks"}</T></Press>)}{g2 === 1 ? (<Press onPress={() => set_g2(1)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"3 weeks"}</T></Press>) : (<Press onPress={() => set_g2(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"3 weeks"}</T></Press>)}{g2 === 2 ? (<Press onPress={() => set_g2(2)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"4 weeks"}</T></Press>) : (<Press onPress={() => set_g2(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"4 weeks"}</T></Press>)}</V></V><V><T style={s.s10}>{"Daily blocks"}</T><V style={s.s19}>{g3.includes(0) ? (<Press onPress={() => set_g3((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s16} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s17}>{"Morning 6–7 am"}</T></Press>) : (<Press onPress={() => set_g3((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s18} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Morning 6–7 am"}</T></Press>)}{g3.includes(1) ? (<Press onPress={() => set_g3((v) => (v.includes(1) ? v.filter((x) => x !== 1) : [...v, 1]))} style={s.s16} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s17}>{"Commute"}</T></Press>) : (<Press onPress={() => set_g3((v) => (v.includes(1) ? v.filter((x) => x !== 1) : [...v, 1]))} style={s.s18} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Commute"}</T></Press>)}{g3.includes(2) ? (<Press onPress={() => set_g3((v) => (v.includes(2) ? v.filter((x) => x !== 2) : [...v, 2]))} style={s.s16} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s17}>{"Night 9–10 pm"}</T></Press>) : (<Press onPress={() => set_g3((v) => (v.includes(2) ? v.filter((x) => x !== 2) : [...v, 2]))} style={s.s18} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Night 9–10 pm"}</T></Press>)}{g3.includes(3) ? (<Press onPress={() => set_g3((v) => (v.includes(3) ? v.filter((x) => x !== 3) : [...v, 3]))} style={s.s16} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s17}>{"Lunch break"}</T></Press>) : (<Press onPress={() => set_g3((v) => (v.includes(3) ? v.filter((x) => x !== 3) : [...v, 3]))} style={s.s18} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Lunch break"}</T></Press>)}</V></V><V style={s.s21}><Art_a086fc /><T style={s.s20}>{"Free plans cover 7 days at a time. Pro plans run to your exam date."}</T></V></ScrollView><V style={s.s26}><Press style={s.s24} onPress={go('planner-myplan')}><T style={s.s25}>{"Create my plan"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { flex: 1, height: 6, borderRadius: 3, backgroundColor: c.pri },
  s6: { flex: 1, height: 12, borderRadius: 3, backgroundColor: c.pri },
  s7: { flex: 1, height: 18, borderRadius: 3, backgroundColor: c.pri },
  s8: { gap: 4, flex: 1, height: 18, flexDirection: 'row', alignItems: 'flex-end' },
  s9: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s10: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, marginBottom: 8 },
  s11: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s13: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s15: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s16: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s18: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s19: { gap: 8, flexWrap: 'wrap', flexDirection: 'row' },
  s20: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flex: 1 },
  s21: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s22: { flex: 1, minHeight: 0 },
  s23: { paddingVertical: 8, paddingHorizontal: 20, gap: 18, flexGrow: 1 },
  s24: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s25: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s26: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s27: { backgroundColor: c.bg, flex: 1 },
}));
