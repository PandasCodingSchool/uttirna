import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_46ed66, Art_8c2160, Art_9dec00, Art_dedfe3, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function HomeNewScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="mist" bottom="nav">
      <V style={s.s35}><V style={s.s11}><V style={s.s0}><Art_9dec00 /></V><V style={s.s6}><V style={s.s2}><Art_46ed66 /><T style={s.s1}>{"uttirna"}</T></V><V style={s.s5}><Press style={s.s3} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s3} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s4} /></Press></V></V><V style={s.s7}><T style={s.s8}>{"Welcome, Aarti"}</T></V><V style={s.s9}><T style={s.s10}>{"UPSC CSE 2027 · Prelims · 24 weeks to go"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s33} contentContainerStyle={s.s34}><V style={s.s19}><V style={s.s16}><V style={s.s12}><Art_8c2160 /></V><V style={s.s15}><T style={s.s13}>{"Your first week is ready"}</T><T style={s.s14}>{"14 h across Polity, History and CSAT. Day 1 takes about 2 hours."}</T></V></V><Press style={s.s17} onPress={go('planner-today')}><T style={s.s18}>{"Start day 1"}</T></Press></V><V style={s.s21}><T style={s.s20}>{"Your numbers"}</T><V /></V><V style={s.s25}><V style={s.s24}><Art_dedfe3 /><T style={s.s22}>{"Nothing here yet, and that’s fine"}</T><T style={s.s23}>{"Solve a few questions and your accuracy, streak and rank will show up here."}</T></V></V><Press style={s.s26} onPress={go('practice-question')}><T style={s.s27}>{"Try a 10-question warm-up"}</T></Press><V style={s.s32}><T style={s.s28}><T style={s.s29}>{"20 of 20"}</T>{" free questions left today"}</T><Press style={s.s30} onPress={go('plans')}><T style={s.s31}>{"Go Pro"}</T></Press></V></ScrollView><TabBar active="home" /></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { position: 'absolute', right: 6, top: 70 },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 21, color: c.ink, letterSpacing: -0.63 },
  s2: { gap: 8, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s3: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s4: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s5: { flexDirection: 'row', flexShrink: 1 },
  s6: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s7: { marginTop: 8 },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 25, color: c.ink, letterSpacing: -0.25 },
  s9: { marginTop: 2 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2 },
  s11: { flexShrink: 0, backgroundColor: c.mist, paddingTop: 12, paddingRight: 12, paddingBottom: 18, paddingLeft: 20, borderBottomRightRadius: 24, borderBottomLeftRadius: 24, overflow: 'hidden' },
  s12: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s15: { flex: 1 },
  s16: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s17: { height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s19: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 16, gap: 8 },
  s20: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink, flexShrink: 1 },
  s21: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s22: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink, textAlign: 'center' },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, lineHeight: 20, textAlign: 'center' },
  s24: { gap: 8, paddingVertical: 8, alignItems: 'center' },
  s25: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s26: { height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s27: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s28: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink, flex: 1 },
  s29: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  s30: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s31: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
  s32: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s33: { flex: 1, minHeight: 0 },
  s34: { paddingVertical: 16, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s35: { backgroundColor: c.bg, flex: 1 },
}));
