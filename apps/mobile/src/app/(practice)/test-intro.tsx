import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_a509ae } from '../../ui/art';

export default function TestIntroScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s36}><V style={s.s2}><Press style={s.s0} onPress={back('practice')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s1} /></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s31} contentContainerStyle={s.s32}><V><T style={s.s3}>{"Full test · UPSC CSE"}</T><T style={s.s4}>{"Prelims 2025 · GS Paper I"}</T></V><V style={s.s9}><V style={s.s7}><V><T style={s.s5}>{"100"}</T><T style={s.s6}>{"questions"}</T></V></V><V style={s.s7}><V><T style={s.s5}>{"2 h"}</T><T style={s.s6}>{"time"}</T></V></V><V style={s.s7}><V><T style={s.s5}>{"200"}</T><T style={s.s6}>{"marks"}</T></V></V></V><V style={s.s13}><V style={s.s12}><T style={s.s10}>{"Right answer"}</T><T style={s.s11}>{"+2"}</T></V><V style={s.s12}><T style={s.s10}>{"Wrong answer"}</T><T style={s.s11}>{"−0.66 (one-third)"}</T></V><V style={s.s12}><T style={s.s10}>{"Left blank"}</T><T style={s.s11}>{"0"}</T></V></V><V><V style={s.s15}><T style={s.s16}>{"•"}</T><V style={s.s1}><T style={s.s14}>{"Mark questions for review and come back from the palette."}</T></V></V><V style={s.s15}><T style={s.s16}>{"•"}</T><V style={s.s1}><T style={s.s14}>{"Tell us how sure you are. It powers your guessing analysis."}</T></V></V><V style={s.s15}><T style={s.s16}>{"•"}</T><V style={s.s1}><T style={s.s14}>{"Leave any time. Your timer pauses and the test waits on Home."}</T></V></V></V><V style={s.s21}><V style={s.s1}><V><T style={s.s17}>{"Focus mode"}</T></V><V><T style={s.s18}>{"Full screen, notifications muted"}</T></V></V><Press style={s.s20} accessibilityLabel={"Focus mode"}><V style={s.s19}><Art_a509ae /></V></Press></V><V style={s.s30}><T style={s.s22}>{"Question language"}</T><V style={s.s29}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s23} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s24}>{"EN"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s25} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s26}>{"EN"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s23} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s27}>{"हिं"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s25} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s28}>{"हिं"}</T></Press>)}</V></V></ScrollView><V style={s.s35}><Press style={s.s33} onPress={go('test-question')}><T style={s.s34}>{"Start test"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1 },
  s2: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s3: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, letterSpacing: -0.52, marginTop: 4 },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, lineHeight: 26, letterSpacing: -0.24 },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s7: { flex: 1, minWidth: 0 },
  s8: { flexDirection: 'row', gap: 10 },
  s9: { gap: 10, flexDirection: 'row' },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, flexShrink: 1 },
  s11: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flexShrink: 1 },
  s12: { flexDirection: 'row', justifyContent: 'space-between' },
  s13: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 22, flexShrink: 1 },
  s15: { flexDirection: 'row' },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 22, width: 18 },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s19: { position: 'absolute', right: 4, top: 4, width: 24, height: 24, borderRadius: 999, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s20: { width: 52, height: 32, borderRadius: 16, backgroundColor: c.pri, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s21: { gap: 12, minHeight: 52, flexDirection: 'row', alignItems: 'center' },
  s22: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink, flex: 1 },
  s23: { height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s24: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s25: { height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s26: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s27: { fontFamily: 'Mukta_700Bold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s28: { fontFamily: 'Mukta_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s29: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row', flexShrink: 1 },
  s30: { gap: 12, minHeight: 44, flexDirection: 'row', alignItems: 'center' },
  s31: { flex: 1, minHeight: 0 },
  s32: { paddingVertical: 4, paddingHorizontal: 20, gap: 16, flexGrow: 1 },
  s33: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s34: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s35: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s36: { backgroundColor: c.bg, flex: 1 },
}));
