import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_5cdc74, Art_a792db, Art_eb74dd, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function PlannerTodayScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.s47}><V style={s.s3}><T style={s.s0}>{"Planner"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s8} contentContainerStyle={s.s9}><Press style={s.s4} onPress={go('planner-today')}><T style={s.s5}>{"Today"}</T></Press><Press style={s.s6} onPress={go('planner-myplan')}><T style={s.s7}>{"My plan"}</T></Press><Press style={s.s6} onPress={go('planner-progress')}><T style={s.s7}>{"Progress"}</T></Press><Press style={s.s6} onPress={go('planner-syllabus')}><T style={s.s7}>{"Syllabus"}</T></Press><Press style={s.s6} onPress={go('planner-revision')}><T style={s.s7}>{"Revision"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s41} contentContainerStyle={s.s42}><V style={s.s21}><V style={s.s19}><Press style={s.s13} accessibilityLabel={"M 7 Dec "}><T style={s.s10}>{"M"}</T><T style={s.s11}>{"7"}</T><V style={s.s12} /></Press></V><V style={s.s19}><Press style={s.s17} accessibilityLabel={"T 8 Dec today"}><T style={s.s14}>{"T"}</T><T style={s.s15}>{"8"}</T><V style={s.s16} /></Press></V><V style={s.s19}><Press style={s.s13} accessibilityLabel={"W 9 Dec "}><T style={s.s10}>{"W"}</T><T style={s.s11}>{"9"}</T><V style={s.s16} /></Press></V><V style={s.s19}><Press style={s.s13} accessibilityLabel={"T 10 Dec "}><T style={s.s10}>{"T"}</T><T style={s.s11}>{"10"}</T><V style={s.s16} /></Press></V><V style={s.s19}><Press style={s.s13} accessibilityLabel={"F 11 Dec "}><T style={s.s10}>{"F"}</T><T style={s.s11}>{"11"}</T><V style={s.s16} /></Press></V><V style={s.s19}><Press style={s.s13} accessibilityLabel={"S 12 Dec "}><T style={s.s10}>{"S"}</T><T style={s.s11}>{"12"}</T><V style={s.s16} /></Press></V><V style={s.s19}><Press style={s.s13} accessibilityLabel={"S 13 Dec "}><T style={s.s10}>{"S"}</T><T style={s.s11}>{"13"}</T><T style={s.s18}>{"rest"}</T></Press></V></V><V style={s.s26}><Art_eb74dd /><T style={s.s22}><T style={s.s23}>{"1 topic from Monday"}</T>{" slipped. Catch up in 20 min?"}</T><Press style={s.s24} onPress={go('planner-catchup')}><T style={s.s25}>{"Catch up"}</T></Press></V><V><V style={s.s29}><T style={s.s27}>{"Tuesday 8 Dec"}</T><T style={s.s28}>{"2 h 10 min planned"}</T></V><V style={s.s34}><V style={s.s30} accessibilityLabel={"Done"}><Art_a792db /></V><V style={s.s33}><T style={s.s31}>{"Polity · 30 min"}</T><T style={s.s32}>{"Parliament — 25 PYQs"}</T></V></V><V style={s.s34}><V style={s.s35} accessibilityLabel={"Not done"} /><V style={s.s33}><T style={s.s31}>{"Economy · 45 min"}</T><T style={s.s36}>{"Inflation & monetary policy — read + 15 PYQs"}</T></V><Press style={s.s37} onPress={go('practice-question')}><T style={s.s38}>{"Practise"}</T></Press></V><V style={s.s34}><V style={s.s35} accessibilityLabel={"Not done"} /><V style={s.s33}><T style={s.s31}>{"CSAT · 25 min"}</T><T style={s.s36}>{"Reading comprehension — 2 passages"}</T></V><Press style={s.s39} onPress={go('practice-question')}><T style={s.s40}>{"Practise"}</T></Press></V><V style={s.s34}><V style={s.s35} accessibilityLabel={"Not done"} /><V style={s.s33}><T style={s.s31}>{"Revision · 30 min"}</T><T style={s.s36}>{"18 questions due"}</T></V><Press style={s.s39} onPress={go('srs-session')}><T style={s.s40}>{"Practise"}</T></Press></V></V></ScrollView><V style={s.s46}><Press style={s.s43} onPress={go('planner-focus')}><Art_5cdc74 color={c.ink} /><T style={s.s36}>{"25-min focus"}</T></Press><V style={s.s44}><T style={s.s45}>{"Skip to tomorrow"}</T></V></V><TabBar active="planner" /></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48, flex: 1 },
  s1: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s2: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s3: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: c.pri },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  s6: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut },
  s8: { flexShrink: 0, borderBottomWidth: 1, borderBottomColor: c.ln, flexGrow: 0 },
  s9: { gap: 18, paddingHorizontal: 20, flexDirection: 'row' },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 11, color: c.ink, textAlign: 'center', opacity: 0.8 },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink, textAlign: 'center' },
  s12: { width: 6, height: 6, borderRadius: 999, backgroundColor: c.amb },
  s13: { height: 66, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 2, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 11, color: c.onPri, textAlign: 'center', opacity: 0.8 },
  s15: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri, textAlign: 'center' },
  s16: { height: 12 },
  s17: { height: 66, borderRadius: 14, backgroundColor: c.pri, gap: 2, alignItems: 'center', justifyContent: 'center' },
  s18: { fontFamily: 'Manrope_700Bold', fontSize: 9, color: c.mut, textAlign: 'center' },
  s19: { flex: 1, minWidth: 0 },
  s20: { flexDirection: 'row', gap: 5 },
  s21: { gap: 5, flexDirection: 'row' },
  s22: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flex: 1 },
  s23: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 20 },
  s24: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s25: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk, lineHeight: 20 },
  s26: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s27: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink, flexShrink: 1 },
  s28: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s29: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s30: { width: 22, height: 22, borderRadius: 6, backgroundColor: c.pri, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s31: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut },
  s32: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.mut, textDecorationLine: 'line-through' },
  s33: { flex: 1, minWidth: 0, flexShrink: 1 },
  s34: { gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s35: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: c.faint, flexShrink: 0 },
  s36: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s37: { height: 40, paddingHorizontal: 12, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s38: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.onPri },
  s39: { height: 40, paddingHorizontal: 12, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s40: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  s41: { flex: 1, minHeight: 0 },
  s42: { paddingVertical: 12, paddingHorizontal: 16, gap: 12, flexGrow: 1 },
  s43: { flex: 1, height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s44: { height: 48, paddingHorizontal: 16, borderRadius: 14, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s45: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.priInk },
  s46: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s47: { backgroundColor: c.bg, flex: 1 },
}));
