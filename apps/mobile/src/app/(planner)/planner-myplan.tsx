import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_2edfe6, Art_3f82ea, Art_80debf, Art_c53c65, Art_cd814e, Art_f524ca, Art_f6287a, Art_ff5d78 } from '../../ui/art';

export default function PlannerMyplanScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.s45}><V style={s.s3}><T style={s.s0}>{"Planner"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s8} contentContainerStyle={s.s9}><Press style={s.s4} onPress={go('planner-today')}><T style={s.s5}>{"Today"}</T></Press><Press style={s.s6} onPress={go('planner-myplan')}><T style={s.s7}>{"My plan"}</T></Press><Press style={s.s4} onPress={go('planner-progress')}><T style={s.s5}>{"Progress"}</T></Press><Press style={s.s4} onPress={go('planner-syllabus')}><T style={s.s5}>{"Syllabus"}</T></Press><Press style={s.s4} onPress={go('planner-revision')}><T style={s.s5}>{"Revision"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s43} contentContainerStyle={s.s44}><V style={s.s16}><V style={s.s12}><T style={s.s10}>{"Prelims 2027 · 166 days"}</T><T style={s.s11}>{"Day 2"}</T></V><V style={s.s14} accessibilityLabel={"4% complete"}><V style={s.s13} /></V><T style={s.s15}>{"2 h a day · 6 days a week · Sat mock · Sun rest · last 3 weeks revision"}</T></V><V style={s.s21}><V style={s.s19}><V style={s.s18}><Art_f6287a color={c.ink} /><T style={s.s17}>{"Share"}</T></V></V><V style={s.s19}><V style={s.s18}><Art_c53c65 color={c.ink} /><T style={s.s17}>{"PDF"}</T></V></V><V style={s.s19}><V style={s.s18}><Art_3f82ea color={c.ink} /><T style={s.s17}>{"Calendar"}</T></V></V><V style={s.s19}><V style={s.s18}><Art_2edfe6 color={c.ink} /><T style={s.s17}>{"Edit"}</T></V></V></V><V style={s.s24}><T style={s.s22}>{"Subjects"}</T><T style={s.s23}>{"days done / planned"}</T></V><V style={s.s33}><V style={s.s29}><T style={s.s25} numberOfLines={1}>{"Economy"}</T></V><V style={s.s30}><V style={s.s27}><V style={s.s26} /></V></V><V style={s.s31}><T style={s.s28}>{"1/22"}</T></V></V><V style={s.s33}><V style={s.s29}><T style={s.s25} numberOfLines={1}>{"Polity"}</T></V><V style={s.s30}><V style={s.s27}><V style={s.s26} /></V></V><V style={s.s31}><T style={s.s28}>{"1/20"}</T></V></V><V style={s.s33}><V style={s.s29}><T style={s.s25} numberOfLines={1}>{"History"}</T></V><V style={s.s30}><V style={s.s27}><V style={s.s34} /></V></V><V style={s.s31}><T style={s.s28}>{"0/24"}</T></V></V><V style={s.s24}><T style={s.s22}>{"This week"}</T><V /></V><V><V style={s.s38}><V style={s.s35} accessibilityLabel={"Right"}><Art_80debf /></V><V style={s.s36}><T style={s.s23}>{"Mon 7"}</T></V><T style={s.s37}>{"Polity · Parliament"}</T></V><V style={s.s38}><V style={s.s39} /><V style={s.s36}><T style={s.s23}>{"Tue 8"}</T></V><T style={s.s40}>{"Economy · Inflation, CSAT"}</T></V><V style={s.s38}><V style={s.s41} /><V style={s.s36}><T style={s.s23}>{"Wed 9"}</T></V><T style={s.s37}>{"History · Harappan civilisation"}</T></V><V style={s.s38}><V style={s.s41} /><V style={s.s36}><T style={s.s23}>{"Thu 10"}</T></V><T style={s.s37}>{"Economy · Banking"}</T></V><V style={s.s38}><V style={s.s42}><Art_cd814e /></V><V style={s.s36}><T style={s.s23}>{"Sun 13"}</T></V><T style={s.s37}>{"Rest day"}</T></V></V></ScrollView><TabBar active="planner" /></V>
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
  s10: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink, flexShrink: 1 },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, flexShrink: 1 },
  s12: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s13: { width: '4%', height: 8, backgroundColor: c.pri, borderRadius: 8 },
  s14: { height: 8, backgroundColor: c.sf2, borderRadius: 8, overflow: 'hidden', flexShrink: 0 },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s16: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink },
  s18: { height: 66, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, gap: 4, alignItems: 'center', justifyContent: 'center' },
  s19: { flex: 1, minWidth: 0 },
  s20: { flexDirection: 'row', gap: 8 },
  s21: { gap: 8, flexDirection: 'row' },
  s22: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink, flexShrink: 1 },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s24: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s25: { fontFamily: 'Manrope_600SemiBold', fontSize: 14, color: c.ink },
  s26: { width: '5%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s27: { height: 10, backgroundColor: c.sf2, borderRadius: 10, overflow: 'hidden', flexShrink: 0 },
  s28: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink, textAlign: 'right' },
  s29: { width: 104, justifyContent: 'center' },
  s30: { flex: 1, minWidth: 0, justifyContent: 'center' },
  s31: { width: 52, justifyContent: 'center' },
  s32: { flexDirection: 'row', gap: 10 },
  s33: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s34: { width: '0%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s35: { width: 20, height: 20, borderRadius: 999, backgroundColor: c.okT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s36: { width: 74 },
  s37: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, flex: 1 },
  s38: { gap: 12, minHeight: 44, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s39: { width: 20, height: 20, borderRadius: 999, borderWidth: 2, borderColor: c.pri },
  s40: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink, flex: 1 },
  s41: { width: 20, height: 20, borderRadius: 999, borderWidth: 2, borderColor: c.faint },
  s42: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
  s43: { flex: 1, minHeight: 0 },
  s44: { paddingVertical: 12, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s45: { backgroundColor: c.bg, flex: 1 },
}));
