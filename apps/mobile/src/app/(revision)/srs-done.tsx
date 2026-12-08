import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_035c0c, Art_68e8b5, Art_bf80f0, Art_e02685 } from '../../ui/art';

export default function SrsDoneScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s26}><V style={s.s2}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s1} /></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s21} contentContainerStyle={s.s22}><V style={s.s3}><Art_bf80f0 /></V><V><T style={s.s4}>{"18 revised"}</T><T style={s.s5}>{"14 right, 4 still tricky. Steady work."}</T></V><V style={s.s10}><V style={s.s8}><V><T style={s.s6}>{"14"}</T><T style={s.s7}>{"move to 7 days"}</T></V></V><V style={s.s8}><V><T style={s.s6}>{"4"}</T><T style={s.s7}>{"back tomorrow"}</T></V></V><V style={s.s8}><V><T style={s.s6}>{"+90"}</T><T style={s.s7}>{"XP"}</T></V></V></V><V style={s.s20}><V style={s.s13}><T style={s.s11}>{"Still tricky"}</T><T style={s.s12}>{"4"}</T></V><Press style={s.s18} onPress={go('mistakes-inline')}><V style={s.s14} accessibilityLabel={"Wrong"}><Art_035c0c /></V><V style={s.s17}><T style={s.s15}>{"Marginal Standing Facility"}</T><T style={s.s16}>{"Economy"}</T></V><Art_68e8b5 /></Press><Press style={s.s19} onPress={go('mistakes-inline')}><V style={s.s14} accessibilityLabel={"Wrong"}><Art_035c0c /></V><V style={s.s17}><T style={s.s15}>{"Ramsar sites"}</T><T style={s.s16}>{"Environment"}</T></V><Art_68e8b5 /></Press></V></ScrollView><V style={s.s25}><Press style={s.s23} onPress={go('home')}><T style={s.s24}>{"Back to Home"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1 },
  s2: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s3: { alignSelf: 'center' },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, textAlign: 'center' },
  s5: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center', marginTop: 6 },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink, lineHeight: 24, letterSpacing: -0.22 },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s8: { flex: 1, minWidth: 0 },
  s9: { flexDirection: 'row', gap: 10 },
  s10: { gap: 10, flexDirection: 'row' },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s13: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s14: { width: 24, height: 24, borderRadius: 999, backgroundColor: c.badT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s17: { flex: 1, minWidth: 0, flexShrink: 1 },
  s18: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s19: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s20: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 0 },
  s21: { flex: 1, minHeight: 0 },
  s22: { paddingVertical: 8, paddingHorizontal: 20, gap: 18, justifyContent: 'center', flexGrow: 1 },
  s23: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s24: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s25: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s26: { backgroundColor: c.bg, flex: 1 },
}));
