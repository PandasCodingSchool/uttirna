import { ScrollView } from 'react-native';
import { makeStyles } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_c1a6b4 } from '../../ui/art';

export default function ProSuccessScreen() {
  const s = useStyles();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s11}><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s6} contentContainerStyle={s.s7}><V style={s.s2}><Art_c1a6b4 /><T style={s.s0}>{"You’re on Pro"}</T><T style={s.s1}>{"Annual plan, ₹2,499. Receipt sent to aarti.kulkarni@gmail.com."}</T></V><V style={s.s5}><T style={s.s3}>{"Unlocked now"}</T><T style={s.s4}>{"Full analysis for your 23 past tests · Mistake notebook (64) · Your plan now runs to 23 May 2027"}</T></V></ScrollView><V style={s.s10}><Press style={s.s8} onPress={go('report-summary')}><T style={s.s9}>{"See my full analysis"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 28, color: c.ink, letterSpacing: -0.56, textAlign: 'center' },
  s1: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink2, lineHeight: 24, textAlign: 'center' },
  s2: { gap: 14, alignItems: 'center' },
  s3: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  s4: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 22 },
  s5: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 4 },
  s6: { flex: 1, minHeight: 0 },
  s7: { paddingHorizontal: 24, gap: 22, justifyContent: 'center', flexGrow: 1 },
  s8: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s9: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s10: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s11: { backgroundColor: c.bg, flex: 1 },
}));
