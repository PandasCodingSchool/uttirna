import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_0bc052, Art_34f6c7, Art_e82f05 } from '../../ui/art';

export default function SecurityScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s25}><V style={s.s3}><Press style={s.s0} onPress={back('settings')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Security"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s23} contentContainerStyle={s.s24}><V style={s.s6}><T style={s.s4}>{"Signed in as"}</T><T style={s.s5}>{"aarti.kulkarni@gmail.com"}</T></V><V style={s.s8}><T style={s.s7}>{"Change password"}</T><V /></V><V style={s.s11}><T style={s.s9}>{"Current password"}</T><Field style={s.s10} defaultValue={"••••••••••"} /></V><V style={s.s11}><T style={s.s9}>{"New password"}</T><Field style={s.s12} defaultValue={"••••••••••••"} /><V style={s.s13}><T style={s.s4}>{"Strong. At least 8 characters with a number."}</T></V></V><V style={s.s14}><T style={s.s15}>{"Update password"}</T></V><V style={s.s8}><T style={s.s7}>{"Devices"}</T><V /></V><V style={s.s19}><V style={s.s16}><Art_0bc052 /></V><V style={s.s2}><T style={s.s17}>{"Redmi Note 13 · this phone"}</T><T style={s.s18}>{"Pune · active now"}</T></V></V><V style={s.s22}><V style={s.s16}><Art_e82f05 /></V><V style={s.s2}><T style={s.s17}>{"Chrome on Windows"}</T><T style={s.s18}>{"Pune · 3 days ago"}</T></V><V style={s.s20}><T style={s.s21}>{"Sign out"}</T></V></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s6: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 2 },
  s7: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s8: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s10: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s11: { gap: 6 },
  s12: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 2, borderColor: c.pri, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s13: { gap: 6, flexDirection: 'row', alignItems: 'center' },
  s14: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s15: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s16: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s19: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s20: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s21: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
  s22: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s23: { flex: 1, minHeight: 0 },
  s24: { paddingVertical: 8, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s25: { backgroundColor: c.bg, flex: 1 },
}));
