import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_505796, Art_68e8b5, Art_76f7db, Art_771fa7, Art_954c0d, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function PlannerRevisionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.s36}><V style={s.s3}><T style={s.s0}>{"Planner"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s8} contentContainerStyle={s.s9}><Press style={s.s4} onPress={go('planner-today')}><T style={s.s5}>{"Today"}</T></Press><Press style={s.s4} onPress={go('planner-myplan')}><T style={s.s5}>{"My plan"}</T></Press><Press style={s.s4} onPress={go('planner-progress')}><T style={s.s5}>{"Progress"}</T></Press><Press style={s.s4} onPress={go('planner-syllabus')}><T style={s.s5}>{"Syllabus"}</T></Press><Press style={s.s6} onPress={go('planner-revision')}><T style={s.s7}>{"Revision"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s34} contentContainerStyle={s.s35}><V style={s.s17}><V style={s.s15}><V style={s.s13}><V style={s.s11}><Art_76f7db /><T style={s.s10}>{"Strong"}</T></V><T style={s.s12}>{"History 78%"}</T><T style={s.s12}>{"Polity 71%"}</T></V></V><V style={s.s15}><V style={s.s13}><V style={s.s11}><Art_771fa7 /><T style={s.s14}>{"Needs work"}</T></V><T style={s.s12}>{"Economy 44%"}</T><T style={s.s12}>{"S&T 52%"}</T></V></V></V><V style={s.s20}><T style={s.s18}>{"Mistakes you repeat"}</T><T style={s.s19}>{"3 patterns"}</T></V><Press style={s.s25} onPress={go('mistakes')}><V style={s.s21}><Art_505796 /></V><V style={s.s24}><T style={s.s22}>{"“Only” and “all” in statements"}</T><T style={s.s23}>{"Missed 7 times"}</T></V><Art_68e8b5 /></Press><Press style={s.s25} onPress={go('mistakes')}><V style={s.s21}><Art_505796 /></V><V style={s.s24}><T style={s.s22}>{"CRR, SLR, repo and MSF"}</T><T style={s.s23}>{"Missed 5 times"}</T></V><Art_68e8b5 /></Press><Press style={s.s26} onPress={go('mistakes')}><V style={s.s21}><Art_505796 /></V><V style={s.s24}><T style={s.s22}>{"National parks vs sanctuaries"}</T><T style={s.s23}>{"Missed 4 times"}</T></V><Art_68e8b5 /></Press><V style={s.s33}><V style={s.s20}><T style={s.s27}>{"7-day revision plan"}</T><V><V style={s.s29}><Art_954c0d /><T style={s.s28}>{"Pro"}</T></V></V></V><T style={s.s30}>{"Mon Economy tools · Tue Polity statements · Wed Environment · Thu mixed 25 · Fri Economy again · Sat mock · Sun rest"}</T><Press style={s.s31} onPress={go('srs-session')}><T style={s.s32}>{"Start today’s revision"}</T></Press></V></ScrollView><TabBar active="planner" /></V>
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
  s10: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.okInk },
  s11: { gap: 4, flexDirection: 'row', alignItems: 'center' },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s13: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 4 },
  s14: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.badInk },
  s15: { flex: 1, minWidth: 0 },
  s16: { flexDirection: 'row', gap: 10 },
  s17: { gap: 10, flexDirection: 'row' },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink, flexShrink: 1 },
  s19: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s20: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s21: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.badT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s22: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s24: { flex: 1, minWidth: 0, flexShrink: 1 },
  s25: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s26: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s27: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s28: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11, color: c.ambInk, letterSpacing: 0.44 },
  s29: { gap: 4, height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: c.ambT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s30: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, lineHeight: 20 },
  s31: { height: 44, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s32: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.onPri },
  s33: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s34: { flex: 1, minHeight: 0 },
  s35: { paddingVertical: 12, paddingHorizontal: 20, gap: 10, flexGrow: 1 },
  s36: { backgroundColor: c.bg, flex: 1 },
}));
