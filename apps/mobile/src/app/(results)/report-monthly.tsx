import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_34f6c7, Art_738a56 } from '../../ui/art';

export default function ReportMonthlyScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s35}><V style={s.s4}><Press style={s.s0} onPress={back('analytics')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"November 2026"}</T><T style={s.s2} numberOfLines={1}>{"Monthly report"}</T></V><Press style={s.s0} accessibilityLabel={"Share"}><Art_738a56 color={c.ink} /></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s33} contentContainerStyle={s.s34}><V style={s.s11}><T style={s.s5}>{"Exam readiness"}</T><V style={s.s8}><T style={s.s6}>{"72%"}</T><T style={s.s7}>{"+9 since October"}</T></V><V style={s.s10} accessibilityLabel={"Readiness 72%"}><V style={s.s9} /></V></V><V style={s.s16}><V style={s.s14}><V><T style={s.s12}>{"86"}</T><T style={s.s13}>{"est. percentile"}</T></V></V><V style={s.s14}><V><T style={s.s12}>{"#2,140"}</T><T style={s.s13}>{"projected rank*"}</T></V></V><V style={s.s14}><V><T style={s.s12}>{"9"}</T><T style={s.s13}>{"full tests"}</T></V></V></V><T style={s.s17}>{"*Among 18,600 Uttirna users preparing for UPSC 2027, from your last 4 full tests."}</T><V style={s.s11}><V style={s.s20}><T style={s.s18}>{"Hours by subject"}</T><T style={s.s19}>{"46 h"}</T></V><V style={s.s27}><V style={s.s24}><T style={s.s21} numberOfLines={1}>{"Polity"}</T></V><V style={s.s25}><V style={s.s10}><V style={s.s22} /></V></V><V style={s.s26}><T style={s.s23}>{"12/46"}</T></V></V><V style={s.s27}><V style={s.s24}><T style={s.s21} numberOfLines={1}>{"History"}</T></V><V style={s.s25}><V style={s.s10}><V style={s.s28} /></V></V><V style={s.s26}><T style={s.s23}>{"10/46"}</T></V></V><V style={s.s27}><V style={s.s24}><T style={s.s21} numberOfLines={1}>{"Economy"}</T></V><V style={s.s25}><V style={s.s10}><V style={s.s29} /></V></V><V style={s.s26}><T style={s.s23}>{"8/46"}</T></V></V><V style={s.s27}><V style={s.s24}><T style={s.s21} numberOfLines={1}>{"Geography"}</T></V><V style={s.s25}><V style={s.s10}><V style={s.s30} /></V></V><V style={s.s26}><T style={s.s23}>{"7/46"}</T></V></V><V style={s.s27}><V style={s.s24}><T style={s.s21} numberOfLines={1}>{"Environment"}</T></V><V style={s.s25}><V style={s.s10}><V style={s.s31} /></V></V><V style={s.s26}><T style={s.s23}>{"6/46"}</T></V></V><V style={s.s27}><V style={s.s24}><T style={s.s21} numberOfLines={1}>{"CSAT"}</T></V><V style={s.s25}><V style={s.s10}><V style={s.s32} /></V></V><V style={s.s26}><T style={s.s23}>{"3/46"}</T></V></V></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 40, color: c.ink, lineHeight: 40, flexShrink: 1 },
  s7: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.okInk, flexShrink: 1 },
  s8: { gap: 8, flexDirection: 'row', alignItems: 'baseline' },
  s9: { width: '72%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s10: { height: 10, backgroundColor: c.sf2, borderRadius: 10, overflow: 'hidden', flexShrink: 0 },
  s11: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink, lineHeight: 24, letterSpacing: -0.22 },
  s13: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s14: { flex: 1, minWidth: 0 },
  s15: { flexDirection: 'row', gap: 10 },
  s16: { gap: 10, flexDirection: 'row' },
  s17: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, lineHeight: 18 },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s19: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s20: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s21: { fontFamily: 'Manrope_600SemiBold', fontSize: 14, color: c.ink },
  s22: { width: '26%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink, textAlign: 'right' },
  s24: { width: 104, justifyContent: 'center' },
  s25: { flex: 1, minWidth: 0, justifyContent: 'center' },
  s26: { width: 52, justifyContent: 'center' },
  s27: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s28: { width: '22%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s29: { width: '17%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s30: { width: '15%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s31: { width: '13%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s32: { width: '7%', height: 10, backgroundColor: c.pri, borderRadius: 10 },
  s33: { flex: 1, minHeight: 0 },
  s34: { paddingVertical: 8, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s35: { backgroundColor: c.bg, flex: 1 },
}));
