import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_7c2593, Art_9661b4, Art_a086fc } from '../../ui/art';

export default function ChallengesScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s29}><V style={s.s3}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Challenges"}</T></V></V><V style={s.s9}><V style={s.s8}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Open"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Open"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Invites · 2"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Invites · 2"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Past"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Past"}</T></Press>)}</V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s24} contentContainerStyle={s.s25}><Press style={s.s15} onPress={go('challenge-result')}><V style={s.s10}><Art_9661b4 /></V><V style={s.s2}><T style={s.s11}>{"Polity sprint"}</T><T style={s.s12}>{"25 Q · 30 min · closes in 2 days · 14 joined"}</T></V><V style={s.s13}><T style={s.s14}>{"Your rank 3"}</T></V></Press><Press style={s.s15} onPress={go('challenge-landing')}><V style={s.s10}><Art_9661b4 /></V><V style={s.s2}><T style={s.s11}>{"Economy: banking only"}</T><T style={s.s12}>{"20 Q · 25 min · from Rohan · 6 joined"}</T></V><V style={s.s16}><T style={s.s17}>{"Take it"}</T></V></Press><Press style={s.s15} onPress={go('challenge-landing')}><V style={s.s10}><Art_9661b4 /></V><V style={s.s2}><T style={s.s11}>{"Prelims 2019 rematch"}</T><T style={s.s12}>{"100 Q · 2 h · closes Sunday · 31 joined"}</T></V><V style={s.s18}><T style={s.s19}>{"Not taken"}</T></V></Press><V style={s.s23}><Art_a086fc /><T style={s.s20}>{"Free plan: 1 challenge a week. You have 1 left."}</T><Press style={s.s21} onPress={go('plans')}><T style={s.s22}>{"Go Pro"}</T></Press></V></ScrollView><V style={s.s28}><Press style={s.s27} onPress={go('challenge-create')}><Art_7c2593 color={c.onPri} /><T style={s.s26}>{"Create a challenge"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s6: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s8: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s9: { flexShrink: 0, paddingTop: 4, paddingRight: 20, paddingBottom: 10, paddingLeft: 20 },
  s10: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s11: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s13: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.okT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s14: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.okInk },
  s15: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s16: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.priInk },
  s18: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.sf2, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s19: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink2 },
  s20: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flex: 1 },
  s21: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s22: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk, lineHeight: 20 },
  s23: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s24: { flex: 1, minHeight: 0 },
  s25: { paddingHorizontal: 20, gap: 8, flexGrow: 1 },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s27: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s28: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s29: { backgroundColor: c.bg, flex: 1 },
}));
