import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_738a56, Art_80debf, Art_8157d9, Art_a7f52d, Art_d23ea2, Art_d5fb9e } from '../../ui/art';

export default function PracticeSolutionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="sf" bottom="sf">
      <V style={s.s33}><V style={s.s4}><Press style={s.s0} onPress={back('practice-question')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Solution"}</T><T style={s.s2} numberOfLines={1}>{"Polity · Prelims 2023 · Q 14"}</T></V><Press style={s.s0} accessibilityLabel={"Bookmark"}><Art_d5fb9e color={c.ink} /></Press><Press style={s.s0} accessibilityLabel={"Share"}><Art_738a56 color={c.ink} /></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s26} contentContainerStyle={s.s27}><V style={s.s9}><V style={s.s5} accessibilityLabel={"Right"}><Art_a7f52d /></V><V style={s.s8}><T style={s.s6}>{"Correct: (b) 1 and 3 only"}</T><T style={s.s7}>{"You answered (b) · 1 min 42 s · 64% of users got this right"}</T></V></V><V style={s.s13}><T style={s.s10}>{"Explanation"}</T><T style={s.s11}>{"Article 280 sets up the Finance Commission, which the President constitutes every fifth year or earlier. Its recommendations are "}<T style={s.s12}>{"advisory"}</T>{": the Union Government decides whether to accept them."}</T></V><V style={s.s13}><T style={s.s10}>{"Option by option"}</T><V style={s.s13}><V style={s.s17}><V style={s.s14} accessibilityLabel={"Wrong"}><Art_8157d9 /></V><T style={s.s15}><T style={s.s16}>{"(a)"}</T>{" Includes statement 2, which is wrong."}</T></V><V style={s.s17}><V style={s.s18} accessibilityLabel={"Right"}><Art_80debf /></V><T style={s.s15}><T style={s.s16}>{"(b)"}</T>{" Statements 1 and 3 match Article 280."}</T></V><V style={s.s17}><V style={s.s14} accessibilityLabel={"Wrong"}><Art_8157d9 /></V><T style={s.s15}><T style={s.s16}>{"(‌c‌)"}</T>{" and "}<T style={s.s16}>{"(d)"}</T>{" both include statement 2."}</T></V></V></V><V style={s.s22}><V style={s.s20}><Art_d23ea2 /><T style={s.s19}>{"Common trap"}</T></V><T style={s.s21}>{"“Constitutional body” does not mean “binding”. The GST Council’s recommendations aren’t binding either."}</T></V><V style={s.s13}><T style={s.s10}>{"Key takeaways"}</T><V><V style={s.s24}><T style={s.s25}>{"•"}</T><V style={s.s8}><T style={s.s23}>{"Article 280 · quasi-judicial · advisory"}</T></V></V><V style={s.s24}><T style={s.s25}>{"•"}</T><V style={s.s8}><T style={s.s23}>{"16th Finance Commission, chaired by Arvind Panagariya, covers 2026–31"}</T></V></V></V></V></ScrollView><V style={s.s32}><V style={s.s28}><T style={s.s29}>{"Similar questions"}</T></V><Press style={s.s30} onPress={go('practice-question')}><T style={s.s31}>{"Next question"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.sf, borderBottomWidth: 1, borderBottomColor: c.ln, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { width: 26, height: 26, borderRadius: 999, backgroundColor: c.okT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s8: { flex: 1 },
  s9: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s10: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink, lineHeight: 26 },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, lineHeight: 26 },
  s13: { gap: 6 },
  s14: { width: 20, height: 20, borderRadius: 999, backgroundColor: c.badT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 21, flexShrink: 1 },
  s16: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 21 },
  s17: { gap: 8, flexDirection: 'row' },
  s18: { width: 20, height: 20, borderRadius: 999, backgroundColor: c.okT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s19: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ambInk },
  s20: { gap: 8, flexDirection: 'row', alignItems: 'center' },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 21 },
  s22: { backgroundColor: c.ambT, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 22, flexShrink: 1 },
  s24: { flexDirection: 'row' },
  s25: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 22, width: 18 },
  s26: { flex: 1, minHeight: 0 },
  s27: { paddingVertical: 14, paddingHorizontal: 20, gap: 16, flexGrow: 1 },
  s28: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s29: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s30: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s31: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s32: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s33: { backgroundColor: c.bg, flex: 1 },
}));
