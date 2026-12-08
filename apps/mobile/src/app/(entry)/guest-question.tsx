import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_194f3a, Art_32d8b0, Art_e02685 } from '../../ui/art';

export default function GuestQuestionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(1);
  return (
    <Screen top="sf" bottom="bg">
      <V style={s.s46}><V style={s.s11}><Press style={s.s0} onPress={go('guest-language')} accessibilityLabel={"Exit practice"}><Art_e02685 color={c.ink} /></Press><V style={s.s3}><T style={s.s1}>{"Practice · 3 of 5"}</T><T style={s.s2}>{"Geography · PYQ"}</T></V><V style={s.s10} accessibilityLabel={"Question language"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"EN"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"EN"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s8}>{"मरा"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s9}>{"मरा"}</T></Press>)}</V></V><V style={s.s17}><V style={s.s15}><V style={s.s12} /></V><V style={s.s15}><V style={s.s12} /></V><V style={s.s15}><V style={s.s13} /></V><V style={s.s15}><V style={s.s14} /></V><V style={s.s15}><V style={s.s14} /></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s3} contentContainerStyle={s.s39}><T style={s.s18}>{"खालीलपैकी कोणती नदी पश्चिमेकडे वाहत जाऊन अरबी समुद्राला मिळते?"}</T><V style={s.s32}><V style={s.s22}><V style={s.s19}><T style={s.s20}>{"(a)"}</T></V><T style={s.s21}>{"गोदावरी"}</T></V><V style={s.s27}><V style={s.s19}><T style={s.s23}>{"(b)"}</T></V><T style={s.s24}>{"कृष्णा"}</T><V style={s.s26}><Art_32d8b0 color={c.badInk} /><T style={s.s25}>{"तुमचे उत्तर"}</T></V></V><V style={s.s31}><V style={s.s19}><T style={s.s28}>{"(‌c‌)"}</T></V><T style={s.s29}>{"नर्मदा"}</T><V style={s.s26}><Art_194f3a color={c.okInk} /><T style={s.s30}>{"बरोबर उत्तर"}</T></V></V><V style={s.s22}><V style={s.s19}><T style={s.s20}>{"(d)"}</T></V><T style={s.s21}>{"महानदी"}</T></V></V><V style={s.s38}><T style={s.s33}>{"स्पष्टीकरण"}</T><T style={s.s34}>{"नर्मदा आणि तापी पश्चिमेकडे खचदरीतून वाहत अरबी समुद्राला मिळतात. गोदावरी, कृष्णा आणि महानदी पूर्वेकडे वाहत बंगालच्या उपसागराला मिळतात."}</T><V style={s.s35}><T style={s.s36}><T style={s.s37}>{"Common trap:"}</T>{" Krishna starts in the west (Mahabaleshwar) but flows east."}</T></V></V></ScrollView><V style={s.s40}><T style={s.s41}>{"Guest mode: your answers aren’t saved yet."}</T></V><V style={s.s45}><V style={s.s42}><T style={s.s1}>{"Similar questions"}</T></V><Press style={s.s43} onPress={go('guest-score')}><T style={s.s44}>{"Next question"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1 },
  s4: { height: 34, minWidth: 48, borderRadius: 16, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.onPri, textAlign: 'center' },
  s6: { height: 34, minWidth: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s8: { fontFamily: 'Mukta_700Bold', fontSize: 15, color: c.onPri, textAlign: 'center' },
  s9: { fontFamily: 'Mukta_600SemiBold', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s10: { backgroundColor: c.sf2, borderRadius: 18, padding: 3, marginRight: 4, flexDirection: 'row', flexShrink: 1 },
  s11: { gap: 6, paddingTop: 10, paddingRight: 8, paddingBottom: 4, paddingLeft: 8, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s12: { height: 5, borderRadius: 3, backgroundColor: c.pri },
  s13: { height: 5, borderRadius: 3, backgroundColor: c.ink },
  s14: { height: 5, borderRadius: 3, backgroundColor: c.ln },
  s15: { flex: 1, minWidth: 0 },
  s16: { flexDirection: 'row', gap: 4 },
  s17: { gap: 4, paddingRight: 16, paddingBottom: 10, paddingLeft: 16, backgroundColor: c.sf, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row' },
  s18: { fontFamily: 'Mukta_400Regular', fontSize: 19, color: c.ink, lineHeight: 30 },
  s19: { width: 26 },
  s20: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink2 },
  s21: { fontFamily: 'Mukta_400Regular', fontSize: 17, color: c.ink2 },
  s22: { minHeight: 48, gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln, borderRadius: 12, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.badInk },
  s24: { fontFamily: 'Mukta_400Regular', fontSize: 17, color: c.ink, flex: 1 },
  s25: { fontFamily: 'Mukta_700Bold', fontSize: 14, color: c.badInk },
  s26: { gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s27: { minHeight: 48, gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderWidth: 2, borderColor: c.bad, borderRadius: 12, backgroundColor: c.badT, flexDirection: 'row', alignItems: 'center' },
  s28: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.okInk },
  s29: { fontFamily: 'Mukta_600SemiBold', fontSize: 17, color: c.ink, flex: 1 },
  s30: { fontFamily: 'Mukta_700Bold', fontSize: 14, color: c.okInk },
  s31: { minHeight: 48, gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderWidth: 2, borderColor: c.ok, borderRadius: 12, backgroundColor: c.okT, flexDirection: 'row', alignItems: 'center' },
  s32: { gap: 8 },
  s33: { fontFamily: 'Mukta_700Bold', fontSize: 16, color: c.ink },
  s34: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, lineHeight: 26, marginTop: 4 },
  s35: { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: c.sf2 },
  s36: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s37: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ambInk },
  s38: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16 },
  s39: { paddingTop: 14, paddingRight: 20, paddingBottom: 8, paddingLeft: 20, gap: 10, flexGrow: 1 },
  s40: { paddingTop: 8, paddingRight: 16, paddingLeft: 16 },
  s41: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, textAlign: 'center' },
  s42: { height: 54, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s43: { flex: 1, height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s44: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
  s45: { gap: 8, paddingTop: 8, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, flexDirection: 'row' },
  s46: { backgroundColor: c.bg, flex: 1 },
}));
