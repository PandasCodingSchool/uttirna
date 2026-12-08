import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_58faa4 } from '../../ui/art';

export default function SearchScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s22}><V style={s.s4}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><V style={s.s1}><Art_58faa4 /></V><Field style={s.s2} defaultValue={"repo rate"} /></V></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s11} contentContainerStyle={s.s12}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"All languages"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"All languages"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"English"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"English"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s9}>{"हिंदी"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s10}>{"हिंदी"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s9}>{"मराठी"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s10}>{"मराठी"}</T></Press>)}</ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s20} contentContainerStyle={s.s21}><T style={s.s13}>{"23 questions · also matched रेपो दर, रेपो रेट"}</T><Press style={s.s17} onPress={go('practice-solution')}><T style={s.s14}>{"If the RBI decides to adopt an expansionist monetary policy, which of the following would it not do? …reduce the "}<T style={s.s15}>{"Repo Rate"}</T>{"…"}</T><T style={s.s16}>{"Economy · Prelims 2020"}</T></Press><Press style={s.s17} onPress={go('practice-solution')}><T style={s.s14}>{"Which of the following statements about the "}<T style={s.s15}>{"repo rate"}</T>{" and reverse repo rate is correct?"}</T><T style={s.s16}>{"Economy · Prelims 2015"}</T></Press><Press style={s.s17} onPress={go('practice-solution')}><T style={s.s18}>{"भारतीय रिज़र्व बैंक द्वारा "}<T style={s.s19}>{"रेपो दर"}</T>{" में कमी का अर्थव्यवस्था पर क्या प्रभाव पड़ता है?"}</T><T style={s.s16}>{"Economy · Prelims 2019 · Hindi"}</T></Press><Press style={s.s17} onPress={go('practice-solution')}><T style={s.s18}><T style={s.s19}>{"रेपो रेट"}</T>{" वाढल्यास बँकांच्या कर्जदरावर कोणता परिणाम होतो?"}</T><T style={s.s16}>{"Economy · MPSC 2022 · Marathi"}</T></Press></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { position: 'absolute', left: 14, top: 15, zIndex: 1 },
  s2: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, width: '100%', height: 48, paddingRight: 14, paddingLeft: 40, borderWidth: 2, borderColor: c.pri, borderRadius: 14, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s3: { flex: 1, height: 48 },
  s4: { flexShrink: 0, gap: 4, paddingTop: 10, paddingRight: 12, paddingBottom: 8, paddingLeft: 8, flexDirection: 'row', alignItems: 'center' },
  s5: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s7: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s8: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s9: { fontFamily: 'Mukta_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s10: { fontFamily: 'Mukta_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center' },
  s11: { flexShrink: 0, flexGrow: 0 },
  s12: { paddingTop: 4, paddingRight: 20, paddingBottom: 6, paddingLeft: 20, gap: 8, flexDirection: 'row' },
  s13: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, lineHeight: 22 },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, lineHeight: 22, backgroundColor: c.ambT },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s17: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.ln },
  s18: { fontFamily: 'Mukta_400Regular', fontSize: 15, color: c.ink, lineHeight: 22 },
  s19: { fontFamily: 'Mukta_400Regular', fontSize: 15, color: c.ink, lineHeight: 22, backgroundColor: c.ambT },
  s20: { flex: 1, minHeight: 0 },
  s21: { paddingVertical: 4, paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s22: { backgroundColor: c.bg, flex: 1 },
}));
