import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_035c0c, Art_27be92, Art_34f6c7, Art_738a56, Art_809d37 } from '../../ui/art';

export default function ReportQuestionsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s27}><V style={s.s4}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Prelims 2023 · GS Paper I"}</T><T style={s.s2} numberOfLines={1}>{"Full test · 7 Dec · 1 h 54 min"}</T></V><Press style={s.s0} accessibilityLabel={"Share report"}><Art_738a56 color={c.ink} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s9} contentContainerStyle={s.s10}><Press style={s.s5} onPress={go('report-summary')}><T style={s.s6}>{"Summary"}</T></Press><Press style={s.s7} onPress={go('report-questions')}><T style={s.s8}>{"Questions"}</T></Press><Press style={s.s5} onPress={go('report-topics')}><T style={s.s6}>{"Topics"}</T></Press><Press style={s.s5} onPress={go('report-plan')}><T style={s.s6}>{"Study plan"}</T></Press></ScrollView><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s15} contentContainerStyle={s.s16}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"All 100"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"All 100"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Wrong 19"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Wrong 19"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Skipped 20"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Skipped 20"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Guessed 9"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Guessed 9"}</T></Press>)}{g0 === 4 ? (<Press onPress={() => set_g0(4)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Changed 7"}</T></Press>) : (<Press onPress={() => set_g0(4)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Changed 7"}</T></Press>)}</ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s25} contentContainerStyle={s.s26}><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s17} accessibilityLabel={"Right"}><Art_809d37 /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q1 · Harappan town planning"}</T><T style={s.s2}>{"History · Sure · 0:48"}</T></V><T style={s.s19}>{"+2"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s21} accessibilityLabel={"Wrong"}><Art_035c0c /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q2 · Anti-defection law"}</T><T style={s.s2}>{"Polity · 50-50 · 1:55"}</T></V><T style={s.s22}>{"−0.66"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s17} accessibilityLabel={"Right"}><Art_809d37 /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q3 · Western Ghats rivers"}</T><T style={s.s2}>{"Geography · Sure · 1:02"}</T></V><T style={s.s19}>{"+2"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s21} accessibilityLabel={"Wrong"}><Art_035c0c /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q4 · Marginal Standing Facility"}</T><T style={s.s2}>{"Economy · Guess · 2:31"}</T></V><T style={s.s22}>{"−0.66"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s23} accessibilityLabel={"Skipped"}><Art_27be92 /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q5 · Ramsar Convention"}</T><T style={s.s2}>{"Environment · — · 0:22"}</T></V><T style={s.s24}>{"0"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s17} accessibilityLabel={"Right"}><Art_809d37 /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q6 · mRNA vaccines"}</T><T style={s.s2}>{"S&T · 50-50 · 1:14"}</T></V><T style={s.s19}>{"+2"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s17} accessibilityLabel={"Right"}><Art_809d37 /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q7 · Fiscal deficit components"}</T><T style={s.s2}>{"Economy · Sure · 1:40"}</T></V><T style={s.s19}>{"+2"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s17} accessibilityLabel={"Right"}><Art_809d37 /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q8 · Finance Commission"}</T><T style={s.s2}>{"Polity · 50-50 · 1:42"}</T></V><T style={s.s19}>{"+2"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s21} accessibilityLabel={"Wrong"}><Art_035c0c /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q9 · Bhakti saints"}</T><T style={s.s2}>{"History · Sure · 0:51"}</T></V><T style={s.s22}>{"−0.66"}</T></Press><Press style={s.s20} onPress={go('practice-solution')}><V style={s.s23} accessibilityLabel={"Skipped"}><Art_27be92 /></V><V style={s.s3}><T style={s.s18} numberOfLines={1}>{"Q10 · G20 summits"}</T><T style={s.s2}>{"Current affairs · — · 0:15"}</T></V><T style={s.s24}>{"0"}</T></Press></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut },
  s7: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: c.pri },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  s9: { flexShrink: 0, borderBottomWidth: 1, borderBottomColor: c.ln, flexGrow: 0 },
  s10: { gap: 18, paddingHorizontal: 20, flexDirection: 'row' },
  s11: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s13: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s15: { flexShrink: 0, flexGrow: 0 },
  s16: { paddingTop: 12, paddingRight: 20, paddingBottom: 4, paddingLeft: 20, gap: 8, flexDirection: 'row' },
  s17: { width: 24, height: 24, borderRadius: 999, backgroundColor: c.okT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s18: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s19: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.okInk, flexShrink: 1 },
  s20: { gap: 12, minHeight: 60, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s21: { width: 24, height: 24, borderRadius: 999, backgroundColor: c.badT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s22: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.badInk, flexShrink: 1 },
  s23: { width: 24, height: 24, borderRadius: 999, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s24: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.mut, flexShrink: 1 },
  s25: { flex: 1, minHeight: 0 },
  s26: { paddingVertical: 4, paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s27: { backgroundColor: c.bg, flex: 1 },
}));
