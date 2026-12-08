import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_a086fc, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function PlannerProgressScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(1);
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.s45}><V style={s.s3}><T style={s.s0}>{"Planner"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s8} contentContainerStyle={s.s9}><Press style={s.s4} onPress={go('planner-today')}><T style={s.s5}>{"Today"}</T></Press><Press style={s.s4} onPress={go('planner-myplan')}><T style={s.s5}>{"My plan"}</T></Press><Press style={s.s6} onPress={go('planner-progress')}><T style={s.s7}>{"Progress"}</T></Press><Press style={s.s4} onPress={go('planner-syllabus')}><T style={s.s5}>{"Syllabus"}</T></Press><Press style={s.s4} onPress={go('planner-revision')}><T style={s.s5}>{"Revision"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s43} contentContainerStyle={s.s44}><V style={s.s14}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s10} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s11}>{"Week"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s12} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s13}>{"Week"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s10} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s11}>{"Month"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s12} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s13}>{"Month"}</T></Press>)}</V><V style={s.s19}><V style={s.s17}><V><T style={s.s15}>{"46 h"}</T><T style={s.s16}>{"studied"}</T></V></V><V style={s.s17}><V><T style={s.s15}>{"12 days"}</T><T style={s.s16}>{"current streak"}</T></V></V><V style={s.s17}><V><T style={s.s15}>{"24 of 25"}</T><T style={s.s16}>{"study days"}</T></V></V></V><V style={s.s40}><V style={s.s21}><T style={s.s20}>{"November 2026"}</T></V><V style={s.s24}><V style={s.s17}><T style={s.s22}>{"M"}</T></V><V style={s.s17}><T style={s.s22}>{"T"}</T></V><V style={s.s17}><T style={s.s22}>{"W"}</T></V><V style={s.s17}><T style={s.s22}>{"T"}</T></V><V style={s.s17}><T style={s.s22}>{"F"}</T></V><V style={s.s17}><T style={s.s22}>{"S"}</T></V><V style={s.s17}><T style={s.s22}>{"S"}</T></V></V><V style={s.s32}><V style={s.s23}><V style={s.s17}><V /></V><V style={s.s17}><V /></V><V style={s.s17}><V /></V><V style={s.s17}><V /></V><V style={s.s17}><V /></V><V style={s.s17}><V /></V><V style={s.s17}><V style={s.s25}><T style={s.s26}>{"1"}</T></V></V></V><V style={s.s23}><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"2"}</T></V></V><V style={s.s17}><V style={s.s29}><T style={s.s30}>{"3"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"4"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"5"}</T></V></V><V style={s.s17}><V style={s.s29}><T style={s.s30}>{"6"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"7"}</T></V></V><V style={s.s17}><V style={s.s25}><T style={s.s26}>{"8"}</T></V></V></V><V style={s.s23}><V style={s.s17}><V style={s.s31}><T style={s.s26}>{"9"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"10"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"11"}</T></V></V><V style={s.s17}><V style={s.s29}><T style={s.s30}>{"12"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"13"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"14"}</T></V></V><V style={s.s17}><V style={s.s25}><T style={s.s26}>{"15"}</T></V></V></V><V style={s.s23}><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"16"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"17"}</T></V></V><V style={s.s17}><V style={s.s29}><T style={s.s30}>{"18"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"19"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"20"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"21"}</T></V></V><V style={s.s17}><V style={s.s25}><T style={s.s26}>{"22"}</T></V></V></V><V style={s.s23}><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"23"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"24"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"25"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"26"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"27"}</T></V></V><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"28"}</T></V></V><V style={s.s17}><V style={s.s25}><T style={s.s26}>{"29"}</T></V></V></V><V style={s.s23}><V style={s.s17}><V style={s.s27}><T style={s.s28}>{"30"}</T></V></V><V style={s.s17}></V><V style={s.s17}></V><V style={s.s17}></V><V style={s.s17}></V><V style={s.s17}></V><V style={s.s17}></V></V></V><V style={s.s39}><V style={s.s35}><V style={s.s33} /><T style={s.s34}>{"Goal met"}</T></V><V style={s.s35}><V style={s.s36} /><T style={s.s34}>{"Partly"}</T></V><V style={s.s35}><V style={s.s37} /><T style={s.s34}>{"Missed"}</T></V><V style={s.s35}><V style={s.s38} /><T style={s.s34}>{"Rest"}</T></V></V></V><V style={s.s42}><Art_a086fc /><T style={s.s41}>{"Tip: your best days start before 8 am. Try moving Economy to your morning block."}</T></V></ScrollView><TabBar active="planner" /></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48, flex: 1 },
  s1: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s2: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s3: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  s5: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut },
  s6: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: c.pri },
  s7: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  s8: { flexShrink: 0, borderBottomWidth: 1, borderBottomColor: c.ln, flexGrow: 0 },
  s9: { gap: 18, paddingHorizontal: 20, flexDirection: 'row' },
  s10: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s12: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s14: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s15: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink, lineHeight: 22, letterSpacing: -0.2 },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s17: { flex: 1, minWidth: 0 },
  s18: { flexDirection: 'row', gap: 10 },
  s19: { gap: 10, flexDirection: 'row' },
  s20: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink, flexShrink: 1 },
  s21: { flexDirection: 'row', justifyContent: 'space-between' },
  s22: { fontFamily: 'Manrope_400Regular', fontSize: 11, color: c.mut, textAlign: 'center' },
  s23: { flexDirection: 'row', gap: 4 },
  s24: { gap: 4, flexDirection: 'row' },
  s25: { height: 38, borderRadius: 10, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  s26: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s27: { height: 38, borderRadius: 10, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s28: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.onPri },
  s29: { height: 38, borderRadius: 10, backgroundColor: c.mist, alignItems: 'center', justifyContent: 'center' },
  s30: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink },
  s31: { height: 38, borderRadius: 10, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  s32: { gap: 4 },
  s33: { width: 12, height: 12, borderRadius: 3, backgroundColor: c.pri },
  s34: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s35: { gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s36: { width: 12, height: 12, borderRadius: 3, backgroundColor: c.mist },
  s37: { width: 14, height: 14, borderRadius: 3, borderWidth: 1, borderColor: c.ln2, borderStyle: 'dashed' },
  s38: { width: 12, height: 12, borderRadius: 3, backgroundColor: c.sf2 },
  s39: { gap: 12, flexWrap: 'wrap', flexDirection: 'row' },
  s40: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s41: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flex: 1 },
  s42: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s43: { flex: 1, minHeight: 0 },
  s44: { paddingVertical: 12, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s45: { backgroundColor: c.bg, flex: 1 },
}));
