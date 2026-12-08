import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_34f6c7, Art_a509ae } from '../../ui/art';

export default function NotifSettingsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState<number[]>([0]);
  const [g1, set_g1] = useState<number[]>([0]);
  const [g2, set_g2] = useState<number[]>([0]);
  const [g3, set_g3] = useState<number[]>([0]);
  const [g4, set_g4] = useState<number[]>([]);
  const [g5, set_g5] = useState(1);
  const [g6, set_g6] = useState<number[]>([0]);
  const [g7, set_g7] = useState<number[]>([]);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s21}><V style={s.s3}><Press style={s.s0} onPress={back('settings')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Notifications"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s19} contentContainerStyle={s.s20}><V><T style={s.s4}>{"Reminders"}</T><V style={s.s12}><V style={s.s7}><V><T style={s.s5}>{"Daily study reminder"}</T></V><V><T style={s.s6}>{"7:30 pm"}</T></V></V>{g0.includes(0) ? (<Press onPress={() => set_g0((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s9} accessibilityLabel={"Daily study reminder"} accessibilityRole="switch" accessibilityState={{ checked: true }}><V style={s.s8}><Art_a509ae /></V></Press>) : (<Press onPress={() => set_g0((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s11} accessibilityLabel={"Daily study reminder"} accessibilityRole="switch" accessibilityState={{ checked: false }}><V style={s.s10} /></Press>)}</V><V style={s.s12}><V style={s.s7}><V><T style={s.s5}>{"Revision due"}</T></V><V><T style={s.s6}>{"When questions are ready"}</T></V></V>{g1.includes(0) ? (<Press onPress={() => set_g1((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s9} accessibilityLabel={"Revision due"} accessibilityRole="switch" accessibilityState={{ checked: true }}><V style={s.s8}><Art_a509ae /></V></Press>) : (<Press onPress={() => set_g1((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s11} accessibilityLabel={"Revision due"} accessibilityRole="switch" accessibilityState={{ checked: false }}><V style={s.s10} /></Press>)}</V><V style={s.s12}><V style={s.s7}><V><T style={s.s5}>{"Streak reminder"}</T></V><V><T style={s.s6}>{"Only if you haven’t studied by 9 pm"}</T></V></V>{g2.includes(0) ? (<Press onPress={() => set_g2((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s9} accessibilityLabel={"Streak reminder"} accessibilityRole="switch" accessibilityState={{ checked: true }}><V style={s.s8}><Art_a509ae /></V></Press>) : (<Press onPress={() => set_g2((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s11} accessibilityLabel={"Streak reminder"} accessibilityRole="switch" accessibilityState={{ checked: false }}><V style={s.s10} /></Press>)}</V><V style={s.s12}><V style={s.s7}><V><T style={s.s5}>{"Challenge invites and results"}</T></V></V>{g3.includes(0) ? (<Press onPress={() => set_g3((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s9} accessibilityLabel={"Challenge invites and results"} accessibilityRole="switch" accessibilityState={{ checked: true }}><V style={s.s8}><Art_a509ae /></V></Press>) : (<Press onPress={() => set_g3((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s11} accessibilityLabel={"Challenge invites and results"} accessibilityRole="switch" accessibilityState={{ checked: false }}><V style={s.s10} /></Press>)}</V><V style={s.s12}><V style={s.s7}><V><T style={s.s5}>{"Current affairs digest"}</T></V><V><T style={s.s6}>{"Every morning"}</T></V></V>{g4.includes(0) ? (<Press onPress={() => set_g4((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s9} accessibilityLabel={"Current affairs digest"} accessibilityRole="switch" accessibilityState={{ checked: true }}><V style={s.s8}><Art_a509ae /></V></Press>) : (<Press onPress={() => set_g4((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s11} accessibilityLabel={"Current affairs digest"} accessibilityRole="switch" accessibilityState={{ checked: false }}><V style={s.s10} /></Press>)}</V></V><V><T style={s.s4}>{"Weekly full paper"}</T><V style={s.s18}><V style={s.s17}>{g5 === 0 ? (<Press onPress={() => set_g5(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"Sat"}</T></Press>) : (<Press onPress={() => set_g5(0)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"Sat"}</T></Press>)}{g5 === 1 ? (<Press onPress={() => set_g5(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"Sun"}</T></Press>) : (<Press onPress={() => set_g5(1)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"Sun"}</T></Press>)}{g5 === 2 ? (<Press onPress={() => set_g5(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"Off"}</T></Press>) : (<Press onPress={() => set_g5(2)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"Off"}</T></Press>)}</V></V><T style={s.s6}>{"We’ll remind you to sit a full paper on Sunday morning."}</T></V><V><T style={s.s4}>{"Email"}</T><V style={s.s12}><V style={s.s7}><V><T style={s.s5}>{"Weekly report"}</T></V><V><T style={s.s6}>{"Mondays"}</T></V></V>{g6.includes(0) ? (<Press onPress={() => set_g6((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s9} accessibilityLabel={"Weekly report"} accessibilityRole="switch" accessibilityState={{ checked: true }}><V style={s.s8}><Art_a509ae /></V></Press>) : (<Press onPress={() => set_g6((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s11} accessibilityLabel={"Weekly report"} accessibilityRole="switch" accessibilityState={{ checked: false }}><V style={s.s10} /></Press>)}</V><V style={s.s12}><V style={s.s7}><V><T style={s.s5}>{"Product news"}</T></V></V>{g7.includes(0) ? (<Press onPress={() => set_g7((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s9} accessibilityLabel={"Product news"} accessibilityRole="switch" accessibilityState={{ checked: true }}><V style={s.s8}><Art_a509ae /></V></Press>) : (<Press onPress={() => set_g7((v) => (v.includes(0) ? v.filter((x) => x !== 0) : [...v, 0]))} style={s.s11} accessibilityLabel={"Product news"} accessibilityRole="switch" accessibilityState={{ checked: false }}><V style={s.s10} /></Press>)}</V></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.mut, letterSpacing: 0.72, textTransform: 'uppercase', marginBottom: 2 },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s7: { flex: 1 },
  s8: { position: 'absolute', right: 4, top: 4, width: 24, height: 24, borderRadius: 999, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s9: { width: 52, height: 32, borderRadius: 16, backgroundColor: c.pri, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s10: { position: 'absolute', left: 4, top: 4, width: 20, height: 20, borderRadius: 999, backgroundColor: c.mut },
  s11: { width: 52, height: 32, borderRadius: 16, borderWidth: 2, borderColor: c.ln2, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s12: { gap: 12, minHeight: 56, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s13: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s15: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s17: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s18: { paddingTop: 8, paddingBottom: 4 },
  s19: { flex: 1, minHeight: 0 },
  s20: { paddingVertical: 8, paddingHorizontal: 20, gap: 16, flexGrow: 1 },
  s21: { backgroundColor: c.bg, flex: 1 },
}));
