import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_5005c9, Art_e02685 } from '../../ui/art';

export default function ChallengeCreateScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(1);
  const [g1, set_g1] = useState(1);
  const [g2, set_g2] = useState(1);
  const [g3, set_g3] = useState(0);
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s23}><V style={s.s3}><Press style={s.s0} onPress={back('challenges')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"New challenge"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s18} contentContainerStyle={s.s19}><V style={s.s6}><T style={s.s4}>{"Name"}</T><Field style={s.s5} defaultValue={"Polity sprint"} /></V><V style={s.s11}><V style={s.s10}><V style={s.s9}><V style={s.s6}><T style={s.s4}>{"Exam"}</T><Press style={s.s8}><T style={s.s7}>{"UPSC CSE"}</T><Art_5005c9 /></Press></V></V><V style={s.s9}><V style={s.s6}><T style={s.s4}>{"Subjects"}</T><Press style={s.s8}><T style={s.s7}>{"Polity"}</T><Art_5005c9 /></Press></V></V></V><V style={s.s10}><V style={s.s9}><V style={s.s6}><T style={s.s4}>{"Years"}</T><Press style={s.s8}><T style={s.s7}>{"2015–2025"}</T><Art_5005c9 /></Press></V></V><V style={s.s9}><V style={s.s6}><T style={s.s4}>{"Difficulty"}</T><Press style={s.s8}><T style={s.s7}>{"Mixed"}</T><Art_5005c9 /></Press></V></V></V></V><V><T style={s.s12}>{"Questions"}</T><V style={s.s17}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"10"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"10"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"25"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"25"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"50"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"50"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"100"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"100"}</T></Press>)}</V></V><V><T style={s.s12}>{"Time limit"}</T><V style={s.s17}>{g1 === 0 ? (<Press onPress={() => set_g1(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"15 min"}</T></Press>) : (<Press onPress={() => set_g1(0)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"15 min"}</T></Press>)}{g1 === 1 ? (<Press onPress={() => set_g1(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"30 min"}</T></Press>) : (<Press onPress={() => set_g1(1)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"30 min"}</T></Press>)}{g1 === 2 ? (<Press onPress={() => set_g1(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"1 h"}</T></Press>) : (<Press onPress={() => set_g1(2)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"1 h"}</T></Press>)}{g1 === 3 ? (<Press onPress={() => set_g1(3)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"None"}</T></Press>) : (<Press onPress={() => set_g1(3)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"None"}</T></Press>)}</V></V><V><T style={s.s12}>{"Stays open for"}</T><V style={s.s17}>{g2 === 0 ? (<Press onPress={() => set_g2(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"1 day"}</T></Press>) : (<Press onPress={() => set_g2(0)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"1 day"}</T></Press>)}{g2 === 1 ? (<Press onPress={() => set_g2(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"3 days"}</T></Press>) : (<Press onPress={() => set_g2(1)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"3 days"}</T></Press>)}{g2 === 2 ? (<Press onPress={() => set_g2(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"1 week"}</T></Press>) : (<Press onPress={() => set_g2(2)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"1 week"}</T></Press>)}</V></V><V><T style={s.s12}>{"Who can take it"}</T><V style={s.s17}>{g3 === 0 ? (<Press onPress={() => set_g3(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"Anyone with link"}</T></Press>) : (<Press onPress={() => set_g3(0)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"Anyone with link"}</T></Press>)}{g3 === 1 ? (<Press onPress={() => set_g3(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"Invited only"}</T></Press>) : (<Press onPress={() => set_g3(1)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"Invited only"}</T></Press>)}</V></V></ScrollView><V style={s.s22}><Press style={s.s20} onPress={go('challenge-share')}><T style={s.s21}>{"Create and share"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s5: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s6: { gap: 6 },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s8: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s9: { flex: 1, minWidth: 0 },
  s10: { flexDirection: 'row', gap: 10 },
  s11: { gap: 10 },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, marginBottom: 8 },
  s13: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s15: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s17: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s18: { flex: 1, minHeight: 0 },
  s19: { paddingVertical: 8, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s20: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s21: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s22: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s23: { backgroundColor: c.bg, flex: 1 },
}));
