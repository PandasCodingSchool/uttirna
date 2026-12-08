import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_68e8b5, Art_acaa8e } from '../../ui/art';

export default function BookmarksScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s19}><V style={s.s4}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Bookmarks"}</T><T style={s.s2} numberOfLines={1}>{"32 questions"}</T></V></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s9} contentContainerStyle={s.s10}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"All"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"All"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Polity"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Polity"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Economy"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Economy"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"History"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"History"}</T></Press>)}{g0 === 4 ? (<Press onPress={() => set_g0(4)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Environment"}</T></Press>) : (<Press onPress={() => set_g0(4)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Environment"}</T></Press>)}</ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s14} contentContainerStyle={s.s15}><Press style={s.s13} onPress={go('practice-solution')}><Art_acaa8e /><V style={s.s3}><T style={s.s11}>{"Finance Commission — statements"}</T><T style={s.s12}>{"Polity · 2023 · answered right"}</T></V><Art_68e8b5 /></Press><Press style={s.s13} onPress={go('practice-solution')}><Art_acaa8e /><V style={s.s3}><T style={s.s11}>{"Ports and states — pairs"}</T><T style={s.s12}>{"Geography · 2023 · answered right"}</T></V><Art_68e8b5 /></Press><Press style={s.s13} onPress={go('practice-solution')}><Art_acaa8e /><V style={s.s3}><T style={s.s11}>{"Marginal Standing Facility"}</T><T style={s.s12}>{"Economy · 2021 · answered wrong"}</T></V><Art_68e8b5 /></Press><Press style={s.s13} onPress={go('practice-solution')}><Art_acaa8e /><V style={s.s3}><T style={s.s11}>{"Harappan town planning"}</T><T style={s.s12}>{"History · 2019 · not tried"}</T></V><Art_68e8b5 /></Press><Press style={s.s13} onPress={go('practice-solution')}><Art_acaa8e /><V style={s.s3}><T style={s.s11}>{"Ozone-depleting substances"}</T><T style={s.s12}>{"Environment · 2020 · answered right"}</T></V><Art_68e8b5 /></Press></ScrollView><V style={s.s18}><Press style={s.s16} onPress={go('practice-question')}><T style={s.s17}>{"Practise all 32"}</T></Press></V></V>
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
  s11: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s13: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s14: { flex: 1, minHeight: 0 },
  s15: { paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s16: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s18: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s19: { backgroundColor: c.bg, flex: 1 },
}));
