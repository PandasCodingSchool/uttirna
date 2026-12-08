import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function PracticeSubjectScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(1);
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.s24}><V style={s.s3}><T style={s.s0}>{"Practice"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><V style={s.s9}><V style={s.s8}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Year-wise"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Year-wise"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"By subject"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"By subject"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Custom test"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Custom test"}</T></Press>)}</V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s22} contentContainerStyle={s.s23}><Press style={s.s15} onPress={go('practice-question')}><V style={s.s12}><T style={s.s10}>{"Polity"}</T><T style={s.s11}>{"214 PYQs · 62% done"}</T></V><V style={s.s14}><V style={s.s13} /></V></Press><V style={s.s15}><V style={s.s12}><T style={s.s10}>{"History · Ancient, Medieval, Modern"}</T><T style={s.s11}>{"268 PYQs · 41% done"}</T></V><V style={s.s14}><V style={s.s16} /></V></V><V style={s.s15}><V style={s.s12}><T style={s.s10}>{"Geography"}</T><T style={s.s11}>{"196 PYQs · 35% done"}</T></V><V style={s.s14}><V style={s.s17} /></V></V><V style={s.s15}><V style={s.s12}><T style={s.s10}>{"Economy"}</T><T style={s.s11}>{"221 PYQs · 28% done"}</T></V><V style={s.s14}><V style={s.s18} /></V></V><V style={s.s15}><V style={s.s12}><T style={s.s10}>{"Environment & Ecology"}</T><T style={s.s11}>{"238 PYQs · 30% done"}</T></V><V style={s.s14}><V style={s.s19} /></V></V><V style={s.s15}><V style={s.s12}><T style={s.s10}>{"Science & Technology"}</T><T style={s.s11}>{"142 PYQs · 18% done"}</T></V><V style={s.s14}><V style={s.s20} /></V></V><V style={s.s15}><V style={s.s12}><T style={s.s10}>{"Current affairs"}</T><T style={s.s11}>{"221 PYQs · 12% done"}</T></V><V style={s.s14}><V style={s.s21} /></V></V></ScrollView><TabBar active="practice" /></V>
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
  s9: { flexShrink: 0, paddingTop: 4, paddingRight: 20, paddingBottom: 6, paddingLeft: 20 },
  s10: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, flexShrink: 1 },
  s12: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s13: { width: '62%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s14: { height: 6, backgroundColor: c.ln, borderRadius: 6, overflow: 'hidden', flexShrink: 0 },
  s15: { gap: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.ln },
  s16: { width: '41%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s17: { width: '35%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s18: { width: '28%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s19: { width: '30%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s20: { width: '18%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s21: { width: '12%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s22: { flex: 1, minHeight: 0 },
  s23: { paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s24: { backgroundColor: c.bg, flex: 1 },
}));
