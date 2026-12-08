import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_20b6db, Art_272b70, Art_2e6353, Art_34f6c7, Art_4665fe, Art_68e8b5, Art_738a56 } from '../../ui/art';

export default function ReportSummaryScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s38}><V style={s.s4}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Prelims 2023 · GS Paper I"}</T><T style={s.s2} numberOfLines={1}>{"Full test · 7 Dec · 1 h 54 min"}</T></V><Press style={s.s0} accessibilityLabel={"Share report"}><Art_738a56 color={c.ink} /></Press></V><V style={s.s19}><V style={s.s11}><V style={s.s7}><T style={s.s5}>{"109.46"}</T><T style={s.s6}>{"out of 200 · est. percentile 88"}</T></V><V style={s.s10}><T style={s.s8}>{"+34.05"}</T><T style={s.s9}>{"above 2023 cut-off"}</T></V></V><Art_272b70 /><V style={s.s18}><V style={s.s16}><V style={s.s14}><V style={s.s12}><Art_20b6db /><T style={s.s2}>{"Right"}</T></V><T style={s.s13}>{"61"}</T></V></V><V style={s.s16}><V style={s.s14}><V style={s.s12}><Art_2e6353 /><T style={s.s2}>{"Wrong"}</T></V><T style={s.s13}>{"19 "}<T style={s.s15}>{"−12.54"}</T></T></V></V><V style={s.s16}><V style={s.s14}><V style={s.s12}><Art_4665fe /><T style={s.s2}>{"Skipped"}</T></V><T style={s.s13}>{"20"}</T></V></V></V></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s24} contentContainerStyle={s.s25}><Press style={s.s20} onPress={go('report-summary')}><T style={s.s21}>{"Summary"}</T></Press><Press style={s.s22} onPress={go('report-questions')}><T style={s.s23}>{"Questions"}</T></Press><Press style={s.s22} onPress={go('report-topics')}><T style={s.s23}>{"Topics"}</T></Press><Press style={s.s22} onPress={go('report-plan')}><T style={s.s23}>{"Study plan"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s33} contentContainerStyle={s.s34}><T style={s.s26}>{"Your next three steps"}</T><Press style={s.s30} onPress={go('practice-question')}><V style={s.s27}><T style={s.s28}>{"1"}</T></V><V style={s.s29}><T style={s.s21}>{"Economy: 6 of 15 right"}</T><T style={s.s2}>{"Practise 20 inflation & banking PYQs"}</T></V><Art_68e8b5 /></Press><Press style={s.s30} onPress={go('report-behaviour')}><V style={s.s27}><T style={s.s28}>{"2"}</T></V><V style={s.s29}><T style={s.s21}>{"Blind guesses: 2 right, 7 wrong"}</T><T style={s.s2}>{"Net −0.62. Keep your 50-50s, skip the rest"}</T></V><Art_68e8b5 /></Press><Press style={s.s30} onPress={go('report-behaviour')}><V style={s.s27}><T style={s.s28}>{"3"}</T></V><V style={s.s29}><T style={s.s21}>{"4 right answers changed to wrong"}</T><T style={s.s2}>{"All on multi-statement questions"}</T></V><Art_68e8b5 /></Press><Press style={s.s31} onPress={go('report-readiness')}><T style={s.s32}>{"Readiness, percentile and full analysis →"}</T></Press></ScrollView><V style={s.s37}><Press style={s.s35} onPress={go('mistakes')}><T style={s.s36}>{"Review 19 mistakes"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 52, color: c.ink, lineHeight: 52, letterSpacing: -1.56 },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 6 },
  s7: { flexShrink: 1 },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ambInk, textAlign: 'right' },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, textAlign: 'right' },
  s10: { paddingBottom: 4, flexShrink: 1 },
  s11: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  s12: { gap: 4, flexDirection: 'row', alignItems: 'center' },
  s13: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  s14: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12 },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.bad },
  s16: { flex: 1, minWidth: 0 },
  s17: { flexDirection: 'row', gap: 8 },
  s18: { gap: 8, flexDirection: 'row' },
  s19: { flexShrink: 0, paddingTop: 8, paddingRight: 20, paddingLeft: 20, gap: 12 },
  s20: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: c.pri },
  s21: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  s22: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut },
  s24: { flexShrink: 0, borderBottomWidth: 1, borderBottomColor: c.ln, flexGrow: 0 },
  s25: { gap: 18, paddingHorizontal: 20, flexDirection: 'row' },
  s26: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut },
  s27: { width: 32, height: 32, borderRadius: 10, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s28: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ambInk },
  s29: { flex: 1 },
  s30: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 14, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s31: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s32: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
  s33: { flex: 1, minHeight: 0 },
  s34: { paddingVertical: 10, paddingHorizontal: 16, gap: 8, flexGrow: 1 },
  s35: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s36: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s37: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s38: { backgroundColor: c.bg, flex: 1 },
}));
