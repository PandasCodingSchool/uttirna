import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_738a56 } from '../../ui/art';

export default function ChallengeResultScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s27}><V style={s.s4}><Press style={s.s0} onPress={back('challenges')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Polity sprint"}</T><T style={s.s2} numberOfLines={1}>{"25 Q · closes in 2 days"}</T></V><Press style={s.s0} accessibilityLabel={"Share"}><Art_738a56 color={c.ink} /></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s20} contentContainerStyle={s.s21}><V style={s.s10}><V style={s.s9}><T style={s.s5}>{"3rd"}</T><V style={s.s8}><T style={s.s6}>{"of 14 · 37.36 marks"}</T><T style={s.s7}>{"20 right, 4 wrong, 1 skipped · 24 min"}</T></V></V></V><V style={s.s18}><V style={s.s11}><T style={s.s12}>{"1"}</T></V><V style={s.s13}><T style={s.s14}>{"RO"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"rohan_v"}</T><T style={s.s2} numberOfLines={1}>{"22 right · 21 min"}</T></V><V style={s.s17}><T style={s.s16}>{"42.68"}</T></V></V><V style={s.s18}><V style={s.s11}><T style={s.s12}>{"2"}</T></V><V style={s.s13}><T style={s.s14}>{"NE"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"neha.patil"}</T><T style={s.s2} numberOfLines={1}>{"21 right · 27 min"}</T></V><V style={s.s17}><T style={s.s16}>{"40.02"}</T></V></V><V style={s.s19}><V style={s.s11}><T style={s.s12}>{"3"}</T></V><V style={s.s13}><T style={s.s14}>{"AA"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"aarti_k (you)"}</T><T style={s.s2} numberOfLines={1}>{"20 right · 24 min"}</T></V><V style={s.s17}><T style={s.s16}>{"37.36"}</T></V></V><V style={s.s18}><V style={s.s11}><T style={s.s12}>{"4"}</T></V><V style={s.s13}><T style={s.s14}>{"PR"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"priya.s"}</T><T style={s.s2} numberOfLines={1}>{"18 right · 30 min"}</T></V><V style={s.s17}><T style={s.s16}>{"32.70"}</T></V></V><V style={s.s18}><V style={s.s11}><T style={s.s12}>{"5"}</T></V><V style={s.s13}><T style={s.s14}>{"KA"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"karan_m"}</T><T style={s.s2} numberOfLines={1}>{"17 right · 22 min"}</T></V><V style={s.s17}><T style={s.s16}>{"31.36"}</T></V></V></ScrollView><V style={s.s26}><Press style={s.s22} onPress={go('practice-solution')}><T style={s.s23}>{"Your solutions"}</T></Press><Press style={s.s24} onPress={go('challenge-create')}><T style={s.s25}>{"Rematch"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 40, color: c.ink, lineHeight: 40, flexShrink: 1 },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s8: { flexShrink: 1 },
  s9: { gap: 14, flexDirection: 'row', alignItems: 'center' },
  s10: { backgroundColor: c.mist, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s11: { minWidth: 36, flexShrink: 0 },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, textAlign: 'center' },
  s13: { width: 36, height: 36, borderRadius: 999, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink, textAlign: 'right' },
  s17: { flexShrink: 0 },
  s18: { gap: 12, minHeight: 56, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s19: { gap: 12, minHeight: 56, backgroundColor: c.mist, borderRadius: 14, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center' },
  s20: { flex: 1, minHeight: 0 },
  s21: { paddingVertical: 8, paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s22: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s23: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s24: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s25: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s26: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s27: { backgroundColor: c.bg, flex: 1 },
}));
