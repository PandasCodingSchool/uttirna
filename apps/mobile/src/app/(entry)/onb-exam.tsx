import { useState } from 'react';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_37d227, Art_5a9ba1, Art_68e8b5 } from '../../ui/art';

export default function OnbExamScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s28}><V style={s.s7}><Press style={s.s0} onPress={back('entry-verify')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s5} accessibilityLabel={"Step 1 of 4"}><V style={s.s1} /><V style={s.s2} /><V style={s.s3} /><V style={s.s4} /></V><T style={s.s6}>{"1 of 4"}</T></V><V style={s.s10}><T style={s.s8}>{"Which exam are you preparing for?"}</T><T style={s.s9}>{"We’ll show that exam’s PYQs first. You can add more later."}</T></V><V style={s.s13}><V><V style={s.s11}><Art_5a9ba1 /></V><Field style={s.s12} placeholder={"Search, e.g. RPSC, UPPSC"} /></V></V><V style={s.s24} accessibilityLabel={"Target exam"}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s17}><V><T style={s.s14}>{"UPSC Civil Services"}</T></V><V><T style={s.s15}>{"Prelims GS I & CSAT · English & "}<T style={s.s16}>{"हिंदी"}</T></T></V></V><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(0)} style={s.s22} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s17}><V><T style={s.s19}>{"UPSC Civil Services"}</T></V><V><T style={s.s20}>{"Prelims GS I & CSAT · English & "}<T style={s.s21}>{"हिंदी"}</T></T></V></V></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s17}><V><T style={s.s14}>{"MPSC Rajyaseva"}</T></V><V><T style={s.s15}>{"Maharashtra · English & "}<T style={s.s16}>{"मराठी"}</T></T></V></V><V style={s.s23} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(1)} style={s.s22} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s17}><V><T style={s.s19}>{"MPSC Rajyaseva"}</T></V><V><T style={s.s20}>{"Maharashtra · English & "}<T style={s.s21}>{"मराठी"}</T></T></V></V><V style={s.s23} /></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s17}><V><T style={s.s14}>{"BPSC Combined Competitive"}</T></V><V><T style={s.s15}>{"Bihar · English & "}<T style={s.s16}>{"हिंदी"}</T></T></V></V><V style={s.s23} /><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(2)} style={s.s22} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s17}><V><T style={s.s19}>{"BPSC Combined Competitive"}</T></V><V><T style={s.s20}>{"Bihar · English & "}<T style={s.s21}>{"हिंदी"}</T></T></V></V><V style={s.s23} /></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s18} accessibilityRole="radio" accessibilityState={{ checked: true }}><V style={s.s17}><V><T style={s.s14}>{"Other state PSC"}</T></V><V><T style={s.s15}>{"RPSC, UPPSC, MPPSC and more"}</T></V></V><Art_37d227 /></Press>) : (<Press onPress={() => set_g0(3)} style={s.s22} accessibilityRole="radio" accessibilityState={{ checked: false }}><V style={s.s17}><V><T style={s.s19}>{"Other state PSC"}</T></V><V><T style={s.s20}>{"RPSC, UPPSC, MPPSC and more"}</T></V></V><Art_68e8b5 /></Press>)}</V><V style={s.s17} /><V style={s.s27}><Press style={s.s25} onPress={go('onb-year')}><T style={s.s26}>{"Continue"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1, height: 7, borderRadius: 3, backgroundColor: c.pri },
  s2: { flex: 1, height: 12, borderRadius: 3, backgroundColor: c.ln },
  s3: { flex: 1, height: 17, borderRadius: 3, backgroundColor: c.ln },
  s4: { flex: 1, height: 22, borderRadius: 3, backgroundColor: c.ln },
  s5: { flex: 1, gap: 4, height: 22, flexDirection: 'row', alignItems: 'flex-end' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, marginLeft: 6, flexShrink: 1 },
  s7: { gap: 8, paddingTop: 10, paddingRight: 20, paddingLeft: 8, flexDirection: 'row', alignItems: 'center' },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, lineHeight: 31, letterSpacing: -0.52 },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, marginTop: 8 },
  s10: { paddingTop: 20, paddingRight: 24, paddingLeft: 24 },
  s11: { position: 'absolute', left: 14, top: 16 },
  s12: { width: '100%', height: 52, paddingRight: 14, paddingLeft: 44, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s13: { paddingTop: 18, paddingRight: 20, paddingLeft: 20 },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s16: { fontFamily: 'Mukta_400Regular', fontSize: 14, color: c.ink2 },
  s17: { flex: 1 },
  s18: { minHeight: 64, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 14, borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s19: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s20: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s21: { fontFamily: 'Mukta_400Regular', fontSize: 14, color: c.mut },
  s22: { minHeight: 64, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s23: { width: 22, height: 22, borderRadius: 999, borderWidth: 2, borderColor: c.faint },
  s24: { paddingTop: 14, paddingRight: 20, paddingLeft: 20, gap: 8 },
  s25: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s27: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20 },
  s28: { backgroundColor: c.bg, flex: 1 },
}));
