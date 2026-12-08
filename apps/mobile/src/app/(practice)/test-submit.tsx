import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_54b76e, Art_55226a, Art_593c49, Art_88a6d4, Art_9789a0, Art_d5fb9e, Art_d75f69 } from '../../ui/art';

export default function TestSubmitScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  const [g1, set_g1] = useState(1);
  const [g2, set_g2] = useState(0);
  return (
    <Screen top="sf" bottom="sf">
      <V style={s.s73}><V style={s.s4}><Press style={s.s0} onPress={go('test-pause')} accessibilityLabel={"Pause test"}><Art_88a6d4 color={c.ink} /></Press><T style={s.s1}>{"Prelims 2023 · GS I"}</T><V style={s.s2} accessibilityLabel={"Time left 1 hour 12 minutes"}><T style={s.s3}>{"1:12:40"}</T></V><Press style={s.s0} onPress={go('test-focus')} accessibilityLabel={"Focus mode"}><Art_55226a color={c.ink} /></Press></V><V style={s.s16}><V style={s.s5} accessibilityLabel={"Question 10, answered"}><T style={s.s6}>{"10"}</T></V><V style={s.s5} accessibilityLabel={"Question 11, answered"}><T style={s.s6}>{"11"}</T></V><V style={s.s9} accessibilityLabel={"Question 12, marked for review"}><T style={s.s7}>{"12"}</T><V style={s.s8} /></V><V style={s.s10} accessibilityLabel={"Question 13, not answered"}><T style={s.s11}>{"13"}</T></V><V style={s.s12} accessibilityLabel={"Question 14, current"}><T style={s.s13}>{"14"}</T></V><V style={s.s10} accessibilityLabel={"Question 15, not answered"}><T style={s.s11}>{"15"}</T></V><V style={s.s10} accessibilityLabel={"Question 16, not answered"}><T style={s.s11}>{"16"}</T></V><Press style={s.s14} onPress={go('test-palette')}><T style={s.s15}>{"All"}</T></Press></V><V style={s.s26}><T style={s.s17}>{"Polity · Q 14 of 100"}</T><V style={s.s25}><V style={s.s24} accessibilityLabel={"Question language"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s18} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s19}>{"EN"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s20} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s21}>{"EN"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s18} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s22}>{"हिं"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s20} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s23}>{"हिं"}</T></Press>)}</V><Press style={s.s0} onPress={go('practice-textsize')} accessibilityLabel={"Text size"}><Art_54b76e color={c.ink} /></Press><Press style={s.s0} accessibilityLabel={"Bookmark"}><Art_d5fb9e color={c.ink} /></Press></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s48} contentContainerStyle={s.s49}><V><T style={s.s27}>{"With reference to the Finance Commission of India, consider the following statements:"}</T><V style={s.s32}><V style={s.s29}><T style={s.s30}>{"1."}</T><V style={s.s31}><T style={s.s28}>{"It is constituted under Article 280 of the Constitution."}</T></V></V><V style={s.s29}><T style={s.s30}>{"2."}</T><V style={s.s31}><T style={s.s28}>{"Its recommendations are binding on the Union Government."}</T></V></V><V style={s.s29}><T style={s.s30}>{"3."}</T><V style={s.s31}><T style={s.s28}>{"It is constituted every fifth year or earlier, as the President considers necessary."}</T></V></V></V><T style={s.s33}>{"Which of the statements given above are correct?"}</T></V><V style={s.s41} accessibilityLabel={"Options"}>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s37} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s34}><T style={s.s35}>{"(‌a‌)"}</T></V><T style={s.s36}>{"1 and 2 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g1(0)} style={s.s40} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s34}><T style={s.s38}>{"(‌a‌)"}</T></V><T style={s.s39}>{"1 and 2 only"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s37} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s34}><T style={s.s35}>{"(‌b‌)"}</T></V><T style={s.s36}>{"1 and 3 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g1(1)} style={s.s40} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s34}><T style={s.s38}>{"(‌b‌)"}</T></V><T style={s.s39}>{"1 and 3 only"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s37} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s34}><T style={s.s35}>{"(‌c‌)"}</T></V><T style={s.s36}>{"2 and 3 only"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g1(2)} style={s.s40} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s34}><T style={s.s38}>{"(‌c‌)"}</T></V><T style={s.s39}>{"2 and 3 only"}</T></Press>)}{g1 === 3 ? (<Press onPress={() => set_g1(3)} style={s.s37} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s34}><T style={s.s35}>{"(‌d‌)"}</T></V><T style={s.s36}>{"1, 2 and 3"}</T><Art_d75f69 /></Press>) : (<Press onPress={() => set_g1(3)} style={s.s40} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s34}><T style={s.s38}>{"(‌d‌)"}</T></V><T style={s.s39}>{"1, 2 and 3"}</T></Press>)}</V><V style={s.s47} accessibilityLabel={"How sure are you?"}><T style={s.s42}>{"How sure?"}</T>{g2 === 0 ? (<Press onPress={() => set_g2(0)} style={s.s44} accessibilityRole="button" accessibilityState={{ selected: true }}><Art_593c49 /><T style={s.s43}>{"Sure"}</T></Press>) : (<Press onPress={() => set_g2(0)} style={s.s45} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s46}>{"Sure"}</T></Press>)}{g2 === 1 ? (<Press onPress={() => set_g2(1)} style={s.s44} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s43}>{"50-50"}</T><Art_593c49 /></Press>) : (<Press onPress={() => set_g2(1)} style={s.s45} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s46}>{"50-50"}</T></Press>)}{g2 === 2 ? (<Press onPress={() => set_g2(2)} style={s.s44} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s43}>{"Guess"}</T><Art_593c49 /></Press>) : (<Press onPress={() => set_g2(2)} style={s.s45} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s46}>{"Guess"}</T></Press>)}</V></ScrollView><V style={s.s55}><V style={s.s50} accessibilityLabel={"Mark for review"}><Art_9789a0 /></V><V style={s.s51}><T style={s.s52}>{"Clear"}</T></V><Press style={s.s53} onPress={go('test-submit')}><T style={s.s54}>{"Save & next"}</T></Press></V><V style={s.s56} /><V style={s.s57}><V style={s.s72}><V style={s.s60}><T style={s.s58}>{"Submit your test?"}</T><T style={s.s59}>{"You still have 1 h 12 min. You can’t change answers after submitting."}</T></V><V style={s.s68}><V style={s.s66}><V style={s.s63}><T style={s.s61}>{"82"}</T><T style={s.s62}>{"answered"}</T></V></V><V style={s.s66}><V style={s.s64}><T style={s.s61}>{"18"}</T><T style={s.s62}>{"not answered"}</T></V></V><V style={s.s66}><V style={s.s65}><T style={s.s61}>{"6"}</T><T style={s.s62}>{"for review"}</T></V></V></V><Press style={s.s69} onPress={go('test-palette')}><T style={s.s70}>{"Review 6 marked"}</T></Press><Press style={s.s71} onPress={go('report-summary')}><T style={s.s54}>{"Submit test"}</T></Press></V></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flex: 1 },
  s2: { backgroundColor: c.ambT, paddingVertical: 5, paddingHorizontal: 10, borderRadius: 10, flexShrink: 1 },
  s3: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ambInk, fontVariant: ['tabular-nums'] },
  s4: { flexShrink: 0, gap: 6, paddingTop: 10, paddingRight: 8, paddingBottom: 4, paddingLeft: 8, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s5: { minWidth: 36, height: 36, borderRadius: 10, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri },
  s7: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ambInk },
  s8: { position: 'absolute', top: -5, right: -5, width: 16, height: 16, borderRadius: 999, backgroundColor: c.amb, borderWidth: 2, borderColor: c.sf },
  s9: { minWidth: 36, height: 36, borderRadius: 10, borderWidth: 1.5, borderColor: c.ambLine, borderStyle: 'dashed', backgroundColor: c.ambT, alignItems: 'center', justifyContent: 'center' },
  s10: { minWidth: 36, height: 36, borderRadius: 10, borderWidth: 1.5, borderColor: c.ln2, alignItems: 'center', justifyContent: 'center' },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s12: { minWidth: 36, height: 36, borderRadius: 10, borderWidth: 2, borderColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  s14: { minWidth: 44, height: 36, borderRadius: 10, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center', flexShrink: 1 },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink },
  s16: { flexShrink: 0, gap: 6, paddingTop: 4, paddingRight: 16, paddingBottom: 10, paddingLeft: 16, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s17: { fontFamily: 'Manrope_600SemiBold', fontSize: 12, color: c.mut, flexShrink: 1 },
  s18: { height: 32, minWidth: 44, borderRadius: 16, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center', flexShrink: 1 },
  s19: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s20: { height: 32, minWidth: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center', flexShrink: 1 },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center' },
  s22: { fontFamily: 'Mukta_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s23: { fontFamily: 'Mukta_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center' },
  s24: { backgroundColor: c.sf2, borderRadius: 18, padding: 3, flexDirection: 'row' },
  s25: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s26: { flexShrink: 0, paddingRight: 8, paddingLeft: 16, borderTopWidth: 1, borderTopColor: c.ln, borderBottomWidth: 1, borderBottomColor: c.ln, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s27: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27, marginBottom: 8 },
  s28: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27, flexShrink: 1 },
  s29: { flexDirection: 'row' },
  s30: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27, width: 22 },
  s31: { flex: 1 },
  s32: { marginBottom: 8 },
  s33: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27 },
  s34: { width: 26, flexShrink: 0 },
  s35: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
  s36: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, flex: 1 },
  s37: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, flexDirection: 'row', alignItems: 'center' },
  s38: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.mut },
  s39: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink, flex: 1 },
  s40: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s41: { gap: 8 },
  s42: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginRight: 4, flexShrink: 1 },
  s43: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk, textAlign: 'center' },
  s44: { height: 38, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1.5, borderColor: c.pri, backgroundColor: c.mist, gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s45: { height: 38, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center', flexShrink: 1 },
  s46: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s47: { gap: 6, flexDirection: 'row', alignItems: 'center' },
  s48: { flex: 1, minHeight: 0 },
  s49: { paddingTop: 12, paddingRight: 20, paddingBottom: 8, paddingLeft: 20, gap: 12, flexGrow: 1 },
  s50: { width: 48, height: 48, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, alignItems: 'center', justifyContent: 'center' },
  s51: { height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s52: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s53: { flex: 1, height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s54: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s55: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s56: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: c.scrim },
  s57: { position: 'absolute', top: 0, bottom: 0, left: 20, right: 20, justifyContent: 'center' },
  s58: { fontFamily: 'Manrope_800ExtraBold', fontSize: 21, color: c.ink },
  s59: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2 },
  s60: { gap: 4 },
  s61: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink, textAlign: 'center' },
  s62: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.ink2, textAlign: 'center' },
  s63: { paddingVertical: 12, paddingHorizontal: 4, borderRadius: 12, backgroundColor: c.mist },
  s64: { paddingVertical: 12, paddingHorizontal: 4, borderRadius: 12, backgroundColor: c.sf2 },
  s65: { paddingVertical: 12, paddingHorizontal: 4, borderRadius: 12, backgroundColor: c.ambT },
  s66: { flex: 1, minWidth: 0 },
  s67: { flexDirection: 'row', gap: 8 },
  s68: { gap: 8, flexDirection: 'row' },
  s69: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s70: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s71: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s72: { backgroundColor: c.sf, borderRadius: 22, paddingTop: 22, paddingRight: 20, paddingBottom: 18, paddingLeft: 20, gap: 14, boxShadow: `0px 12px 32px ${c.shadow}` },
  s73: { backgroundColor: c.bg, flex: 1 },
}));
