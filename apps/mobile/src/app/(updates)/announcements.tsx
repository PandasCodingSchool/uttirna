import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_34f6c7, Art_68e8b5, Art_7415b2, Art_b8c193, Art_c343eb } from '../../ui/art';

export default function AnnouncementsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s15}><V style={s.s3}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Announcements"}</T></V></V><V style={s.s8}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"All"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"All"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Articles"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Articles"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"PDFs"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"PDFs"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s4} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s5}>{"Videos"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s7}>{"Videos"}</T></Press>)}</V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s13} contentContainerStyle={s.s14}><V style={s.s12}><V style={s.s9}><Art_c343eb /></V><V style={s.s2}><T style={s.s10}>{"UPSC 2027 calendar: what to expect and when"}</T><T style={s.s11}>{"Article · 6 Dec"}</T></V><Art_68e8b5 /></V><V style={s.s12}><V style={s.s9}><Art_b8c193 /></V><V style={s.s2}><T style={s.s10}>{"Prelims 2026 GS I: answer key with explanations"}</T><T style={s.s11}>{"PDF · 2.4 MB · 2 Dec"}</T></V><Art_68e8b5 /></V><V style={s.s12}><V style={s.s9}><Art_7415b2 /></V><V style={s.s2}><T style={s.s10}>{"How to read multi-statement questions"}</T><T style={s.s11}>{"Video · 12 min · 28 Nov"}</T></V><Art_68e8b5 /></V><V style={s.s12}><V style={s.s9}><Art_c343eb /></V><V style={s.s2}><T style={s.s10}>{"New: Marathi solutions for MPSC 2024 papers"}</T><T style={s.s11}>{"Article · 25 Nov"}</T></V><Art_68e8b5 /></V><V style={s.s12}><V style={s.s9}><Art_7415b2 /></V><V style={s.s2}><T style={s.s10}>{"Building a 2-hour daily routine while working"}</T><T style={s.s11}>{"Video · 18 min · 20 Nov"}</T></V><Art_68e8b5 /></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s6: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s8: { flexShrink: 0, paddingTop: 4, paddingRight: 20, paddingBottom: 6, paddingLeft: 20, gap: 8, flexDirection: 'row' },
  s9: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s10: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s12: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s13: { flex: 1, minHeight: 0 },
  s14: { paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s15: { backgroundColor: c.bg, flex: 1 },
}));
