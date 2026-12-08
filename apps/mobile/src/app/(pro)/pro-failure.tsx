import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_4255b7, Art_e02685 } from '../../ui/art';

export default function ProFailureScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s18}><V style={s.s2}><Press style={s.s0} onPress={back('plans')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s1} /></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s11} contentContainerStyle={s.s12}><V style={s.s6}><V style={s.s3}><Art_4255b7 /></V><T style={s.s4}>{"Payment didn’t go through"}</T><T style={s.s5}>{"Your UPI app declined the request. You haven’t been charged. If money left your account, it returns within 5 working days."}</T></V><V style={s.s10}><V style={s.s9}><T style={s.s7}>{"Plan"}</T><T style={s.s8}>{"Pro Annual · ₹2,499"}</T></V><V style={s.s9}><T style={s.s7}>{"Method"}</T><T style={s.s8}>{"UPI · aarti@okicici"}</T></V><V style={s.s9}><T style={s.s7}>{"Reference"}</T><T style={s.s8}>{"UTR 6342 1180 9921"}</T></V></V></ScrollView><V style={s.s17}><V style={s.s13}><T style={s.s14}>{"Try another method"}</T></V><Press style={s.s15} onPress={go('pro-success')}><T style={s.s16}>{"Try again"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1 },
  s2: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s3: { width: 80, height: 80, borderRadius: 999, backgroundColor: c.badT, alignItems: 'center', justifyContent: 'center' },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, textAlign: 'center' },
  s5: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, textAlign: 'center' },
  s6: { gap: 12, alignItems: 'center' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, flexShrink: 1 },
  s8: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flexShrink: 1 },
  s9: { flexDirection: 'row', justifyContent: 'space-between' },
  s10: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s11: { flex: 1, minHeight: 0 },
  s12: { paddingHorizontal: 24, gap: 20, justifyContent: 'center', flexGrow: 1 },
  s13: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s14: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s15: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s17: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s18: { backgroundColor: c.bg, flex: 1 },
}));
