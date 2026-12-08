import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_37d227, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function PlannerCatchupScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s28}><V style={s.s3}><T style={s.s0}>{"Planner"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.s8} contentContainerStyle={s.s9}><Press style={s.s4} onPress={go('planner-today')}><T style={s.s5}>{"Today"}</T></Press><Press style={s.s6} onPress={go('planner-myplan')}><T style={s.s7}>{"My plan"}</T></Press><Press style={s.s6} onPress={go('planner-progress')}><T style={s.s7}>{"Progress"}</T></Press><Press style={s.s6} onPress={go('planner-syllabus')}><T style={s.s7}>{"Syllabus"}</T></Press><Press style={s.s6} onPress={go('planner-revision')}><T style={s.s7}>{"Revision"}</T></Press></ScrollView><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s10} contentContainerStyle={s.s11}></ScrollView><V style={s.s12} /><V style={s.s27}><V style={s.s13} /><T style={s.s14}>{"Catch up"}</T><T style={s.s15}>{"Monday’s Geography task didn’t happen. No problem. Pick how to fit it in:"}</T><V style={s.s24}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s20} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s19}><V><T style={s.s16}>{"Do a short version now"}</T></V><V style={s.s17}><T style={s.s18}>{"10 PYQs on Monsoon · 20 min"}</T></V></V><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(0)} style={s.s22} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s19}><V><T style={s.s21}>{"Do a short version now"}</T></V><V style={s.s17}><T style={s.s18}>{"10 PYQs on Monsoon · 20 min"}</T></V></V></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s20} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s19}><V><T style={s.s16}>{"Add it to Thursday"}</T></V><V style={s.s17}><T style={s.s18}>{"Thursday becomes 2 h 30 min"}</T></V></V><V style={s.s23} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(1)} style={s.s22} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s19}><V><T style={s.s21}>{"Add it to Thursday"}</T></V><V style={s.s17}><T style={s.s18}>{"Thursday becomes 2 h 30 min"}</T></V></V><V style={s.s23} /></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s20} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s19}><V><T style={s.s16}>{"Spread over the week"}</T></V><V style={s.s17}><T style={s.s18}>{"5 min extra on 4 days"}</T></V></V><V style={s.s23} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(2)} style={s.s22} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s19}><V><T style={s.s21}>{"Spread over the week"}</T></V><V style={s.s17}><T style={s.s18}>{"5 min extra on 4 days"}</T></V></V><V style={s.s23} /></Press>)}</V><Press style={s.s25} onPress={go('practice-question')}><T style={s.s26}>{"Catch up now"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48, flex: 1 },
  s1: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s2: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s3: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: c.pri },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  s6: { paddingTop: 12, paddingRight: 2, paddingBottom: 10, paddingLeft: 2, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut },
  s8: { flexShrink: 0, borderBottomWidth: 1, borderBottomColor: c.ln, flexGrow: 0 },
  s9: { gap: 18, paddingHorizontal: 20, flexDirection: 'row' },
  s10: { flex: 1, minHeight: 0 },
  s11: { paddingTop: 12, paddingRight: 20, paddingBottom: 16, paddingLeft: 20, gap: 14, flexGrow: 1 },
  s12: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: c.scrim },
  s13: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.ln2, flexShrink: 0 },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, marginTop: -6 },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s17: { marginTop: 1 },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s19: { flex: 1 },
  s20: { minHeight: 64, width: '100%', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 14, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s21: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s22: { minHeight: 64, width: '100%', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s23: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, borderColor: c.faint, flexShrink: 0 },
  s24: { gap: 8 },
  s25: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s27: { position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '88%', backgroundColor: c.sf, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 10, paddingRight: 20, paddingBottom: 20, paddingLeft: 20, gap: 14, overflow: 'hidden', boxShadow: `0px -8px 24px ${c.shadow}` },
  s28: { backgroundColor: c.bg, flex: 1 },
}));
