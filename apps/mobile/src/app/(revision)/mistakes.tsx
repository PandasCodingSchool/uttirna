import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_f524ca } from '../../ui/art';

export default function MistakesScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s24}><V style={s.s4}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Mistake notebook"}</T><T style={s.s2} numberOfLines={1}>{"64 questions · 19 from your last test"}</T></V><Press style={s.s0} onPress={go('search')} accessibilityLabel={"Search mistakes"}><Art_f524ca color={c.ink} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s9} contentContainerStyle={s.s10}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"All 64"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"All 64"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Missed 2+ · 21"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Missed 2+ · 21"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Economy"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Economy"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Polity"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Polity"}</T></Press>)}{g0 === 4 ? (<Press onPress={() => set_g0(4)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Environment"}</T></Press>) : (<Press onPress={() => set_g0(4)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Environment"}</T></Press>)}</ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s19} contentContainerStyle={s.s20}><Press style={s.s16} onPress={go('mistakes-inline')}><V style={s.s14}><T style={s.s11}>{"Economy · 2021 · last 2 days ago"}</T><V style={s.s12}><T style={s.s13}>{"Missed 3×"}</T></V></V><T style={s.s15}>{"Which one of the following best describes the term “Marginal Standing Facility”?"}</T></Press><Press style={s.s16} onPress={go('mistakes-inline')}><V style={s.s14}><T style={s.s11}>{"Polity · 2023 · last 4 days ago"}</T><V style={s.s12}><T style={s.s13}>{"Missed 2×"}</T></V></V><T style={s.s15}>{"With reference to the Finance Commission of India, consider the following statements…"}</T></Press><V style={s.s16}><V style={s.s14}><T style={s.s11}>{"Environment · 2022 · last 5 days ago"}</T><V style={s.s12}><T style={s.s13}>{"Missed 2×"}</T></V></V><T style={s.s15}>{"Which of the following are Ramsar sites in India? 1. Ashtamudi Wetland 2. Sambhar Lake…"}</T></V><V style={s.s16}><V style={s.s14}><T style={s.s11}>{"Geography · 2023 · last 1 week ago"}</T><V style={s.s17}><T style={s.s18}>{"Missed 1×"}</T></V></V><T style={s.s15}>{"Consider the following pairs: Port — State…"}</T></V><V style={s.s16}><V style={s.s14}><T style={s.s11}>{"History · 2020 · last 1 week ago"}</T><V style={s.s17}><T style={s.s18}>{"Missed 1×"}</T></V></V><T style={s.s15}>{"With reference to the Bhakti movement, which saint composed in Kannada?"}</T></V></ScrollView><V style={s.s23}><Press style={s.s21} onPress={go('srs-session')}><T style={s.s22}>{"Practise missed 2+ (21)"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s7: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s8: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s9: { flexShrink: 0, flexGrow: 0 },
  s10: { paddingVertical: 6, paddingHorizontal: 20, gap: 8, flexDirection: 'row' },
  s11: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut, flex: 1 },
  s12: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.badT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s13: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.badInk },
  s14: { gap: 8, flexDirection: 'row', alignItems: 'center' },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, lineHeight: 22 },
  s16: { gap: 6, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.ln },
  s17: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.sf2, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s18: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink2 },
  s19: { flex: 1, minHeight: 0 },
  s20: { paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s21: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s22: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s23: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s24: { backgroundColor: c.bg, flex: 1 },
}));
