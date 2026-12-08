import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_55226a, Art_593c49, Art_d75f69 } from '../../ui/art';

export default function TestFocusScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(1);
  const [g1, set_g1] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s32}><V style={s.s3}><T style={s.s0}>{"Q 14 of 100"}</T><T style={s.s1}>{"1:12:40"}</T><Press style={s.s2} onPress={go('test-question')} accessibilityLabel={"Exit focus mode"}><Art_55226a color={c.ink} /></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s25} contentContainerStyle={s.s26}><V><T style={s.s4}>{"With reference to the Finance Commission of India, consider the following statements:"}</T><V style={s.s9}><V style={s.s6}><T style={s.s7}>{"1."}</T><V style={s.s8}><T style={s.s5}>{"It is constituted under Article 280 of the Constitution."}</T></V></V><V style={s.s6}><T style={s.s7}>{"2."}</T><V style={s.s8}><T style={s.s5}>{"Its recommendations are binding on the Union Government."}</T></V></V><V style={s.s6}><T style={s.s7}>{"3."}</T><V style={s.s8}><T style={s.s5}>{"It is constituted every fifth year or earlier, as the President considers necessary."}</T></V></V></V><T style={s.s10}>{"Which of the statements given above are correct?"}</T></V><V style={s.s18} accessibilityLabel={"Options"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s14} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s11}><T style={s.s12}>{"(‌a‌)"}</T></V><T style={s.s13}>{"1 and 2 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g0(0)} style={s.s17} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s11}><T style={s.s15}>{"(‌a‌)"}</T></V><T style={s.s16}>{"1 and 2 only"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s14} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s11}><T style={s.s12}>{"(‌b‌)"}</T></V><T style={s.s13}>{"1 and 3 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g0(1)} style={s.s17} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s11}><T style={s.s15}>{"(‌b‌)"}</T></V><T style={s.s16}>{"1 and 3 only"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s14} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s11}><T style={s.s12}>{"(‌c‌)"}</T></V><T style={s.s13}>{"2 and 3 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g0(2)} style={s.s17} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s11}><T style={s.s15}>{"(‌c‌)"}</T></V><T style={s.s16}>{"2 and 3 only"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s14} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s11}><T style={s.s12}>{"(‌d‌)"}</T></V><T style={s.s13}>{"1, 2 and 3"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g0(3)} style={s.s17} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s11}><T style={s.s15}>{"(‌d‌)"}</T></V><T style={s.s16}>{"1, 2 and 3"}</T></Press>)}</V><V style={s.s24} accessibilityLabel={"How sure are you?"}><T style={s.s19}>{"How sure?"}</T>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s21} accessibilityRole="button" accessibilityState={{ selected: true }}><Art_593c49 /><T style={s.s20}>{"Sure"}</T></Press>) : (<Press onPress={() => set_g1(0)} style={s.s22} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s23}>{"Sure"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s21} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s20}>{"50-50"}</T><Art_593c49 /></Press>) : (<Press onPress={() => set_g1(1)} style={s.s22} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s23}>{"50-50"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s21} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s20}>{"Guess"}</T><Art_593c49 /></Press>) : (<Press onPress={() => set_g1(2)} style={s.s22} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s23}>{"Guess"}</T></Press>)}</V></ScrollView><V style={s.s31}><V style={s.s27}><T style={s.s28}>{"Previous"}</T></V><Press style={s.s29} onPress={go('test-question')}><T style={s.s30}>{"Save & next"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, flex: 1 },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.mut, fontVariant: ['tabular-nums'], flexShrink: 1 },
  s2: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s3: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexDirection: 'row', alignItems: 'center' },
  s4: { fontFamily: 'Manrope_400Regular', fontSize: 18, color: c.ink, lineHeight: 29, marginBottom: 8 },
  s5: { fontFamily: 'Manrope_400Regular', fontSize: 18, color: c.ink, lineHeight: 29, flexShrink: 1 },
  s6: { flexDirection: 'row' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 18, color: c.ink, lineHeight: 29, width: 22 },
  s8: { flex: 1 },
  s9: { marginBottom: 8 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 18, color: c.ink, lineHeight: 29 },
  s11: { width: 26, flexShrink: 0 },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
  s13: { fontFamily: 'Manrope_700Bold', fontSize: 17, color: c.ink, flex: 1 },
  s14: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, flexDirection: 'row', alignItems: 'center' },
  s15: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.mut },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, flex: 1 },
  s17: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s18: { gap: 8 },
  s19: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginRight: 4, flexShrink: 1 },
  s20: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk, textAlign: 'center' },
  s21: { height: 38, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1.5, borderColor: c.pri, backgroundColor: c.mist, gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s22: { height: 38, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center', flexShrink: 1 },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s24: { gap: 6, flexDirection: 'row', alignItems: 'center' },
  s25: { flex: 1, minHeight: 0 },
  s26: { paddingVertical: 20, paddingHorizontal: 24, gap: 18, flexGrow: 1 },
  s27: { height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s28: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s29: { flex: 1, height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s30: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s31: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s32: { backgroundColor: c.bg, flex: 1 },
}));
