import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_a086fc } from '../../ui/art';

export default function PracticeFrequencyScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s40}><V style={s.s4}><Press style={s.s0} onPress={back('practice')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Which topics come up most"}</T><T style={s.s2} numberOfLines={1}>{"UPSC Prelims GS I · questions per year"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s35} contentContainerStyle={s.s36}><V style={s.s9}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"By topic"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"By topic"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"By subject"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"By subject"}</T></Press>)}</V><V style={s.s12}><Art_a086fc /><T style={s.s10}><T style={s.s11}>{"Biodiversity"}</T>{" has appeared in every paper since 2021, averaging 5–6 questions."}</T></V><V style={s.s28}><V style={s.s27}><V><V style={s.s16}><V style={s.s13}><T style={s.s14}>{"Topic"}</T></V><V style={s.s15}><T style={s.s14}>{"’21"}</T></V><V style={s.s15}><T style={s.s14}>{"’22"}</T></V><V style={s.s15}><T style={s.s14}>{"’23"}</T></V><V style={s.s15}><T style={s.s14}>{"’24"}</T></V><V style={s.s15}><T style={s.s14}>{"’25"}</T></V></V></V><V><V style={s.s16}><V style={s.s17}><T style={s.s18}>{"Biodiversity & conservation"}</T></V><V style={s.s21}><V style={s.s19}><T style={s.s20}>{"6"}</T></V></V><V style={s.s21}><V style={s.s22}><T style={s.s23}>{"5"}</T></V></V><V style={s.s21}><V style={s.s19}><T style={s.s20}>{"7"}</T></V></V><V style={s.s21}><V style={s.s22}><T style={s.s23}>{"4"}</T></V></V><V style={s.s21}><V style={s.s19}><T style={s.s20}>{"6"}</T></V></V></V><V style={s.s16}><V style={s.s17}><T style={s.s18}>{"Banking & monetary policy"}</T></V><V style={s.s21}><V style={s.s22}><T style={s.s23}>{"4"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V><V style={s.s21}><V style={s.s22}><T style={s.s23}>{"5"}</T></V></V><V style={s.s21}><V style={s.s22}><T style={s.s23}>{"4"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V></V><V style={s.s16}><V style={s.s17}><T style={s.s18}>{"Freedom struggle"}</T></V><V style={s.s21}><V style={s.s22}><T style={s.s23}>{"4"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V></V><V style={s.s16}><V style={s.s17}><T style={s.s18}>{"Fundamental Rights"}</T></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V><V style={s.s21}><V style={s.s26}><T style={s.s25}>{"1"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V></V><V style={s.s16}><V style={s.s17}><T style={s.s18}>{"Rivers & drainage"}</T></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V></V><V style={s.s16}><V style={s.s17}><T style={s.s18}>{"Biotechnology"}</T></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s26}><T style={s.s25}>{"1"}</T></V></V></V><V style={s.s16}><V style={s.s17}><T style={s.s18}>{"Art & culture"}</T></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"3"}</T></V></V><V style={s.s21}><V style={s.s26}><T style={s.s25}>{"1"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s24}><T style={s.s25}>{"2"}</T></V></V><V style={s.s21}><V style={s.s26}><T style={s.s25}>{"1"}</T></V></V></V></V></V></V><V style={s.s34}><T style={s.s29}>{"Fewer"}</T><V style={s.s30} /><V style={s.s31} /><V style={s.s32} /><V style={s.s33} /><T style={s.s29}>{"More"}</T></V></ScrollView><V style={s.s39}><Press style={s.s37} onPress={go('practice-question')}><T style={s.s38}>{"Practise Biodiversity PYQs"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s7: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s8: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s9: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flex: 1 },
  s11: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 20 },
  s12: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s13: { paddingBottom: 6, width: '40%', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut },
  s15: { paddingBottom: 6, justifyContent: 'center', flex: 1, minWidth: 0 },
  s16: { flexDirection: 'row' },
  s17: { paddingTop: 3, paddingRight: 6, paddingBottom: 3, width: '40%', justifyContent: 'center' },
  s18: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink, lineHeight: 16 },
  s19: { height: 34, borderRadius: 8, backgroundColor: c.priInk, alignItems: 'center', justifyContent: 'center' },
  s20: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.bg },
  s21: { padding: 3, justifyContent: 'center', flex: 1, minWidth: 0 },
  s22: { height: 34, borderRadius: 8, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.onPri },
  s24: { height: 34, borderRadius: 8, backgroundColor: c.mist, alignItems: 'center', justifyContent: 'center' },
  s25: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  s26: { height: 34, borderRadius: 8, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  s27: { width: '100%' },
  s28: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, gap: 8 },
  s29: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, flexShrink: 1 },
  s30: { width: 16, height: 16, borderRadius: 4, backgroundColor: c.sf2 },
  s31: { width: 16, height: 16, borderRadius: 4, backgroundColor: c.mist },
  s32: { width: 16, height: 16, borderRadius: 4, backgroundColor: c.pri },
  s33: { width: 16, height: 16, borderRadius: 4, backgroundColor: c.priInk },
  s34: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s35: { flex: 1, minHeight: 0 },
  s36: { paddingVertical: 8, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s37: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s38: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s39: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s40: { backgroundColor: c.bg, flex: 1 },
}));
