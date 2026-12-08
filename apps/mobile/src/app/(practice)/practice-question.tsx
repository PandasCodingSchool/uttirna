import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_54b76e, Art_d5fb9e, Art_d75f69, Art_e02685, Art_f1e90e } from '../../ui/art';

export default function PracticeQuestionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  const [g1, set_g1] = useState(1);
  return (
    <Screen top="sf" bottom="sf">
      <V style={s.s37}><V style={s.s5}><Press style={s.s0} onPress={back('practice')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Polity · Practice"}</T><T style={s.s2} numberOfLines={1}>{"Prelims 2023 · Q 14 · 6 of 25"}</T></V><T style={s.s4}>{"Untimed"}</T></V><V style={s.s14}><V style={s.s12} accessibilityLabel={"Question language"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s7}>{"EN"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s8} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s9}>{"EN"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s10}>{"हिं"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s8} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s11}>{"हिं"}</T></Press>)}</V><V style={s.s13}><Press style={s.s0} onPress={go('practice-textsize')} accessibilityLabel={"Text size"}><Art_54b76e color={c.ink} /></Press><Press style={s.s0} accessibilityLabel={"Bookmark question"}><Art_d5fb9e color={c.ink} /></Press><Press style={s.s0} onPress={go('report-question')} accessibilityLabel={"Report a problem"}><Art_f1e90e color={c.ink} /></Press></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s30} contentContainerStyle={s.s31}><V><T style={s.s15}>{"With reference to the Finance Commission of India, consider the following statements:"}</T><V style={s.s20}><V style={s.s17}><T style={s.s18}>{"1."}</T><V style={s.s19}><T style={s.s16}>{"It is constituted under Article 280 of the Constitution."}</T></V></V><V style={s.s17}><T style={s.s18}>{"2."}</T><V style={s.s19}><T style={s.s16}>{"Its recommendations are binding on the Union Government."}</T></V></V><V style={s.s17}><T style={s.s18}>{"3."}</T><V style={s.s19}><T style={s.s16}>{"It is constituted every fifth year or earlier, as the President considers necessary."}</T></V></V></V><T style={s.s21}>{"Which of the statements given above are correct?"}</T></V><V style={s.s29} accessibilityLabel={"Options"}>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s25} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s22}><T style={s.s23}>{"(‌a‌)"}</T></V><T style={s.s24}>{"1 and 2 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g1(0)} style={s.s28} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s22}><T style={s.s26}>{"(‌a‌)"}</T></V><T style={s.s27}>{"1 and 2 only"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s25} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s22}><T style={s.s23}>{"(‌b‌)"}</T></V><T style={s.s24}>{"1 and 3 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g1(1)} style={s.s28} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s22}><T style={s.s26}>{"(‌b‌)"}</T></V><T style={s.s27}>{"1 and 3 only"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s25} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s22}><T style={s.s23}>{"(‌c‌)"}</T></V><T style={s.s24}>{"2 and 3 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g1(2)} style={s.s28} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s22}><T style={s.s26}>{"(‌c‌)"}</T></V><T style={s.s27}>{"2 and 3 only"}</T></Press>)}{g1 === 3 ? (<Press onPress={() => set_g1(3)} style={s.s25} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s22}><T style={s.s23}>{"(‌d‌)"}</T></V><T style={s.s24}>{"1, 2 and 3"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g1(3)} style={s.s28} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s22}><T style={s.s26}>{"(‌d‌)"}</T></V><T style={s.s27}>{"1, 2 and 3"}</T></Press>)}</V></ScrollView><V style={s.s36}><Press style={s.s32} onPress={go('practice-solution')}><T style={s.s33}>{"Similar"}</T></Press><Press style={s.s34} onPress={go('practice-solution')}><T style={s.s35}>{"Check answer"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, marginRight: 12, flexShrink: 1 },
  s5: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.sf, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s6: { height: 32, minWidth: 44, borderRadius: 16, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s8: { height: 32, minWidth: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  s9: { fontFamily: 'Manrope_600SemiBold', fontSize: 15, color: c.ink2, textAlign: 'center' },
  s10: { fontFamily: 'Mukta_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s11: { fontFamily: 'Mukta_600SemiBold', fontSize: 15, color: c.ink2, textAlign: 'center' },
  s12: { backgroundColor: c.sf2, borderRadius: 18, padding: 3, flexDirection: 'row', flexShrink: 1 },
  s13: { flexDirection: 'row', flexShrink: 1 },
  s14: { flexShrink: 0, paddingTop: 2, paddingRight: 8, paddingBottom: 2, paddingLeft: 16, borderBottomWidth: 1, borderBottomColor: c.ln, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27, marginBottom: 8 },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27, flexShrink: 1 },
  s17: { flexDirection: 'row' },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27, width: 22 },
  s19: { flex: 1 },
  s20: { marginBottom: 8 },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27 },
  s22: { width: 26, flexShrink: 0 },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
  s24: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, flex: 1 },
  s25: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, flexDirection: 'row', alignItems: 'center' },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.mut },
  s27: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink, flex: 1 },
  s28: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s29: { gap: 8 },
  s30: { flex: 1, minHeight: 0 },
  s31: { paddingVertical: 14, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s32: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s33: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s34: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s35: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s36: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s37: { backgroundColor: c.bg, flex: 1 },
}));
