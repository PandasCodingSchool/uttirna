import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_16c342, Art_68e8b5, Art_75ab74, Art_c343eb, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function PracticeScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  const [g1, set_g1] = useState(0);
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.s37}><V style={s.s3}><T style={s.s0}>{"Practice"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><V style={s.s15}><V style={s.s8}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Year-wise"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Year-wise"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"By subject"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"By subject"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Custom test"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Custom test"}</T></Press>)}</V><V style={s.s14}><Press style={s.s10} onPress={go('practice-filters')}><Art_16c342 color={c.ink} /><T style={s.s9}>{"Filters · 2"}</T></Press>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"UPSC CSE"}</T></Press>) : (<Press onPress={() => set_g1(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"UPSC CSE"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"GS I"}</T></Press>) : (<Press onPress={() => set_g1(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"GS I"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"CSAT"}</T></Press>) : (<Press onPress={() => set_g1(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"CSAT"}</T></Press>)}</V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s35} contentContainerStyle={s.s36}><Press style={s.s21} onPress={go('practice-frequency')}><V style={s.s20}><V style={s.s16}><Art_75ab74 /></V><V style={s.s19}><T style={s.s17}>{"Which topics come up most?"}</T><T style={s.s18}>{"PYQ frequency by topic and year"}</T></V><Art_68e8b5 /></V></Press><V><Press style={s.s28} onPress={go('test-intro')}><V style={s.s22}><Art_c343eb /></V><V style={s.s25}><T style={s.s23}>{"Prelims 2025 · GS Paper I"}</T><T style={s.s24}>{"100 questions · 2 hours"}</T></V><V style={s.s26}><T style={s.s27}>{"New"}</T></V></Press><Press style={s.s28} onPress={go('test-intro')}><V style={s.s22}><Art_c343eb /></V><V style={s.s25}><T style={s.s23}>{"Prelims 2025 · CSAT"}</T><T style={s.s24}>{"80 questions · 2 hours"}</T></V><V style={s.s26}><T style={s.s27}>{"New"}</T></V></Press><Press style={s.s28} onPress={go('report-summary')}><V style={s.s22}><Art_c343eb /></V><V style={s.s25}><T style={s.s23}>{"Prelims 2024 · GS Paper I"}</T><T style={s.s24}>{"100 questions · 2 hours"}</T></V><V style={s.s29}><T style={s.s30}>{"96.00"}</T></V></Press><Press style={s.s28} onPress={go('report-summary')}><V style={s.s22}><Art_c343eb /></V><V style={s.s25}><T style={s.s23}>{"Prelims 2023 · GS Paper I"}</T><T style={s.s24}>{"100 questions · 2 hours"}</T></V><V style={s.s29}><T style={s.s30}>{"109.46"}</T></V></Press><Press style={s.s28} onPress={go('test-question')}><V style={s.s22}><Art_c343eb /></V><V style={s.s25}><T style={s.s23}>{"Prelims 2022 · GS Paper I"}</T><T style={s.s24}>{"100 questions · 2 hours"}</T></V><V style={s.s31}><T style={s.s32}>{"Q 46 · resume"}</T></V></Press><Press style={s.s28} onPress={go('test-intro')}><V style={s.s22}><Art_c343eb /></V><V style={s.s25}><T style={s.s23}>{"Prelims 2021 · GS Paper I"}</T><T style={s.s24}>{"100 questions · 2 hours"}</T></V><V style={s.s33}><T style={s.s34}>{"Not started"}</T></V></Press></V></ScrollView><TabBar active="practice" /></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48, flex: 1 },
  s1: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s2: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s3: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s6: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s8: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  s10: { height: 38, paddingHorizontal: 12, borderRadius: 18, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, gap: 6, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s11: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s13: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s14: { gap: 8, flexDirection: 'row', alignItems: 'center' },
  s15: { flexShrink: 0, paddingTop: 4, paddingRight: 20, paddingBottom: 10, paddingLeft: 20, gap: 10 },
  s16: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s19: { flex: 1 },
  s20: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s21: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s22: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s23: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s24: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s25: { flex: 1, minWidth: 0, flexShrink: 1 },
  s26: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s27: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.priInk },
  s28: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s29: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.okT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s30: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.okInk },
  s31: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s32: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ambInk },
  s33: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.sf2, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s34: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink2 },
  s35: { flex: 1, minHeight: 0 },
  s36: { paddingTop: 4, paddingRight: 20, paddingLeft: 20, gap: 12, flexGrow: 1 },
  s37: { backgroundColor: c.bg, flex: 1 },
}));
