import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_202eb0, Art_20b6db, Art_272b70, Art_2e6353, Art_34f6c7, Art_4665fe, Art_738a56, Art_954c0d } from '../../ui/art';

export default function ReportFreeScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s37}><V style={s.s4}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Prelims 2023 · GS Paper I"}</T><T style={s.s2} numberOfLines={1}>{"Full test · 7 Dec · 1 h 54 min"}</T></V><Press style={s.s0} accessibilityLabel={"Share report"}><Art_738a56 color={c.ink} /></Press></V><V style={s.s19}><V style={s.s11}><V style={s.s7}><T style={s.s5}>{"109.46"}</T><T style={s.s6}>{"out of 200 · est. percentile 88"}</T></V><V style={s.s10}><T style={s.s8}>{"+34.05"}</T><T style={s.s9}>{"above 2023 cut-off"}</T></V></V><Art_272b70 /><V style={s.s18}><V style={s.s16}><V style={s.s14}><V style={s.s12}><Art_20b6db /><T style={s.s2}>{"Right"}</T></V><T style={s.s13}>{"61"}</T></V></V><V style={s.s16}><V style={s.s14}><V style={s.s12}><Art_2e6353 /><T style={s.s2}>{"Wrong"}</T></V><T style={s.s13}>{"19 "}<T style={s.s15}>{"−12.54"}</T></T></V></V><V style={s.s16}><V style={s.s14}><V style={s.s12}><Art_4665fe /><T style={s.s2}>{"Skipped"}</T></V><T style={s.s13}>{"20"}</T></V></V></V></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s24} contentContainerStyle={s.s25}><Press style={s.s20} onPress={go('report-summary')}><T style={s.s21}>{"Summary"}</T></Press><Press style={s.s22} onPress={go('report-questions')}><T style={s.s23}>{"Questions"}</T></Press><Press style={s.s22} onPress={go('report-topics')}><T style={s.s23}>{"Topics"}</T></Press><Press style={s.s22} onPress={go('report-plan')}><T style={s.s23}>{"Study plan"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s35} contentContainerStyle={s.s36}><Press style={s.s26} onPress={go('practice-solution')}><T style={s.s27}>{"See all 100 solutions"}</T></Press><Press style={s.s34} onPress={go('plans')}><V style={s.s28}><Art_202eb0 /></V><V style={s.s31}><T style={s.s29}>{"Topic and subject analysis"}</T><T style={s.s30}>{"See exactly where your 19 wrong answers came from"}</T></V><V style={s.s33}><Art_954c0d /><T style={s.s32}>{"Pro"}</T></V></Press><Press style={s.s34} onPress={go('plans')}><V style={s.s28}><Art_202eb0 /></V><V style={s.s31}><T style={s.s29}>{"Guessing and answer changes"}</T><T style={s.s30}>{"Find out if your guesses help or hurt"}</T></V><V style={s.s33}><Art_954c0d /><T style={s.s32}>{"Pro"}</T></V></Press><Press style={s.s34} onPress={go('plans')}><V style={s.s28}><Art_202eb0 /></V><V style={s.s31}><T style={s.s29}>{"Readiness and percentile"}</T><T style={s.s30}>{"Track how close you are to the cut-off"}</T></V><V style={s.s33}><Art_954c0d /><T style={s.s32}>{"Pro"}</T></V></Press></ScrollView></V>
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
  s26: { height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s27: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s28: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s29: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s30: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s31: { flex: 1 },
  s32: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11, color: c.ambInk, letterSpacing: 0.44 },
  s33: { gap: 4, height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: c.ambT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s34: { borderWidth: 1.5, borderColor: c.ln2, borderStyle: 'dashed', borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s35: { flex: 1, minHeight: 0 },
  s36: { paddingVertical: 12, paddingHorizontal: 16, gap: 10, flexGrow: 1 },
  s37: { backgroundColor: c.bg, flex: 1 },
}));
