import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_32728b, Art_34f6c7, Art_809d37, Art_c53c65 } from '../../ui/art';

export default function SubscriptionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s29}><V style={s.s3}><Press style={s.s0} onPress={back('settings')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Plan and billing"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s27} contentContainerStyle={s.s28}><V style={s.s14}><V style={s.s10}><V style={s.s4}><Art_32728b /></V><V style={s.s7}><T style={s.s5}>{"Pro Annual"}</T><T style={s.s6}>{"Renews 8 Dec 2027 · ₹2,499"}</T></V><V style={s.s8}><T style={s.s9}>{"Active"}</T></V></V><V style={s.s13}><T style={s.s11}>{"Payment method"}</T><T style={s.s12}>{"UPI · aarti@okicici"}</T></V></V><V style={s.s15}><T style={s.s16}>{"Switch to monthly"}</T></V><V style={s.s18}><T style={s.s17}>{"Receipts"}</T><V /></V><V style={s.s23}><V style={s.s19} accessibilityLabel={"Right"}><Art_809d37 /></V><V style={s.s2}><T style={s.s16}>{"8 Dec 2026"}</T><T style={s.s20}>{"Pro Annual · ₹2,499 · Paid"}</T></V><V style={s.s22}><Art_c53c65 color={c.ink} /><T style={s.s21}>{"PDF"}</T></V></V><V style={s.s23}><V style={s.s19} accessibilityLabel={"Right"}><Art_809d37 /></V><V style={s.s2}><T style={s.s16}>{"8 Nov 2026"}</T><T style={s.s20}>{"Pro Monthly · ₹299 · Paid"}</T></V><V style={s.s22}><Art_c53c65 color={c.ink} /><T style={s.s21}>{"PDF"}</T></V></V><V style={s.s23}><V style={s.s19} accessibilityLabel={"Right"}><Art_809d37 /></V><V style={s.s2}><T style={s.s16}>{"8 Oct 2026"}</T><T style={s.s20}>{"Pro Monthly · ₹299 · Paid"}</T></V><V style={s.s22}><Art_c53c65 color={c.ink} /><T style={s.s21}>{"PDF"}</T></V></V><V style={s.s24}><T style={s.s25}>{"Cancel subscription"}</T></V><T style={s.s26}>{"If you cancel, Pro stays on until 8 Dec 2027. Your mistakes and plans are kept."}</T></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s7: { flex: 1 },
  s8: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.okT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.okInk },
  s10: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, flexShrink: 1 },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flexShrink: 1 },
  s13: { flexDirection: 'row', justifyContent: 'space-between' },
  s14: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 12 },
  s15: { height: 48, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s16: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s17: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s18: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s19: { width: 24, height: 24, borderRadius: 999, backgroundColor: c.okT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s20: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s21: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  s22: { height: 36, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s23: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s24: { minHeight: 48, flexDirection: 'row', alignItems: 'center' },
  s25: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.bad },
  s26: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, lineHeight: 18 },
  s27: { flex: 1, minHeight: 0 },
  s28: { paddingVertical: 8, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s29: { backgroundColor: c.bg, flex: 1 },
}));
