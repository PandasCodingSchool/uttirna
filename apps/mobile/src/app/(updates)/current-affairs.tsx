import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_f524ca } from '../../ui/art';

export default function CurrentAffairsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s19}><V style={s.s3}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Current affairs"}</T></V><Press style={s.s0} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s8} contentContainerStyle={s.s9}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Today"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Today"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"This week"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"This week"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Economy"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Economy"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Environment"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Environment"}</T></Press>)}{g0 === 4 ? (<Press onPress={() => set_g0(4)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Polity"}</T></Press>) : (<Press onPress={() => set_g0(4)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Polity"}</T></Press>)}</ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s17} contentContainerStyle={s.s18}><Press style={s.s16} onPress={go('ca-article')}><V style={s.s15}><V style={s.s12}><V style={s.s10}><T style={s.s11}>{"Economy"}</T></V></V><T style={s.s13}>{"Monetary policy review: what repo, SDF and MSF each do"}</T><T style={s.s14}>{"8 Dec · 4 min read · 3 linked PYQs"}</T></V></Press><Press style={s.s16} onPress={go('ca-article')}><V style={s.s15}><V style={s.s12}><V style={s.s10}><T style={s.s11}>{"Environment"}</T></V></V><T style={s.s13}>{"Wetlands and the Ramsar list: how sites are chosen"}</T><T style={s.s14}>{"8 Dec · 5 min read · 6 linked PYQs"}</T></V></Press><Press style={s.s16} onPress={go('ca-article')}><V style={s.s15}><V style={s.s12}><V style={s.s10}><T style={s.s11}>{"Polity"}</T></V></V><T style={s.s13}>{"Finance Commission basics before the next award"}</T><T style={s.s14}>{"7 Dec · 3 min read · 4 linked PYQs"}</T></V></Press><Press style={s.s16} onPress={go('ca-article')}><V style={s.s15}><V style={s.s12}><V style={s.s10}><T style={s.s11}>{"Geography"}</T></V></V><T style={s.s13}>{"Monsoon terms you keep seeing: El Niño, IOD, MJO"}</T><T style={s.s14}>{"6 Dec · 6 min read · 5 linked PYQs"}</T></V></Press></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s6: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s8: { flexShrink: 0, flexGrow: 0 },
  s9: { paddingTop: 4, paddingRight: 20, paddingBottom: 6, paddingLeft: 20, gap: 8, flexDirection: 'row' },
  s10: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s11: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.priInk },
  s12: { marginBottom: 4 },
  s13: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, lineHeight: 20 },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 4 },
  s15: { flex: 1 },
  s16: { gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row' },
  s17: { flex: 1, minHeight: 0 },
  s18: { paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s19: { backgroundColor: c.bg, flex: 1 },
}));
