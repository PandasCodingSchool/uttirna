import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_4072ed, Art_68e8b5, Art_738a56, Art_8aac06 } from '../../ui/art';

export default function ReportWeeklyScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s29}><V style={s.s4}><Press style={s.s0} onPress={back('analytics')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Week of 1–7 Dec"}</T><T style={s.s2} numberOfLines={1}>{"Weekly report"}</T></V><Press style={s.s0} accessibilityLabel={"Share"}><Art_738a56 color={c.ink} /></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s27} contentContainerStyle={s.s28}><V style={s.s9}><V style={s.s7}><V><T style={s.s5}>{"11 h 40 m"}</T><T style={s.s6}>{"of 14 h goal"}</T></V></V><V style={s.s7}><V><T style={s.s5}>{"186"}</T><T style={s.s6}>{"questions"}</T></V></V><V style={s.s7}><V><T style={s.s5}>{"69%"}</T><T style={s.s6}>{"accuracy, +3"}</T></V></V></V><V style={s.s11} accessibilityLabel={"83% of weekly goal"}><V style={s.s10} /></V><V style={s.s18}><V style={s.s13}><T style={s.s12}>{"Highlights"}</T><V /></V><V><V style={s.s15}><T style={s.s16}>{"•"}</T><V style={s.s17}><T style={s.s14}>{"Polity accuracy up to 74%, your best yet"}</T></V></V><V style={s.s15}><T style={s.s16}>{"•"}</T><V style={s.s17}><T style={s.s14}>{"12-day streak, every planned day done"}</T></V></V><V style={s.s15}><T style={s.s16}>{"•"}</T><V style={s.s17}><T style={s.s14}>{"Prelims 2023 GS I: 109.46, above cut-off"}</T></V></V></V></V><V style={s.s24}><V style={s.s13}><T style={s.s12}>{"Focus next week"}</T><V /></V><Press style={s.s22} onPress={go('planner-today')}><V style={s.s19}><Art_8aac06 /></V><V style={s.s3}><T style={s.s20}>{"Banking & monetary policy"}</T><T style={s.s21}>{"Accuracy 33% · 4 tasks added"}</T></V><Art_68e8b5 /></Press><Press style={s.s23} onPress={go('planner-today')}><V style={s.s19}><Art_4072ed /></V><V style={s.s3}><T style={s.s20}>{"CSAT reading speed"}</T><T style={s.s21}>{"2 passages a day, 8 min each"}</T></V><Art_68e8b5 /></Press></V><Press style={s.s25} onPress={go('report-monthly')}><T style={s.s26}>{"Monthly report: November →"}</T></Press></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink, lineHeight: 24, letterSpacing: -0.22 },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s7: { flex: 1, minWidth: 0 },
  s8: { flexDirection: 'row', gap: 10 },
  s9: { gap: 10, flexDirection: 'row' },
  s10: { width: '83%', height: 8, backgroundColor: c.pri, borderRadius: 8 },
  s11: { height: 8, backgroundColor: c.sf2, borderRadius: 8, overflow: 'hidden', flexShrink: 0 },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s13: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 22, flexShrink: 1 },
  s15: { flexDirection: 'row' },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 22, width: 18 },
  s17: { flex: 1 },
  s18: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 6 },
  s19: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s20: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s22: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s23: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s24: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 4 },
  s25: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
  s27: { flex: 1, minHeight: 0 },
  s28: { paddingVertical: 8, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s29: { backgroundColor: c.bg, flex: 1 },
}));
