import { ScrollView } from 'react-native';
import { makeStyles } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_46ed66 } from '../../ui/art';

export default function ChallengeLandingScreen() {
  const s = useStyles();
  return (
    <Screen top="mist" bottom="bg">
      <V style={s.s27}><V style={s.s8}><V style={s.s1}><Art_46ed66 /><T style={s.s0}>{"uttirna"}</T></V><V style={s.s7}><V style={s.s2}><T style={s.s3}>{"RV"}</T></V><V style={s.s6}><T style={s.s4}>{"Rohan Verma challenged you"}</T><T style={s.s5}>{"Economy: banking only"}</T></V></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s20} contentContainerStyle={s.s21}><V style={s.s13}><V style={s.s11}><V><T style={s.s9}>{"20"}</T><T style={s.s10}>{"questions"}</T></V></V><V style={s.s11}><V><T style={s.s9}>{"25 min"}</T><T style={s.s10}>{"time limit"}</T></V></V><V style={s.s11}><V><T style={s.s9}>{"6"}</T><T style={s.s10}>{"have taken it"}</T></V></V></V><V style={s.s17}><V style={s.s16}><T style={s.s14}>{"Exam"}</T><T style={s.s15}>{"UPSC CSE · Prelims PYQs"}</T></V><V style={s.s16}><T style={s.s14}>{"Years"}</T><T style={s.s15}>{"2013–2025"}</T></V><V style={s.s16}><T style={s.s14}>{"Marking"}</T><T style={s.s15}>{"+2 / −0.66"}</T></V><V style={s.s16}><T style={s.s14}>{"Closes"}</T><T style={s.s15}>{"Thu 10 Dec, 11:59 pm"}</T></V></V><T style={s.s18}>{"Rohan scored "}<T style={s.s19}>{"28.68"}</T>{". Can you beat it?"}</T></ScrollView><V style={s.s24}><Press style={s.s22} onPress={go('test-intro')}><T style={s.s23}>{"Take the challenge"}</T></Press></V><V style={s.s25}><T style={s.s18}>{"New to Uttirna? "}<T style={s.s26}>{"Sign up free"}</T>{" to take it."}</T></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink, letterSpacing: -0.6, flexShrink: 1 },
  s1: { gap: 8, flexDirection: 'row', alignItems: 'center' },
  s2: { width: 48, height: 48, borderRadius: 999, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s3: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s4: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2 },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.24 },
  s6: { flexShrink: 1 },
  s7: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s8: { flexShrink: 0, backgroundColor: c.mist, paddingTop: 18, paddingRight: 20, paddingBottom: 26, paddingLeft: 20, borderBottomRightRadius: 28, borderBottomLeftRadius: 28, gap: 14 },
  s9: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink, lineHeight: 24, letterSpacing: -0.22 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s11: { flex: 1, minWidth: 0 },
  s12: { flexDirection: 'row', gap: 10 },
  s13: { gap: 10, flexDirection: 'row' },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, flexShrink: 1 },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flexShrink: 1 },
  s16: { flexDirection: 'row', justifyContent: 'space-between' },
  s17: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, textAlign: 'center' },
  s19: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, textAlign: 'center' },
  s20: { flex: 1, minHeight: 0 },
  s21: { paddingVertical: 18, paddingHorizontal: 20, gap: 16, flexGrow: 1 },
  s22: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s24: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s25: { flexShrink: 0, paddingRight: 20, paddingBottom: 20, paddingLeft: 20 },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk, textAlign: 'center', textDecorationLine: 'underline' },
  s27: { backgroundColor: c.bg, flex: 1 },
}));
