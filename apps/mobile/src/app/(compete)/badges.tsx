import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_1ce45c, Art_3349cd, Art_34f6c7, Art_4ee750, Art_7f785b } from '../../ui/art';

export default function BadgesScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s24}><V style={s.s3}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Milestones"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s22} contentContainerStyle={s.s23}><V style={s.s10}><V style={s.s8}><V style={s.s7}><V style={s.s5}><Art_1ce45c /><T style={s.s4}>{"12"}</T></V><T style={s.s6}>{"day streak · best 19"}</T></V></V><V style={s.s8}><V style={s.s7}><T style={s.s4}>{"4,820"}</T><T style={s.s6}>{"XP · level 9"}</T></V></V><V style={s.s8}><V style={s.s7}><T style={s.s4}>{"7"}</T><T style={s.s6}>{"of 24 badges"}</T></V></V></V><T style={s.s11}>{"Rest days and missed days never reset XP. A missed day ends a streak, nothing more."}</T><V><V style={s.s17}><V style={s.s12}><Art_7f785b /></V><V style={s.s16}><T style={s.s13}>{"30-day streak"}</T><T style={s.s6}>{"12 of 30 days"}</T><V style={s.s15} accessibilityLabel={"40%"}><V style={s.s14} /></V></V></V><V style={s.s17}><V style={s.s12}><Art_7f785b /></V><V style={s.s16}><T style={s.s13}>{"50 full tests"}</T><T style={s.s6}>{"23 of 50"}</T><V style={s.s15} accessibilityLabel={"46%"}><V style={s.s18} /></V></V></V><V style={s.s17}><V style={s.s12}><Art_7f785b /></V><V style={s.s16}><T style={s.s13}>{"Mistake fixer"}</T><T style={s.s6}>{"Solve 100 past mistakes correctly · 64 of 100"}</T><V style={s.s15} accessibilityLabel={"64%"}><V style={s.s19} /></V></V></V><V style={s.s17}><V style={s.s12}><Art_7f785b /></V><V style={s.s16}><T style={s.s13}>{"Polity, covered"}</T><T style={s.s6}>{"Tick every Polity subtopic · 46%"}</T><V style={s.s15} accessibilityLabel={"46%"}><V style={s.s18} /></V></V></V><V style={s.s17}><V style={s.s20}><Art_4ee750 /></V><V style={s.s16}><T style={s.s13}>{"1,000 questions"}</T><T style={s.s6}>{"Earned 21 Nov"}</T><V style={s.s5}><Art_3349cd /><T style={s.s21}>{"Earned"}</T></V></V></V><V style={s.s17}><V style={s.s20}><Art_4ee750 /></V><V style={s.s16}><T style={s.s13}>{"7-day streak"}</T><T style={s.s6}>{"Earned 3 Dec"}</T><V style={s.s5}><Art_3349cd /><T style={s.s21}>{"Earned"}</T></V></V></V></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink },
  s5: { gap: 4, flexDirection: 'row', alignItems: 'center' },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s7: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 12, gap: 2 },
  s8: { flex: 1, minWidth: 0 },
  s9: { flexDirection: 'row', gap: 8 },
  s10: { gap: 8, flexDirection: 'row' },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s12: { width: 56, height: 56, borderRadius: 999, borderWidth: 2, borderColor: c.ln2, borderStyle: 'dashed', flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s14: { width: '40%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s15: { height: 6, backgroundColor: c.sf2, borderRadius: 6, overflow: 'hidden', flexShrink: 0 },
  s16: { flex: 1, gap: 4 },
  s17: { gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s18: { width: '46%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s19: { width: '64%', height: 6, backgroundColor: c.pri, borderRadius: 6 },
  s20: { width: 56, height: 56, borderRadius: 999, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s21: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.okInk },
  s22: { flex: 1, minHeight: 0 },
  s23: { paddingVertical: 8, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s24: { backgroundColor: c.bg, flex: 1 },
}));
