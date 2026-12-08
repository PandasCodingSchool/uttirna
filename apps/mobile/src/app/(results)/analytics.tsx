import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_316cb9, Art_c7ef6f, Art_f30af8, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function AnalyticsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.s16}><V style={s.s3}><T style={s.s0}>{"Progress"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><V style={s.s9}><V style={s.s8}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Tests"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Tests"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Study"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Study"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Reports"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Reports"}</T></Press>)}</V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s14} contentContainerStyle={s.s15}><V style={s.s13}><V style={s.s12}><T style={s.s10}>{"Accuracy"}</T><T style={s.s11}>{"+10 pts in 8 tests"}</T></V><Art_f30af8 /></V><V style={s.s13}><V style={s.s12}><T style={s.s10}>{"Speed"}</T><T style={s.s11}>{"seconds per question"}</T></V><Art_c7ef6f /></V><V style={s.s13}><V style={s.s12}><T style={s.s10}>{"Marks lost to wrong answers"}</T><T style={s.s11}>{"per test"}</T></V><Art_316cb9 /></V></ScrollView><TabBar active="progress" /></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48, flex: 1 },
  s1: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s2: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s3: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s6: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s8: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s9: { flexShrink: 0, paddingTop: 4, paddingRight: 20, paddingBottom: 8, paddingLeft: 20 },
  s10: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s12: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s13: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 6 },
  s14: { flex: 1, minHeight: 0 },
  s15: { paddingTop: 4, paddingRight: 20, paddingBottom: 12, paddingLeft: 20, gap: 12, flexGrow: 1 },
  s16: { backgroundColor: c.bg, flex: 1 },
}));
