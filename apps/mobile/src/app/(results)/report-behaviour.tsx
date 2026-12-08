import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_298264, Art_34f6c7, Art_72d6c5, Art_80debf, Art_8157d9 } from '../../ui/art';

export default function ReportBehaviourScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s28}><V style={s.s4}><Press style={s.s0} onPress={back('report-summary')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Guessing & risk"}</T><T style={s.s2} numberOfLines={1}>{"Prelims 2023 · GS Paper I"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s26} contentContainerStyle={s.s27}><V style={s.s18}><V style={s.s7}><T style={s.s5}>{"By how sure you were"}</T><T style={s.s6}>{"net marks"}</T></V><V style={s.s15}><V style={s.s11}><T style={s.s8}>{"Sure"}</T></V><V style={s.s12}><T style={s.s9}>{"48 right · 6 wrong"}</T></V><V style={s.s13}><T style={s.s10}>{"+92.04"}</T></V></V><V style={s.s15}><V style={s.s11}><T style={s.s8}>{"50-50"}</T></V><V style={s.s12}><T style={s.s9}>{"11 right · 6 wrong"}</T></V><V style={s.s13}><T style={s.s10}>{"+18.04"}</T></V></V><V style={s.s15}><V style={s.s11}><T style={s.s8}>{"Guess"}</T></V><V style={s.s12}><T style={s.s9}>{"2 right · 7 wrong"}</T></V><V style={s.s13}><T style={s.s16}>{"−0.62"}</T></V></V><T style={s.s17}>{"Your 50-50s are worth taking: you get nearly 2 of 3 right. Blind guesses cost you."}</T></V><V style={s.s18}><V style={s.s7}><T style={s.s5}>{"Answer changes"}</T><T style={s.s6}>{"11 changes"}</T></V><V style={s.s15}><V style={s.s19} accessibilityLabel={"Wrong"}><Art_8157d9 /></V><T style={s.s20}>{"Right → wrong"}</T><T style={s.s21}>{"4"}</T></V><V style={s.s15}><V style={s.s22} accessibilityLabel={"Right"}><Art_80debf /></V><T style={s.s20}>{"Wrong → right"}</T><T style={s.s21}>{"2"}</T></V><V style={s.s15}><V style={s.s23} accessibilityLabel={"Skipped"}><Art_298264 /></V><T style={s.s20}>{"Wrong → wrong"}</T><T style={s.s21}>{"5"}</T></V></V><V style={s.s25}><V style={s.s7}><T style={s.s5}>{"Time per question"}</T><T style={s.s6}>{"avg 1:08"}</T></V><Art_72d6c5 /><T style={s.s24}>{"9 questions took over 3 minutes. 6 of those were Economy. You revisited 14 questions."}</T></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s7: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s8: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2 },
  s10: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.okInk, textAlign: 'right' },
  s11: { width: 70, justifyContent: 'center' },
  s12: { flex: 1, minWidth: 0, justifyContent: 'center' },
  s13: { width: 64, justifyContent: 'center' },
  s14: { flexDirection: 'row', gap: 10 },
  s15: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.badInk, textAlign: 'right' },
  s17: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, lineHeight: 20 },
  s18: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 10 },
  s19: { width: 20, height: 20, borderRadius: 999, backgroundColor: c.badT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s20: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, flex: 1 },
  s21: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flexShrink: 1 },
  s22: { width: 20, height: 20, borderRadius: 999, backgroundColor: c.okT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s23: { width: 20, height: 20, borderRadius: 999, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s24: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s25: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s26: { flex: 1, minHeight: 0 },
  s27: { paddingVertical: 12, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s28: { backgroundColor: c.bg, flex: 1 },
}));
