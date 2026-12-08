import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_a7f52d, Art_c00f09, Art_e02685 } from '../../ui/art';

export default function SrsSessionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s41}><V style={s.s5}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Revision · 7 of 18"}</T><T style={s.s2} numberOfLines={1}>{"Spaced repetition"}</T></V><T style={s.s4}>{"~12 min left"}</T></V><V style={s.s8}><V style={s.s7} accessibilityLabel={"7 of 18"}><V style={s.s6} /></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s34} contentContainerStyle={s.s35}><V style={s.s13}><V style={s.s9}><T style={s.s10}>{"Environment"}</T></V><V style={s.s11}><T style={s.s12}>{"Missed 4 days ago"}</T></V></V><V><T style={s.s14}>{"Consider the following pairs:"}</T><V style={s.s21}><V><V style={s.s17}><V style={s.s15}><T style={s.s16}>{"National park"}</T></V><V style={s.s15}><T style={s.s16}>{"State"}</T></V></V></V><V><V style={s.s19}><V style={s.s15}><T style={s.s18}>{"1. Dudhwa"}</T></V><V style={s.s15}><T style={s.s18}>{"Uttar Pradesh"}</T></V></V><V style={s.s19}><V style={s.s15}><T style={s.s18}>{"2. Kaziranga"}</T></V><V style={s.s15}><T style={s.s18}>{"Assam"}</T></V></V><V style={s.s20}><V style={s.s15}><T style={s.s18}>{"3. Bandipur"}</T></V><V style={s.s15}><T style={s.s18}>{"Kerala"}</T></V></V></V></V><T style={s.s14}>{"How many of the pairs given above are correctly matched?"}</T></V><V style={s.s30}><Press style={s.s25}><V style={s.s22}><T style={s.s23}>{"(‌a‌)"}</T></V><T style={s.s24}>{"Only one"}</T></Press><Press style={s.s29}><V style={s.s22}><T style={s.s26}>{"(‌b‌)"}</T></V><T style={s.s27}>{"Only two"}</T><V style={s.s28}><Art_a7f52d /><T style={s.s26}>{"Correct"}</T></V></Press><Press style={s.s25}><V style={s.s22}><T style={s.s23}>{"(‌c‌)"}</T></V><T style={s.s24}>{"All three"}</T></Press><Press style={s.s25}><V style={s.s22}><T style={s.s23}>{"(‌d‌)"}</T></V><T style={s.s24}>{"None"}</T></Press></V><V style={s.s33}><Art_c00f09 /><T style={s.s31}><T style={s.s32}>{"Right this time."}</T>{" Bandipur is in Karnataka. Next review in 7 days."}</T></V></ScrollView><V style={s.s40}><Press style={s.s36} onPress={go('practice-solution')}><T style={s.s37}>{"Explanation"}</T></Press><V style={s.s38}><T style={s.s39}>{"Next"}</T></V></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, marginRight: 12, flexShrink: 1 },
  s5: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s6: { width: '39%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s7: { height: 6, backgroundColor: c.ln, borderRadius: 6, overflow: 'hidden', flexShrink: 0 },
  s8: { flexShrink: 0, paddingRight: 20, paddingBottom: 6, paddingLeft: 20 },
  s9: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.sf2, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s10: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink2 },
  s11: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ambInk },
  s13: { gap: 8, flexDirection: 'row' },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 27 },
  s15: { paddingVertical: 6, paddingHorizontal: 10, justifyContent: 'center', flex: 1, minWidth: 0 },
  s16: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink, lineHeight: 19 },
  s17: { backgroundColor: c.sf2, flexDirection: 'row' },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink, lineHeight: 26 },
  s19: { borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row' },
  s20: { flexDirection: 'row' },
  s21: { width: '100%', marginVertical: 8 },
  s22: { width: 26, flexShrink: 0 },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.mut },
  s24: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.mut, flex: 1 },
  s25: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s26: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.okInk },
  s27: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, flex: 1 },
  s28: { gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s29: { minHeight: 48, width: '100%', gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 12, borderWidth: 2, borderColor: c.ok, backgroundColor: c.okT, flexDirection: 'row', alignItems: 'center' },
  s30: { gap: 8 },
  s31: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flex: 1 },
  s32: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 20 },
  s33: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.okT, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s34: { flex: 1, minHeight: 0 },
  s35: { paddingVertical: 8, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s36: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s37: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s38: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s39: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s40: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s41: { backgroundColor: c.bg, flex: 1 },
}));
