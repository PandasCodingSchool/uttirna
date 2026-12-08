import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_5005c9, Art_e02685 } from '../../ui/art';

export default function PlannerCreate1Screen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  const [g1, set_g1] = useState(1);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s31}><V style={s.s4}><Press style={s.s0} onPress={back('planner-myplan')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Create a plan"}</T><T style={s.s2} numberOfLines={1}>{"Step 1 of 3"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s26} contentContainerStyle={s.s27}><V style={s.s9}><V style={s.s8} accessibilityLabel={"Step 1 of 3"}><V style={s.s5} /><V style={s.s6} /><V style={s.s7} /></V></V><V style={s.s13}><T style={s.s10}>{"Exam and stage"}</T><Press style={s.s12}><T style={s.s11}>{"UPSC CSE · Prelims 2027"}</T><Art_5005c9 /></Press></V><V><T style={s.s14}>{"Plan by"}</T><V style={s.s19}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s16}>{"Exam date"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s17} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s18}>{"Exam date"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s16}>{"Number of days"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s17} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s18}>{"Number of days"}</T></Press>)}</V></V><V style={s.s13}><T style={s.s10}>{"Exam date"}</T><Field style={s.s20} defaultValue={"Sun, 23 May 2027"} /><V style={s.s21}><T style={s.s22}>{"We’ll update this when UPSC publishes its calendar."}</T></V></V><V><T style={s.s14}>{"Hours per day"}</T><V style={s.s19}>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s16}>{"1"}</T></Press>) : (<Press onPress={() => set_g1(0)} style={s.s17} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s18}>{"1"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s16}>{"2"}</T></Press>) : (<Press onPress={() => set_g1(1)} style={s.s17} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s18}>{"2"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s16}>{"3"}</T></Press>) : (<Press onPress={() => set_g1(2)} style={s.s17} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s18}>{"3"}</T></Press>)}{g1 === 3 ? (<Press onPress={() => set_g1(3)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s16}>{"4"}</T></Press>) : (<Press onPress={() => set_g1(3)} style={s.s17} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s18}>{"4"}</T></Press>)}{g1 === 4 ? (<Press onPress={() => set_g1(4)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s16}>{"6+"}</T></Press>) : (<Press onPress={() => set_g1(4)} style={s.s17} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s18}>{"6+"}</T></Press>)}</V></V><V style={s.s25}><T style={s.s23}><T style={s.s24}>{"166 days"}</T>{" · about "}<T style={s.s24}>{"284 hours"}</T>{" on 6 days a week"}</T></V></ScrollView><V style={s.s30}><Press style={s.s28} onPress={go('planner-create-2')}><T style={s.s29}>{"Next: subjects"}</T></Press></V></V>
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
  s6: { flex: 1, height: 12, borderRadius: 3, backgroundColor: c.ln },
  s7: { flex: 1, height: 18, borderRadius: 3, backgroundColor: c.ln },
  s8: { gap: 4, flex: 1, height: 18, flexDirection: 'row', alignItems: 'flex-end' },
  s9: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s10: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s12: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s13: { gap: 6 },
  s14: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, marginBottom: 8 },
  s15: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s17: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s19: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s20: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s21: { gap: 6, flexDirection: 'row', alignItems: 'center' },
  s22: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 21 },
  s24: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 21 },
  s25: { backgroundColor: c.mist, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s26: { flex: 1, minHeight: 0 },
  s27: { paddingVertical: 8, paddingHorizontal: 20, gap: 18, flexGrow: 1 },
  s28: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s29: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s30: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s31: { backgroundColor: c.bg, flex: 1 },
}));
