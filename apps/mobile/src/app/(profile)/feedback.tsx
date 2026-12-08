import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_e02685 } from '../../ui/art';

export default function FeedbackScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s22}><V style={s.s3}><Press style={s.s0} onPress={back('settings')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Send feedback"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s17} contentContainerStyle={s.s18}><V><T style={s.s4}>{"What’s it about?"}</T><V style={s.s9}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Questions"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Questions"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Translations"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Translations"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Study plan"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Study plan"}</T></Press>)}{g0 === 3 ? (<Press onPress={() => set_g0(3)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Bug"}</T></Press>) : (<Press onPress={() => set_g0(3)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Bug"}</T></Press>)}{g0 === 4 ? (<Press onPress={() => set_g0(4)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Idea"}</T></Press>) : (<Press onPress={() => set_g0(4)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Idea"}</T></Press>)}</V></V><V style={s.s12}><T style={s.s10}>{"Tell us more"}</T><Field style={s.s11} multiline textAlignVertical="top" defaultValue={"Marathi solutions for MPSC 2019 would really help."} /></V><V style={s.s16}><T style={s.s13}>{"Attach a screenshot"}</T><V style={s.s14}><T style={s.s15}>{"Add"}</T></V></V></ScrollView><V style={s.s21}><Press style={s.s19} onPress={go('settings')}><T style={s.s20}>{"Send"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, marginBottom: 8 },
  s5: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.ink, borderWidth: 1, borderColor: c.ink, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri, textAlign: 'center' },
  s7: { height: 36, paddingHorizontal: 14, borderRadius: 18, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s8: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s9: { gap: 8, flexWrap: 'wrap', flexDirection: 'row' },
  s10: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s11: { height: 140, paddingVertical: 12, paddingHorizontal: 14, borderWidth: 2, borderColor: c.pri, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink },
  s12: { gap: 6 },
  s13: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink, flex: 1 },
  s14: { height: 40, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  s16: { gap: 12, minHeight: 52, flexDirection: 'row', alignItems: 'center' },
  s17: { flex: 1, minHeight: 0 },
  s18: { paddingVertical: 8, paddingHorizontal: 20, gap: 16, flexGrow: 1 },
  s19: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s20: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s21: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s22: { backgroundColor: c.bg, flex: 1 },
}));
