import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_68e8b5, Art_d1ec23 } from '../../ui/art';

export default function ReportReadinessScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s25}><V style={s.s4}><Press style={s.s0} onPress={back('report-summary')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Readiness"}</T><T style={s.s2} numberOfLines={1}>{"Prelims 2023 · GS Paper I"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s23} contentContainerStyle={s.s24}><V style={s.s12}><V style={s.s7}><T style={s.s5}>{"72%"}</T><T style={s.s6}>{"ready for Prelims 2027"}</T></V><V style={s.s9} accessibilityLabel={"Readiness 72%"}><V style={s.s8} /></V><V style={s.s11}><T style={s.s10}>{"Est. percentile 88 among Uttirna users"}</T><T style={s.s10}>{"Safe zone ≈ 95+ marks"}</T></V></V><V style={s.s14}><T style={s.s13}>{"In short"}</T><V /></V><V><T style={s.s15}><T style={s.s16}>{"Strong:"}</T>{" Ancient and medieval history, environment basics, and statement questions you mark as Sure (89% right)."}</T><T style={s.s17}><T style={s.s16}>{"Work on:"}</T>{" banking and monetary policy, and slowing down on “only/all” wording. You lost 8 marks on those alone."}</T></V><V style={s.s14}><T style={s.s13}>{"Same theme in other years"}</T><V /></V><Press style={s.s21} onPress={go('practice-question')}><V style={s.s18}><Art_d1ec23 /></V><V style={s.s3}><T style={s.s19}>{"Monetary policy tools"}</T><T style={s.s20}>{"5 PYQs across 4 papers · you’ve tried 1"}</T></V><Art_68e8b5 /></Press><Press style={s.s22} onPress={go('practice-question')}><V style={s.s18}><Art_d1ec23 /></V><V style={s.s3}><T style={s.s19}>{"Finance Commission & fiscal federalism"}</T><T style={s.s20}>{"4 PYQs across 3 papers · you’ve tried 2"}</T></V><Art_68e8b5 /></Press></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 40, color: c.ink, lineHeight: 40, flexShrink: 1 },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, flexShrink: 1 },
  s7: { gap: 8, flexDirection: 'row', alignItems: 'baseline' },
  s8: { width: '72%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s9: { height: 10, backgroundColor: c.sf2, borderRadius: 10, overflow: 'hidden', flexShrink: 0 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, flexShrink: 1 },
  s11: { flexDirection: 'row', justifyContent: 'space-between' },
  s12: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 10 },
  s13: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink, flexShrink: 1 },
  s14: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, lineHeight: 24, marginBottom: 8 },
  s16: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink, lineHeight: 24 },
  s17: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, lineHeight: 24 },
  s18: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s19: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s20: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s21: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s22: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s23: { flex: 1, minHeight: 0 },
  s24: { paddingVertical: 12, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s25: { backgroundColor: c.bg, flex: 1 },
}));
