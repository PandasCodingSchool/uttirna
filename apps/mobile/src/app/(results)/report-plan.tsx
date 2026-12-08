import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_738a56, Art_a086fc, Art_a792db } from '../../ui/art';

export default function ReportPlanScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s25}><V style={s.s4}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Prelims 2023 · GS Paper I"}</T><T style={s.s2} numberOfLines={1}>{"Full test · 7 Dec · 1 h 54 min"}</T></V><Press style={s.s0} accessibilityLabel={"Share report"}><Art_738a56 color={c.ink} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s9} contentContainerStyle={s.s10}><Press style={s.s5} onPress={go('report-summary')}><T style={s.s6}>{"Summary"}</T></Press><Press style={s.s5} onPress={go('report-questions')}><T style={s.s6}>{"Questions"}</T></Press><Press style={s.s5} onPress={go('report-topics')}><T style={s.s6}>{"Topics"}</T></Press><Press style={s.s7} onPress={go('report-plan')}><T style={s.s8}>{"Study plan"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s20} contentContainerStyle={s.s21}><T style={s.s11}>{"Based on this test, here’s what to add to the next 7 days. The 4 ticked tasks add about 5 h 15 min."}</T><V><V style={s.s15}><V style={s.s12} accessibilityLabel={"Done"}><Art_a792db /></V><V style={s.s3}><T style={s.s13}>{"Banking & monetary policy"}</T><T style={s.s14}>{"Read + 20 PYQs · 1 h 30 min"}</T></V></V><V style={s.s15}><V style={s.s12} accessibilityLabel={"Done"}><Art_a792db /></V><V style={s.s3}><T style={s.s13}>{"Inflation measures (CPI, WPI)"}</T><T style={s.s14}>{"15 PYQs · 45 min"}</T></V></V><V style={s.s15}><V style={s.s12} accessibilityLabel={"Done"}><Art_a792db /></V><V style={s.s3}><T style={s.s13}>{"Multi-statement questions drill"}</T><T style={s.s14}>{"25 Polity PYQs, “only/all” wording · 1 h"}</T></V></V><V style={s.s15}><V style={s.s16} accessibilityLabel={"Not done"} /><V style={s.s3}><T style={s.s13}>{"Ramsar sites & wetlands"}</T><T style={s.s14}>{"10 PYQs · 30 min"}</T></V></V><V style={s.s17}><V style={s.s12} accessibilityLabel={"Done"}><Art_a792db /></V><V style={s.s3}><T style={s.s13}>{"Full mock: Prelims 2024 GS I"}</T><T style={s.s14}>{"Sunday · 2 h"}</T></V></V></V><V style={s.s19}><Art_a086fc /><T style={s.s18}>{"Tasks are spread across your study days and skip Sunday’s rest slot."}</T></V></ScrollView><V style={s.s24}><Press style={s.s22} onPress={go('planner-today')}><T style={s.s23}>{"Add 4 tasks to my plan"}</T></Press></V></V>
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
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22 },
  s12: { width: 22, height: 22, borderRadius: 6, backgroundColor: c.pri, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s15: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s16: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: c.faint, flexShrink: 0 },
  s17: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flex: 1 },
  s19: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s20: { flex: 1, minHeight: 0 },
  s21: { paddingVertical: 14, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s22: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s24: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s25: { backgroundColor: c.bg, flex: 1 },
}));
