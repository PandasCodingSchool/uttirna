import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_34f6c7, Art_a7f52d, Art_e035c5 } from '../../ui/art';

export default function MistakesInlineScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s37}><V style={s.s4}><Press style={s.s0} onPress={back('mistakes')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Mistake notebook"}</T><T style={s.s2} numberOfLines={1}>{"64 questions"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s35} contentContainerStyle={s.s36}><V style={s.s28}><V style={s.s8}><T style={s.s5}>{"Economy · 2021 · missed 3×"}</T><V style={s.s6}><T style={s.s7}>{"Solving again"}</T></V></V><T style={s.s9}>{"Which one of the following best describes the term “Marginal Standing Facility”?"}</T><Press style={s.s14}><V style={s.s10}><T style={s.s11}>{"(‌a‌)"}</T></V><T style={s.s12}>{"A window for banks to borrow overnight from RBI against government securities, at a rate above repo"}</T><V style={s.s13}><Art_a7f52d /><T style={s.s11}>{"Correct"}</T></V></Press><Press style={s.s17}><V style={s.s10}><T style={s.s15}>{"(‌b‌)"}</T></V><T style={s.s16}>{"A scheme for small savers to deposit with RBI"}</T></Press><Press style={s.s20}><V style={s.s10}><T style={s.s18}>{"(‌c‌)"}</T></V><T style={s.s19}>{"The rate at which RBI lends to state governments"}</T><V style={s.s13}><Art_e035c5 /><T style={s.s18}>{"Your answer"}</T></V></Press><T style={s.s21}><T style={s.s22}>{"Why:"}</T>{" MSF lets banks borrow overnight beyond the repo window, at a penal rate above repo, against approved securities."}</T><V style={s.s27}><V style={s.s23}><T style={s.s24}>{"Still unsure"}</T></V><V style={s.s25}><T style={s.s26}>{"Got it, remove"}</T></V></V></V><V style={s.s32}><V style={s.s8}><T style={s.s5}>{"Environment · 2022 · last 5 days ago"}</T><V style={s.s29}><T style={s.s30}>{"Missed 2×"}</T></V></V><T style={s.s31}>{"Which of the following are Ramsar sites in India? 1. Ashtamudi Wetland 2. Sambhar Lake…"}</T></V><V style={s.s32}><V style={s.s8}><T style={s.s5}>{"Geography · 2023 · last 1 week ago"}</T><V style={s.s33}><T style={s.s34}>{"Missed 1×"}</T></V></V><T style={s.s31}>{"Consider the following pairs: Port — State…"}</T></V><V style={s.s32}><V style={s.s8}><T style={s.s5}>{"History · 2020 · last 1 week ago"}</T><V style={s.s33}><T style={s.s34}>{"Missed 1×"}</T></V></V><T style={s.s31}>{"With reference to the Bhakti movement, which saint composed in Kannada?"}</T></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut, flex: 1 },
  s6: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s7: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.priInk },
  s8: { gap: 8, flexDirection: 'row', alignItems: 'center' },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink, lineHeight: 24 },
  s10: { width: 26, flexShrink: 0 },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.okInk },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, flex: 1 },
  s13: { gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s14: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 2, borderColor: c.ok, backgroundColor: c.okT, flexDirection: 'row', alignItems: 'center' },
  s15: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.mut },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.mut, flex: 1 },
  s17: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.badInk },
  s19: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink, flex: 1 },
  s20: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 2, borderColor: c.bad, backgroundColor: c.badT, flexDirection: 'row', alignItems: 'center' },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 21 },
  s22: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 21 },
  s23: { flex: 1, height: 44, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s24: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s25: { flex: 1, height: 44, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.onPri },
  s27: { gap: 8, flexDirection: 'row' },
  s28: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 10 },
  s29: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.badT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s30: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.badInk },
  s31: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, lineHeight: 22 },
  s32: { gap: 6, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.ln },
  s33: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.sf2, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s34: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink2 },
  s35: { flex: 1, minHeight: 0 },
  s36: { paddingVertical: 12, paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s37: { backgroundColor: c.bg, flex: 1 },
}));
