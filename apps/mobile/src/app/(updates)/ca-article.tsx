import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_54b76e, Art_738a56, Art_7f1562, Art_d5fb9e } from '../../ui/art';

export default function CaArticleScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s18}><V style={s.s2}><Press style={s.s0} onPress={back('current-affairs')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s1} /><Press style={s.s0} accessibilityLabel={"Save"}><Art_d5fb9e color={c.ink} /></Press><Press style={s.s0} accessibilityLabel={"Text size"}><Art_54b76e color={c.ink} /></Press><Press style={s.s0} accessibilityLabel={"Share"}><Art_738a56 color={c.ink} /></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s16} contentContainerStyle={s.s17}><V><V style={s.s3}><T style={s.s4}>{"Economy"}</T></V></V><T style={s.s5}>{"Monetary policy review: what repo, SDF and MSF each do"}</T><T style={s.s6}>{"8 Dec 2026 · 4 min read · "}<T style={s.s7}>{"हिंदी में पढ़ें"}</T></T><V><T style={s.s8}>{"The RBI’s Monetary Policy Committee sets the "}<T style={s.s9}>{"repo rate"}</T>{", the rate at which banks borrow from the RBI. Two other rates sit around it and form a corridor."}</T><T style={s.s8}>{"The "}<T style={s.s9}>{"Standing Deposit Facility"}</T>{" is the floor: banks park surplus money with the RBI without collateral. The "}<T style={s.s9}>{"Marginal Standing Facility"}</T>{" is the ceiling: banks borrow overnight at a penal rate."}</T></V><V style={s.s15}><V style={s.s11}><Art_7f1562 /><T style={s.s10}>{"Asked before"}</T></V><T style={s.s12}>{"3 PYQs test this corridor (2015, 2020, 2021)"}</T><Press style={s.s13} onPress={go('practice-question')}><T style={s.s14}>{"Practise these 3"}</T></Press></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1 },
  s2: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s3: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s4: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.priInk },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, lineHeight: 30, letterSpacing: -0.24 },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s7: { fontFamily: 'Mukta_400Regular', fontSize: 13, color: c.mut },
  s8: { fontFamily: 'Manrope_400Regular', fontSize: 17, color: c.ink, lineHeight: 28, marginBottom: 12 },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 17, color: c.ink, lineHeight: 28 },
  s10: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  s11: { gap: 8, flexDirection: 'row', alignItems: 'center' },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2 },
  s13: { height: 44, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.onPri },
  s15: { backgroundColor: c.mist, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 6 },
  s16: { flex: 1, minHeight: 0 },
  s17: { paddingVertical: 4, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s18: { backgroundColor: c.bg, flex: 1 },
}));
