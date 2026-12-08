import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_954c0d, Art_a509ae, Art_c8efad, Art_e2a33c } from '../../ui/art';

export default function PlannerCreate2Screen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s30}><V style={s.s4}><Press style={s.s0} onPress={back('planner-create-1')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Create a plan"}</T><T style={s.s2} numberOfLines={1}>{"Step 2 of 3"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s25} contentContainerStyle={s.s26}><V style={s.s9}><V style={s.s8} accessibilityLabel={"Step 2 of 3"}><V style={s.s5} /><V style={s.s6} /><V style={s.s7} /></V></V><V><V style={s.s17}><V style={s.s13}><T style={s.s10}>{"Economy"}</T><V style={s.s11}><T style={s.s12}>{"weak, goes first"}</T></V></V><Press style={s.s14} accessibilityLabel={"Fewer days for Economy"}><Art_c8efad color={c.ink} /></Press><V style={s.s15}><T style={s.s16}>{"22 d"}</T></V><Press style={s.s14} accessibilityLabel={"More days for Economy"}><Art_e2a33c color={c.ink} /></Press></V><V style={s.s17}><V style={s.s13}><T style={s.s10}>{"Polity"}</T></V><Press style={s.s14} accessibilityLabel={"Fewer days for Polity"}><Art_c8efad color={c.ink} /></Press><V style={s.s15}><T style={s.s16}>{"20 d"}</T></V><Press style={s.s14} accessibilityLabel={"More days for Polity"}><Art_e2a33c color={c.ink} /></Press></V><V style={s.s17}><V style={s.s13}><T style={s.s10}>{"History"}</T></V><Press style={s.s14} accessibilityLabel={"Fewer days for History"}><Art_c8efad color={c.ink} /></Press><V style={s.s15}><T style={s.s16}>{"24 d"}</T></V><Press style={s.s14} accessibilityLabel={"More days for History"}><Art_e2a33c color={c.ink} /></Press></V><V style={s.s17}><V style={s.s13}><T style={s.s10}>{"Geography"}</T></V><Press style={s.s14} accessibilityLabel={"Fewer days for Geography"}><Art_c8efad color={c.ink} /></Press><V style={s.s15}><T style={s.s16}>{"18 d"}</T></V><Press style={s.s14} accessibilityLabel={"More days for Geography"}><Art_e2a33c color={c.ink} /></Press></V><V style={s.s17}><V style={s.s13}><T style={s.s10}>{"Environment"}</T></V><Press style={s.s14} accessibilityLabel={"Fewer days for Environment"}><Art_c8efad color={c.ink} /></Press><V style={s.s15}><T style={s.s16}>{"16 d"}</T></V><Press style={s.s14} accessibilityLabel={"More days for Environment"}><Art_e2a33c color={c.ink} /></Press></V><V style={s.s17}><V style={s.s13}><T style={s.s10}>{"Science & Tech"}</T></V><Press style={s.s14} accessibilityLabel={"Fewer days for Science & Tech"}><Art_c8efad color={c.ink} /></Press><V style={s.s15}><T style={s.s16}>{"12 d"}</T></V><Press style={s.s14} accessibilityLabel={"More days for Science & Tech"}><Art_e2a33c color={c.ink} /></Press></V></V><V style={s.s24}><V style={s.s19}><V><T style={s.s10}>{"Weak topics first"}</T></V><V><T style={s.s18}>{"From your tests and self-rating"}</T></V></V><V style={s.s21}><Art_954c0d /><T style={s.s20}>{"Pro"}</T></V><Press style={s.s23} accessibilityLabel={"Weak topics first"}><V style={s.s22}><Art_a509ae /></V></Press></V></ScrollView><V style={s.s29}><Press style={s.s27} onPress={go('planner-create-3')}><T style={s.s28}>{"Next: your week"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { flex: 1, height: 6, borderRadius: 3, backgroundColor: c.pri },
  s6: { flex: 1, height: 12, borderRadius: 3, backgroundColor: c.pri },
  s7: { flex: 1, height: 18, borderRadius: 3, backgroundColor: c.ln },
  s8: { gap: 4, flex: 1, height: 18, flexDirection: 'row', alignItems: 'flex-end' },
  s9: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s10: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s11: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s12: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ambInk },
  s13: { flex: 1, gap: 8, flexWrap: 'wrap', flexDirection: 'row', alignItems: 'center' },
  s14: { width: 40, height: 40, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s15: { width: 52 },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, textAlign: 'center' },
  s17: { gap: 10, minHeight: 52, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s19: { flex: 1 },
  s20: { fontFamily: 'Manrope_800ExtraBold', fontSize: 11, color: c.ambInk, letterSpacing: 0.44 },
  s21: { gap: 4, height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: c.ambT, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s22: { position: 'absolute', right: 4, top: 4, width: 24, height: 24, borderRadius: 999, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s23: { width: 52, height: 32, borderRadius: 16, backgroundColor: c.pri, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s24: { gap: 12, minHeight: 52, flexDirection: 'row', alignItems: 'center' },
  s25: { flex: 1, minHeight: 0 },
  s26: { paddingVertical: 8, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s27: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s28: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s29: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s30: { backgroundColor: c.bg, flex: 1 },
}));
