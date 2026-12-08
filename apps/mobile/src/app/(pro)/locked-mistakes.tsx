import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_202eb0, Art_34f6c7 } from '../../ui/art';

export default function LockedMistakesScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s24}><V style={s.s3}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Mistake notebook"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s22} contentContainerStyle={s.s23}><V style={s.s21}><V style={s.s7}><V style={s.s4} /><V style={s.s5} /><V style={s.s6} /></V><V style={s.s7}><V style={s.s4} /><V style={s.s5} /><V style={s.s6} /></V><V style={s.s7}><V style={s.s4} /><V style={s.s5} /><V style={s.s6} /></V><V style={s.s7}><V style={s.s4} /><V style={s.s5} /><V style={s.s6} /></V><V style={s.s7}><V style={s.s4} /><V style={s.s5} /><V style={s.s6} /></V><V style={s.s20}><V style={s.s19}><V style={s.s12}><V style={s.s8}><Art_202eb0 /></V><V style={s.s11}><T style={s.s9}>{"64 mistakes saved for you"}</T><T style={s.s10}>{"Every wrong answer, grouped by subject and how often you miss it."}</T></V></V><V><V style={s.s14}><T style={s.s15}>{"•"}</T><V style={s.s11}><T style={s.s13}>{"Filter by subject or “missed 2+ times”"}</T></V></V><V style={s.s14}><T style={s.s15}>{"•"}</T><V style={s.s11}><T style={s.s13}>{"Solve again right in the list"}</T></V></V><V style={s.s14}><T style={s.s15}>{"•"}</T><V style={s.s11}><T style={s.s13}>{"Practise them all as one test"}</T></V></V></V><Press style={s.s16} onPress={go('plans')}><T style={s.s17}>{"Unlock with Pro"}</T></Press><T style={s.s18}>{"Your mistakes stay saved either way."}</T></V></V></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { width: '40%', height: 10, borderRadius: 7, backgroundColor: c.sf2 },
  s5: { width: '95%', height: 14, borderRadius: 7, backgroundColor: c.sf2 },
  s6: { width: '70%', height: 14, borderRadius: 7, backgroundColor: c.sf2 },
  s7: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: c.ln, gap: 6, opacity: 0.35 },
  s8: { width: 44, height: 44, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s9: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s11: { flex: 1 },
  s12: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s13: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 22, flexShrink: 1 },
  s14: { flexDirection: 'row' },
  s15: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 22, width: 18 },
  s16: { height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, textAlign: 'center' },
  s19: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 18, gap: 12, boxShadow: `0px 8px 24px ${c.shadow}` },
  s20: { position: 'absolute', left: 0, right: 0, top: 70 },
  s21: { gap: 0 },
  s22: { flex: 1, minHeight: 0 },
  s23: { paddingVertical: 4, paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s24: { backgroundColor: c.bg, flex: 1 },
}));
