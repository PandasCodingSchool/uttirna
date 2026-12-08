import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_738a56 } from '../../ui/art';

export default function ReportTopicsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s41}><V style={s.s4}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Prelims 2023 · GS Paper I"}</T><T style={s.s2} numberOfLines={1}>{"Full test · 7 Dec · 1 h 54 min"}</T></V><Press style={s.s0} accessibilityLabel={"Share report"}><Art_738a56 color={c.ink} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s9} contentContainerStyle={s.s10}><Press style={s.s5} onPress={go('report-summary')}><T style={s.s6}>{"Summary"}</T></Press><Press style={s.s5} onPress={go('report-questions')}><T style={s.s6}>{"Questions"}</T></Press><Press style={s.s7} onPress={go('report-topics')}><T style={s.s8}>{"Topics"}</T></Press><Press style={s.s5} onPress={go('report-plan')}><T style={s.s6}>{"Study plan"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s39} contentContainerStyle={s.s40}><V style={s.s15}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Subject"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Subject"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Difficulty"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Difficulty"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s11} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s12}>{"Question type"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s14}>{"Question type"}</T></Press>)}</V><V style={s.s31}><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"History"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s17} /></V></V><V style={s.s22}><T style={s.s19}>{"11/14"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"Geography"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s25} /></V></V><V style={s.s22}><T style={s.s19}>{"9/13"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"Environment"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s26} /></V></V><V style={s.s22}><T style={s.s19}>{"10/15"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"Polity"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s27} /></V></V><V style={s.s22}><T style={s.s19}>{"10/16"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"S&T"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s28} /></V></V><V style={s.s22}><T style={s.s19}>{"7/10"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"Current affairs"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s29} /></V></V><V style={s.s22}><T style={s.s19}>{"8/17"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s8} numberOfLines={1}>{"Economy"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s30} /></V></V><V style={s.s22}><T style={s.s19}>{"6/15"}</T></V></V></V><V style={s.s38}><V style={s.s34}><T style={s.s32}>{"Economy, by topic"}</T><T style={s.s33}>{"6 of 15"}</T></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"Fiscal policy"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s35} /></V></V><V style={s.s22}><T style={s.s19}>{"3/4"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"Banking"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s36} /></V></V><V style={s.s22}><T style={s.s19}>{"1/4"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"Inflation"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s36} /></V></V><V style={s.s22}><T style={s.s19}>{"1/4"}</T></V></V><V style={s.s24}><V style={s.s20}><T style={s.s16} numberOfLines={1}>{"External sector"}</T></V><V style={s.s21}><V style={s.s18}><V style={s.s37} /></V></V><V style={s.s22}><T style={s.s19}>{"1/3"}</T></V></V><T style={s.s33}>{"Time per question: 1 min 58 s (your average 1 min 08 s)"}</T></V></ScrollView></V>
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
  s11: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s13: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s15: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s16: { fontFamily: 'Manrope_600SemiBold', fontSize: 14, color: c.ink },
  s17: { width: '79%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s18: { height: 10, backgroundColor: c.sf2, borderRadius: 10, overflow: 'hidden', flexShrink: 0 },
  s19: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink, textAlign: 'right' },
  s20: { width: 104, justifyContent: 'center' },
  s21: { flex: 1, minWidth: 0, justifyContent: 'center' },
  s22: { width: 52, justifyContent: 'center' },
  s23: { flexDirection: 'row', gap: 10 },
  s24: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s25: { width: '69%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s26: { width: '67%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s27: { width: '62%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s28: { width: '70%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s29: { width: '47%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s30: { width: '40%', height: 10, backgroundColor: c.amb, borderRadius: 10 },
  s31: { gap: 10 },
  s32: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s33: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s34: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s35: { width: '75%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s36: { width: '25%', height: 10, backgroundColor: c.amb, borderRadius: 10 },
  s37: { width: '33%', height: 10, backgroundColor: c.amb, borderRadius: 10 },
  s38: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 10 },
  s39: { flex: 1, minHeight: 0 },
  s40: { paddingVertical: 14, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s41: { backgroundColor: c.bg, flex: 1 },
}));
