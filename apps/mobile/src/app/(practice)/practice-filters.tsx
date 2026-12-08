import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_68e8b5, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function PracticeFiltersScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s24}><V style={s.s3}><T style={s.s0}>{"Practice"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s4} contentContainerStyle={s.s5}></ScrollView><V style={s.s6} /><V style={s.s23}><V style={s.s7} /><T style={s.s8}>{"Filters"}</T><V><Press style={s.s11}><T style={s.s9}>{"Exam"}</T><T style={s.s10}>{"UPSC CSE"}</T><Art_68e8b5 /></Press><Press style={s.s11}><T style={s.s9}>{"Year"}</T><T style={s.s10}>{"2018 – 2025"}</T><Art_68e8b5 /></Press><Press style={s.s11}><T style={s.s9}>{"Subject"}</T><T style={s.s10}>{"Economy"}</T><Art_68e8b5 /></Press><Press style={s.s11}><T style={s.s9}>{"Topic"}</T><T style={s.s10}>{"Money & banking"}</T><Art_68e8b5 /></Press><Press style={s.s11}><T style={s.s9}>{"Subtopic"}</T><T style={s.s10}>{"All"}</T><Art_68e8b5 /></Press><Press style={s.s11}><T style={s.s9}>{"Paper set"}</T><T style={s.s10}>{"GS Paper I"}</T><Art_68e8b5 /></Press></V><V><T style={s.s12}>{"Difficulty"}</T><V style={s.s17}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"All"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"All"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"Easy"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"Easy"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"Medium"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"Medium"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s13} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s14}>{"Hard"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s15} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s16}>{"Hard"}</T></Press>)}</V></V><V style={s.s22}><V style={s.s18}><T style={s.s19}>{"Clear all"}</T></V><Press style={s.s20} onPress={go('practice-question')}><T style={s.s21}>{"Show 64 questions"}</T></Press></V></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48, flex: 1 },
  s1: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s2: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s3: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { flex: 1, minHeight: 0 },
  s5: { paddingTop: 12, paddingRight: 20, paddingBottom: 16, paddingLeft: 20, gap: 14, flexGrow: 1 },
  s6: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: c.scrim },
  s7: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.ln2, flexShrink: 0 },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink, flex: 1 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, flexShrink: 1 },
  s11: { minHeight: 52, width: '100%', gap: 12, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink, marginBottom: 8 },
  s13: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s15: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s17: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s18: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s19: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s20: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 2, flexShrink: 1, flexBasis: 'auto' },
  s21: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s22: { gap: 8, flexDirection: 'row' },
  s23: { position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '88%', backgroundColor: c.sf, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 10, paddingRight: 20, paddingBottom: 20, paddingLeft: 20, gap: 14, overflow: 'hidden', boxShadow: `0px -8px 24px ${c.shadow}` },
  s24: { backgroundColor: c.bg, flex: 1 },
}));
