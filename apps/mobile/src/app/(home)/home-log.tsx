import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_3c1371, Art_46ed66, Art_523ec1, Art_634a1c, Art_68e8b5, Art_9dec00, Art_a36c86, Art_a792db, Art_f524ca, Art_ff5d78, Art_ffbdc6 } from '../../ui/art';

export default function HomeLogScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(1);
  const [g1, set_g1] = useState(0);
  return (
    <Screen top="mist" bottom="nav">
      <V style={s.s77}><V style={s.s22}><V style={s.s0}><Art_9dec00 /></V><V style={s.s6}><V style={s.s2}><Art_46ed66 /><T style={s.s1}>{"uttirna"}</T></V><V style={s.s5}><Press style={s.s3} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s3} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s4} /></Press></V></V><V style={s.s7}><T style={s.s8}>{"Good evening, Aarti"}</T></V><V style={s.s9}><T style={s.s10}>{"UPSC CSE 2027 · Prelims · 24 weeks to go"}</T></V><V style={s.s16}><V style={s.s15}><V style={s.s13}><V><T style={s.s11}>{"1,284"}</T><T style={s.s12}>{"solved"}</T></V></V><V style={s.s13}><V><T style={s.s11}>{"68%"}</T><T style={s.s12}>{"accuracy"}</T></V></V><V style={s.s13}><V><T style={s.s11}>{"23"}</T><T style={s.s12}>{"tests done"}</T></V></V></V></V><Press style={s.s21} onPress={go('badges')}><V style={s.s18}><Art_634a1c /><T style={s.s17}>{"12-day streak"}</T></V><V style={s.s19}><T style={s.s20}>{"4,820 XP"}</T></V><V style={s.s19}><T style={s.s20}>{"State #1,204"}</T></V></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s53} contentContainerStyle={s.s54}><Press style={s.s29} onPress={go('test-question')}><V style={s.s28}><V style={s.s26}><T style={s.s23}>{"Resume test"}</T><T style={s.s24}>{"Prelims 2022 · GS Paper I"}</T><T style={s.s25}>{"Q 46 of 100 · 38 min left"}</T></V><V style={s.s27}><Art_523ec1 /></V></V></Press><V><V style={s.s32}><T style={s.s30}>{"Today’s climb"}</T><T style={s.s31}>{"1 of 3 done"}</T></V><V style={s.s36}><V style={s.s13}><V style={s.s33} /></V><V style={s.s13}><V style={s.s34} /></V><V style={s.s13}><V style={s.s34} /></V></V><V style={s.s40}><V style={s.s37} accessibilityLabel={"Done"}><Art_a792db /></V><T style={s.s38}>{"Polity · Parliament — 25 PYQs"}</T><T style={s.s39}>{"Done"}</T></V><Press style={s.s40} onPress={go('practice-question')}><V style={s.s41} accessibilityLabel={"Not done"} /><T style={s.s42}>{"Economy · Inflation — 15 PYQs"}</T><T style={s.s39}>{"40 min"}</T></Press><Press style={s.s40} onPress={go('planner-today')}><V style={s.s41} accessibilityLabel={"Not done"} /><T style={s.s43}>{"CSAT 2021 · Comprehension"}</T><T style={s.s39}>{"30 min"}</T></Press></V><Press style={s.s47} onPress={go('srs-session')}><V style={s.s28}><T style={s.s44}>{"18"}</T><V style={s.s26}><T style={s.s45}>{"Questions due for revision"}</T><T style={s.s46}>{"From this week’s mistakes"}</T></V><Art_68e8b5 /></V></Press><V style={s.s52}><T style={s.s48}><T style={s.s49}>{"14 of 20"}</T>{" free questions left today"}</T><Press style={s.s50} onPress={go('plans')}><T style={s.s51}>{"Go Pro"}</T></Press></V></ScrollView><Press style={s.s56} onPress={go('home-log')}><Art_3c1371 /><T style={s.s55}>{"Log session"}</T></Press><TabBar active="home" /><V style={s.s57} /><V style={s.s76}><V style={s.s58} /><T style={s.s59}>{"Log a study session"}</T><T style={s.s60}>{"Studied away from the app? Add it so your hours and streak stay accurate."}</T><V><T style={s.s61}>{"Subject"}</T><V style={s.s66}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"Polity"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"Polity"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"Economy"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"Economy"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"History"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"History"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"Geography"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"Geography"}</T></Press>)}{g0 === 4 ? (<Press onPress={() => set_g0(4)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"CSAT"}</T></Press>) : (<Press onPress={() => set_g0(4)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"CSAT"}</T></Press>)}</V></V><V><T style={s.s61}>{"Time spent"}</T><V style={s.s52}><Press style={s.s67} accessibilityLabel={"Less time"}><Art_a36c86 color={c.ink} /></Press><V style={s.s68}><T style={s.s59}>{"1 h 15 min"}</T></V><Press style={s.s67} accessibilityLabel={"More time"}><Art_ffbdc6 color={c.ink} /></Press></V></V><V><T style={s.s61}>{"What did you do?"}</T><V style={s.s66}>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"Read notes"}</T></Press>) : (<Press onPress={() => set_g1(0)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"Read notes"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"Newspaper"}</T></Press>) : (<Press onPress={() => set_g1(1)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"Newspaper"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"Answer writing"}</T></Press>) : (<Press onPress={() => set_g1(2)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"Answer writing"}</T></Press>)}{g1 === 3 ? (<Press onPress={() => set_g1(3)} style={s.s62} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s63}>{"Video lecture"}</T></Press>) : (<Press onPress={() => set_g1(3)} style={s.s64} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s65}>{"Video lecture"}</T></Press>)}</V></V><V style={s.s70}><T style={s.s45}>{"Note (optional)"}</T><Field style={s.s69} defaultValue={"Ramesh Singh ch. 4 — inflation measures"} /></V><V style={s.s75}><Press style={s.s71} onPress={back('home')}><T style={s.s72}>{"Cancel"}</T></Press><Press style={s.s73} onPress={go('home')}><T style={s.s74}>{"Save session"}</T></Press></V></V></V>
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
  s23: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut },
  s24: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s25: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s26: { flex: 1 },
  s27: { width: 44, height: 44, borderRadius: 22, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s28: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s29: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, gap: 8 },
  s30: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink, flexShrink: 1 },
  s31: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s32: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s33: { height: 6, borderRadius: 3, backgroundColor: c.pri },
  s34: { height: 6, borderRadius: 3, backgroundColor: c.ln },
  s35: { flexDirection: 'row', gap: 4 },
  s36: { gap: 4, marginTop: 10, marginBottom: 2, flexDirection: 'row' },
  s37: { width: 22, height: 22, borderRadius: 6, backgroundColor: c.pri, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s38: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, textDecorationLine: 'line-through', flex: 1 },
  s39: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, flexShrink: 1 },
  s40: { gap: 12, minHeight: 48, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s41: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: c.faint, flexShrink: 0 },
  s42: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flex: 1 },
  s43: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, flex: 1 },
  s44: { fontFamily: 'Manrope_800ExtraBold', fontSize: 28, color: c.priInk, lineHeight: 28, flexShrink: 1 },
  s45: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s46: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s47: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s48: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink, flex: 1 },
  s49: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  s50: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s51: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
  s52: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s53: { flex: 1, minHeight: 0 },
  s54: { paddingTop: 16, paddingRight: 20, paddingBottom: 70, paddingLeft: 20, gap: 16, flexGrow: 1 },
  s55: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.onAmb },
  s56: { position: 'absolute', right: 16, bottom: 84, height: 50, paddingHorizontal: 18, borderRadius: 25, backgroundColor: c.amb, gap: 8, boxShadow: `0px 4px 14px ${c.shadow}`, flexDirection: 'row', alignItems: 'center' },
  s57: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: c.scrim },
  s58: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.ln2, flexShrink: 0 },
  s59: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  s60: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, marginTop: -6 },
  s61: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, marginBottom: 8 },
  s62: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s63: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s64: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s65: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s66: { gap: 8, flexWrap: 'wrap', flexDirection: 'row' },
  s67: { width: 48, height: 48, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s68: { flex: 1, height: 48, borderRadius: 14, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  s69: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s70: { gap: 6 },
  s71: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s72: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s73: { flex: 1.6, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s74: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s75: { gap: 8, flexDirection: 'row' },
  s76: { position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '88%', backgroundColor: c.sf, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 10, paddingRight: 20, paddingBottom: 20, paddingLeft: 20, gap: 14, overflow: 'hidden', boxShadow: `0px -8px 24px ${c.shadow}` },
  s77: { backgroundColor: c.bg, flex: 1 },
}));
