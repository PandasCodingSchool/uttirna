import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_0863a7, Art_46ed66, Art_48d7c7, Art_523ec1, Art_634a1c, Art_9dec00, Art_a792db, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function HomeOfflineScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="mist" bottom="nav">
      <V style={s.s52}><V style={s.s22}><V style={s.s0}><Art_9dec00 /></V><V style={s.s6}><V style={s.s2}><Art_46ed66 /><T style={s.s1}>{"uttirna"}</T></V><V style={s.s5}><Press style={s.s3} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s3} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s4} /></Press></V></V><V style={s.s7}><T style={s.s8}>{"Good evening, Aarti"}</T></V><V style={s.s9}><T style={s.s10}>{"UPSC CSE 2027 · Prelims · 24 weeks to go"}</T></V><V style={s.s16}><V style={s.s15}><V style={s.s13}><V><T style={s.s11}>{"1,284"}</T><T style={s.s12}>{"solved"}</T></V></V><V style={s.s13}><V><T style={s.s11}>{"68%"}</T><T style={s.s12}>{"accuracy"}</T></V></V><V style={s.s13}><V><T style={s.s11}>{"23"}</T><T style={s.s12}>{"tests done"}</T></V></V></V></V><Press style={s.s21} onPress={go('badges')}><V style={s.s18}><Art_634a1c /><T style={s.s17}>{"12-day streak"}</T></V><V style={s.s19}><T style={s.s20}>{"4,820 XP"}</T></V><V style={s.s19}><T style={s.s20}>{"State #1,204"}</T></V></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s50} contentContainerStyle={s.s51}><V style={s.s24}><Art_48d7c7 /><T style={s.s23}>{"You’re offline. Downloaded papers and your plan still work. Answers sync when you’re back."}</T></V><Press style={s.s31} onPress={go('test-question')}><V style={s.s30}><V style={s.s28}><T style={s.s25}>{"Resume test"}</T><T style={s.s26}>{"Prelims 2022 · GS Paper I"}</T><T style={s.s27}>{"Q 46 of 100 · 38 min left"}</T></V><V style={s.s29}><Art_523ec1 /></V></V></Press><V><V style={s.s34}><T style={s.s32}>{"Today’s climb"}</T><T style={s.s33}>{"1 of 3 done"}</T></V><V style={s.s38}><V style={s.s13}><V style={s.s35} /></V><V style={s.s13}><V style={s.s36} /></V><V style={s.s13}><V style={s.s36} /></V></V><V style={s.s42}><V style={s.s39} accessibilityLabel={"Done"}><Art_a792db /></V><T style={s.s40}>{"Polity · Parliament — 25 PYQs"}</T><T style={s.s41}>{"Done"}</T></V><Press style={s.s42} onPress={go('practice-question')}><V style={s.s43} accessibilityLabel={"Not done"} /><T style={s.s44}>{"Economy · Inflation — 15 PYQs"}</T><T style={s.s41}>{"40 min"}</T></Press><Press style={s.s42} onPress={go('planner-today')}><V style={s.s43} accessibilityLabel={"Not done"} /><T style={s.s45}>{"CSAT 2021 · Comprehension"}</T><T style={s.s41}>{"30 min"}</T></Press></V><V style={s.s49}><V style={s.s48}><Art_0863a7 /><V style={s.s28}><T style={s.s46}>{"Leaderboard and challenges"}</T><T style={s.s47}>{"Need a connection"}</T></V></V></V></ScrollView><TabBar active="home" /></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { position: 'absolute', right: 6, top: 70 },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 21, color: c.ink, letterSpacing: -0.63 },
  s2: { gap: 8, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s3: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s4: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s5: { flexDirection: 'row', flexShrink: 1 },
  s6: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s7: { marginTop: 8 },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 25, color: c.ink, letterSpacing: -0.25 },
  s9: { marginTop: 2 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2 },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 27, color: c.ink, lineHeight: 30, letterSpacing: -0.27 },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s13: { flex: 1, minWidth: 0 },
  s14: { flexDirection: 'row', gap: 10 },
  s15: { gap: 10, flexDirection: 'row' },
  s16: { marginTop: 14 },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ambInk },
  s18: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 14, backgroundColor: c.ambT, gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s19: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 14, backgroundColor: c.sf, flexShrink: 1 },
  s20: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink },
  s21: { gap: 6, marginTop: 14, flexDirection: 'row' },
  s22: { flexShrink: 0, backgroundColor: c.mist, paddingTop: 12, paddingRight: 12, paddingBottom: 18, paddingLeft: 20, borderBottomRightRadius: 24, borderBottomLeftRadius: 24, overflow: 'hidden' },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.onPri, lineHeight: 20, flex: 1 },
  s24: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.ink, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s25: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s27: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s28: { flex: 1 },
  s29: { width: 44, height: 44, borderRadius: 22, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s30: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s31: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, gap: 8 },
  s32: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink, flexShrink: 1 },
  s33: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s34: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s35: { height: 6, borderRadius: 3, backgroundColor: c.pri },
  s36: { height: 6, borderRadius: 3, backgroundColor: c.ln },
  s37: { flexDirection: 'row', gap: 4 },
  s38: { gap: 4, marginTop: 10, marginBottom: 2, flexDirection: 'row' },
  s39: { width: 22, height: 22, borderRadius: 6, backgroundColor: c.pri, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s40: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, textDecorationLine: 'line-through', flex: 1 },
  s41: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, flexShrink: 1 },
  s42: { gap: 12, minHeight: 48, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s43: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: c.faint, flexShrink: 0 },
  s44: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flex: 1 },
  s45: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, flex: 1 },
  s46: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s47: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s48: { gap: 12, opacity: 0.7, flexDirection: 'row', alignItems: 'center' },
  s49: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s50: { flex: 1, minHeight: 0 },
  s51: { paddingTop: 14, paddingRight: 20, paddingBottom: 16, paddingLeft: 20, gap: 14, flexGrow: 1 },
  s52: { backgroundColor: c.bg, flex: 1 },
}));
