import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_1ef1eb, Art_7c8a0e, Art_e02685 } from '../../ui/art';

export default function PlansScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(1);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s34}><V style={s.s2}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s1} /></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s29} contentContainerStyle={s.s30}><V><T style={s.s3}>{"Go further with Pro"}</T><T style={s.s4}>{"Same questions. More help using them."}</T></V><V style={s.s16} accessibilityLabel={"Billing"}><V style={s.s14}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s8} accessibilityRole="radio" accessibilityState={{ checked: true }}><T style={s.s5}>{"Monthly"}</T><T style={s.s6}>{"₹299"}</T><T style={s.s7}>{"per month"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s11} accessibilityRole="radio" accessibilityState={{ checked: false }}><T style={s.s9}>{"Monthly"}</T><T style={s.s6}>{"₹299"}</T><T style={s.s10}>{"per month"}</T></Press>)}</V><V style={s.s14}>{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s8} accessibilityRole="radio" accessibilityState={{ checked: true }}><T style={s.s5}>{"Annual"}</T><T style={s.s6}>{"₹2,499"}</T><T style={s.s7}>{"₹208 a month · save 30%"}</T><V style={s.s12}><T style={s.s13}>{"Best value"}</T></V></Press>) : (<Press onPress={() => set_g0(1)} style={s.s11} accessibilityRole="radio" accessibilityState={{ checked: false }}><T style={s.s9}>{"Annual"}</T><T style={s.s6}>{"₹2,499"}</T><T style={s.s10}>{"₹208 a month · save 30%"}</T><V style={s.s12}><T style={s.s13}>{"Best value"}</T></V></Press>)}</V></V><V><V style={s.s21}><V style={s.s14}><V /></V><V style={s.s19}><T style={s.s17}>{"Free"}</T></V><V style={s.s19}><T style={s.s18}>{"Pro"}</T></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"Questions a day"}</T></V><V style={s.s26}><V style={s.s24}><T style={s.s23}>{"20"}</T></V></V><V style={s.s26}><V style={s.s24}><T style={s.s23}>{"All"}</T></V></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"Test score and solutions"}</T></V><V style={s.s26}><V style={s.s24}><Art_7c8a0e /></V></V><V style={s.s26}><V style={s.s24}><Art_7c8a0e /></V></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"Full test analysis"}</T></V><V style={s.s26}><V style={s.s24}><Art_1ef1eb /></V></V><V style={s.s26}><V style={s.s24}><Art_7c8a0e /></V></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"Mistake notebook"}</T></V><V style={s.s26}><V style={s.s24}><Art_1ef1eb /></V></V><V style={s.s26}><V style={s.s24}><Art_7c8a0e /></V></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"Plans longer than 7 days"}</T></V><V style={s.s26}><V style={s.s24}><Art_1ef1eb /></V></V><V style={s.s26}><V style={s.s24}><Art_7c8a0e /></V></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"Weak topics first"}</T></V><V style={s.s26}><V style={s.s24}><Art_1ef1eb /></V></V><V style={s.s26}><V style={s.s24}><Art_7c8a0e /></V></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"PDF, calendar, share plan"}</T></V><V style={s.s26}><V style={s.s24}><Art_1ef1eb /></V></V><V style={s.s26}><V style={s.s24}><Art_7c8a0e /></V></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"Revision plan"}</T></V><V style={s.s26}><V style={s.s24}><Art_1ef1eb /></V></V><V style={s.s26}><V style={s.s24}><Art_7c8a0e /></V></V></V><V style={s.s27}><V style={s.s25}><T style={s.s22}>{"Challenges"}</T></V><V style={s.s26}><V style={s.s24}><T style={s.s23}>{"1/week"}</T></V></V><V style={s.s26}><V style={s.s24}><T style={s.s23}>{"All"}</T></V></V></V></V><T style={s.s28}>{"Prices are placeholders. Cancel any time in Settings. UPI, cards and net banking."}</T></ScrollView><V style={s.s33}><Press style={s.s31} onPress={go('pro-success')}><T style={s.s32}>{"Continue with Annual · ₹2,499"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1 },
  s2: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s3: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, letterSpacing: -0.52 },
  s4: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, marginTop: 6 },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.priInk },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.ink2 },
  s8: { padding: 14, borderRadius: 16, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, gap: 2 },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s11: { padding: 14, borderRadius: 16, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, gap: 2 },
  s12: { position: 'absolute', top: -10, right: 10, height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: c.amb, alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11, color: c.onAmb },
  s14: { flex: 1, minWidth: 0 },
  s15: { flexDirection: 'row', gap: 10 },
  s16: { gap: 10, flexDirection: 'row' },
  s17: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.mut, textAlign: 'center' },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.priInk, textAlign: 'center' },
  s19: { width: 64 },
  s20: { flexDirection: 'row' },
  s21: { paddingBottom: 4, flexDirection: 'row' },
  s22: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink },
  s23: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink },
  s24: { alignItems: 'center', justifyContent: 'center' },
  s25: { flex: 1, minWidth: 0, justifyContent: 'center' },
  s26: { width: 64, justifyContent: 'center' },
  s27: { minHeight: 40, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s28: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, lineHeight: 18 },
  s29: { flex: 1, minHeight: 0 },
  s30: { paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s31: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s32: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s33: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s34: { backgroundColor: c.bg, flex: 1 },
}));
