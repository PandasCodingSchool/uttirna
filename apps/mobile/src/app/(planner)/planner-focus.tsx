import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_52ae59, Art_6eb076, Art_a086fc, Art_e02685 } from '../../ui/art';

export default function PlannerFocusScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s20}><V style={s.s2}><Press style={s.s0} onPress={back('planner-today')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s1} /></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s13} contentContainerStyle={s.s14}><V><T style={s.s3}>{"Economy · Inflation & monetary policy"}</T><T style={s.s4}>{"Read + 15 PYQs"}</T></V><V style={s.s8}><Art_52ae59 /><V style={s.s7}><T style={s.s5}>{"17:42"}</T><T style={s.s6}>{"of 25 min"}</T></V></V><V style={s.s10}><T style={s.s9}>{"Session 2 of 4"}</T><T style={s.s9}>{"·"}</T><T style={s.s9}>{"Break 5 min after"}</T></V><V style={s.s12}><Art_a086fc /><T style={s.s11}>{"Notifications are muted until the timer ends."}</T></V></ScrollView><V style={s.s19}><V style={s.s16}><Art_6eb076 color={c.ink} /><T style={s.s15}>{"Pause"}</T></V><Press style={s.s17} onPress={go('practice-question')}><T style={s.s18}>{"Open practice"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1 },
  s2: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s3: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut, textAlign: 'center' },
  s4: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center', marginTop: 2 },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 52, color: c.ink, letterSpacing: -1.04, fontVariant: ['tabular-nums'] },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut },
  s7: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  s8: { alignSelf: 'center', width: 260, height: 260 },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, flexShrink: 1 },
  s10: { gap: 8, flexDirection: 'row', justifyContent: 'center' },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flex: 1 },
  s12: { gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s13: { flex: 1, minHeight: 0 },
  s14: { paddingVertical: 8, paddingHorizontal: 24, gap: 22, justifyContent: 'center', flexGrow: 1 },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink },
  s16: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s17: { flex: 1.3, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s19: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.bg, flexDirection: 'row', alignItems: 'center' },
  s20: { backgroundColor: c.bg, flex: 1 },
}));
