import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_54b76e, Art_d5fb9e, Art_e02685, Art_f1e90e } from '../../ui/art';

export default function PracticeTextsizeScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  const [g1, set_g1] = useState(1);
  return (
    <Screen top="sf" bottom="sf">
      <V style={s.s59}><V style={s.s5}><Press style={s.s0} onPress={back('practice')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Polity · Practice"}</T><T style={s.s2} numberOfLines={1}>{"Prelims 2023 · Q 14 · 6 of 25"}</T></V><T style={s.s4}>{"Untimed"}</T></V><V style={s.s14}><V style={s.s12} accessibilityLabel={"Question language"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s7}>{"EN"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s8} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s9}>{"EN"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s10}>{"हिं"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s8} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s11}>{"हिं"}</T></Press>)}</V><V style={s.s13}><Press style={s.s0} onPress={go('practice-textsize')} accessibilityLabel={"Text size"}><Art_54b76e color={c.ink} /></Press><Press style={s.s0} accessibilityLabel={"Bookmark question"}><Art_d5fb9e color={c.ink} /></Press><Press style={s.s0} onPress={go('report-question')} accessibilityLabel={"Report a problem"}><Art_f1e90e color={c.ink} /></Press></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s27} contentContainerStyle={s.s28}><V><T style={s.s15}>{"With reference to the Finance Commission of India, consider the following statements:"}</T><V style={s.s20}><V style={s.s17}><T style={s.s18}>{"1."}</T><V style={s.s19}><T style={s.s16}>{"It is constituted under Article 280 of the Constitution."}</T></V></V><V style={s.s17}><T style={s.s18}>{"2."}</T><V style={s.s19}><T style={s.s16}>{"Its recommendations are binding on the Union Government."}</T></V></V><V style={s.s17}><T style={s.s18}>{"3."}</T><V style={s.s19}><T style={s.s16}>{"It is constituted every fifth year or earlier, as the President considers necessary."}</T></V></V></V><T style={s.s21}>{"Which of the statements given above are correct?"}</T></V><V style={s.s26} accessibilityLabel={"Options"}><Press style={s.s25}><V style={s.s22}><T style={s.s23}>{"(‌a‌)"}</T></V><T style={s.s24}>{"1 and 2 only"}</T></Press><Press style={s.s25}><V style={s.s22}><T style={s.s23}>{"(‌b‌)"}</T></V><T style={s.s24}>{"1 and 3 only"}</T></Press><Press style={s.s25}><V style={s.s22}><T style={s.s23}>{"(‌c‌)"}</T></V><T style={s.s24}>{"2 and 3 only"}</T></Press><Press style={s.s25}><V style={s.s22}><T style={s.s23}>{"(‌d‌)"}</T></V><T style={s.s24}>{"1, 2 and 3"}</T></Press></V></ScrollView><V style={s.s31}><V style={s.s29}><T style={s.s30}>{"Check answer"}</T></V></V><V style={s.s32} /><V style={s.s58}><V style={s.s33} /><T style={s.s34}>{"Reading"}</T><V style={s.s41}><T style={s.s35}>{"A"}</T><V style={s.s39} accessibilityLabel={"Question text size"}><V style={s.s37}><V style={s.s36} /></V><V style={s.s38} /></V><T style={s.s40}>{"A"}</T></V><V style={s.s44}><T style={s.s42}>{"85%"}</T><T style={s.s43}>{"115%"}</T><T style={s.s42}>{"150%"}</T></V><V><T style={s.s45}>{"Line spacing"}</T><V style={s.s50}>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s46} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s47}>{"Compact"}</T></Press>) : (<Press onPress={() => set_g1(0)} style={s.s48} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s49}>{"Compact"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s46} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s47}>{"Comfortable"}</T></Press>) : (<Press onPress={() => set_g1(1)} style={s.s48} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s49}>{"Comfortable"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s46} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s47}>{"Airy"}</T></Press>) : (<Press onPress={() => set_g1(2)} style={s.s48} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s49}>{"Airy"}</T></Press>)}</V></V><V style={s.s55}><V style={s.s19}><V><T style={s.s51}>{"Show both languages"}</T></V><V><T style={s.s52}>{"English with हिंदी below each statement"}</T></V></V><Press style={s.s54} accessibilityLabel={"Show both languages"}><V style={s.s53} /></Press></V><Press style={s.s56} onPress={go('practice-question')}><T style={s.s57}>{"Done"}</T></Press></V></V>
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
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 19.5, color: c.ink, lineHeight: 33, marginBottom: 8 },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 19.5, color: c.ink, lineHeight: 33, flexShrink: 1 },
  s17: { flexDirection: 'row' },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 19.5, color: c.ink, lineHeight: 33, width: 22 },
  s19: { flex: 1 },
  s20: { marginBottom: 8 },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 19.5, color: c.ink, lineHeight: 33 },
  s22: { width: 26, flexShrink: 0 },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.mut },
  s24: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink, flex: 1 },
  s25: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s26: { gap: 8 },
  s27: { flex: 1, minHeight: 0 },
  s28: { paddingVertical: 14, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s29: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s30: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.mut },
  s31: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s32: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: c.scrim },
  s33: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.ln2, flexShrink: 0 },
  s34: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  s35: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flexShrink: 1 },
  s36: { width: '46%', height: 6, borderRadius: 3, backgroundColor: c.pri },
  s37: { height: 6, flex: 1, borderRadius: 3, backgroundColor: c.ln },
  s38: { position: 'absolute', left: '46%', marginLeft: -13, width: 26, height: 26, borderRadius: 999, backgroundColor: c.sf, borderWidth: 3, borderColor: c.pri },
  s39: { flex: 1, height: 44, flexDirection: 'row', alignItems: 'center' },
  s40: { fontFamily: 'Manrope_700Bold', fontSize: 22, color: c.ink, flexShrink: 1 },
  s41: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s42: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, flexShrink: 1 },
  s43: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink, flexShrink: 1 },
  s44: { flexDirection: 'row', justifyContent: 'space-between' },
  s45: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, marginBottom: 8 },
  s46: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s47: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s48: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s49: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s50: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s51: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s52: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s53: { position: 'absolute', left: 4, top: 4, width: 20, height: 20, borderRadius: 999, backgroundColor: c.mut },
  s54: { width: 52, height: 32, borderRadius: 16, borderWidth: 2, borderColor: c.ln2, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s55: { gap: 12, minHeight: 52, flexDirection: 'row', alignItems: 'center' },
  s56: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s57: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s58: { position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '88%', backgroundColor: c.sf, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 10, paddingRight: 20, paddingBottom: 20, paddingLeft: 20, gap: 14, overflow: 'hidden', boxShadow: `0px -8px 24px ${c.shadow}` },
  s59: { backgroundColor: c.bg, flex: 1 },
}));
