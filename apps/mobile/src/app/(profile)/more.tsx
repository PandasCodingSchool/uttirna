import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_182b2d, Art_32728b, Art_68e8b5, Art_8bd8e9, Art_bc015b, Art_c343eb, Art_c9c838, Art_d1ec23, Art_dbc763, Art_f51346, Art_f524ca, Art_ff5d78 } from '../../ui/art';

export default function MoreScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.s25}><V style={s.s3}><T style={s.s0}>{"More"}</T><Press style={s.s1} onPress={go('search')} accessibilityLabel={"Search"}><Art_f524ca color={c.ink} /></Press><Press style={s.s1} onPress={go('notifications')} accessibilityLabel={"Notifications, 3 new"}><Art_ff5d78 color={c.ink} /><V style={s.s2} /></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s23} contentContainerStyle={s.s24}><Press style={s.s10} onPress={go('profile-edit')}><V style={s.s9}><V style={s.s4}><T style={s.s5}>{"AK"}</T></V><V style={s.s8}><T style={s.s6}>{"Aarti Kulkarni"}</T><T style={s.s7}>{"@aarti_k · UPSC CSE 2027 · Maharashtra"}</T></V><Art_68e8b5 /></V></Press><Press style={s.s14} onPress={go('plans')}><V style={s.s9}><V style={s.s11}><Art_32728b /></V><V style={s.s8}><T style={s.s12}>{"Free plan · 14 of 20 left today"}</T><T style={s.s13}>{"Unlimited questions and full analysis with Pro"}</T></V><Art_68e8b5 /></V></Press><V><T style={s.s15}>{"Revise"}</T><Press style={s.s20} onPress={go('mistakes')}><V style={s.s16}><Art_d1ec23 /></V><V style={s.s19}><T style={s.s17}>{"Mistake notebook"}</T><T style={s.s18}>{"64 questions"}</T></V><Art_68e8b5 /></Press><Press style={s.s21} onPress={go('bookmarks')}><V style={s.s16}><Art_8bd8e9 /></V><V style={s.s19}><T style={s.s17}>{"Bookmarks"}</T><T style={s.s18}>{"32 questions"}</T></V><Art_68e8b5 /></Press></V><V><T style={s.s15}>{"Compete"}</T><Press style={s.s20} onPress={go('challenges')}><V style={s.s16}><Art_dbc763 /></V><V style={s.s19}><T style={s.s17}>{"Challenges"}</T><T style={s.s18}>{"1 invite waiting"}</T></V><Art_68e8b5 /></Press><Press style={s.s20} onPress={go('leaderboard')}><V style={s.s16}><Art_f51346 /></V><V style={s.s19}><T style={s.s17}>{"Leaderboard"}</T><T style={s.s18}>{"#1,204 nationally"}</T></V><Art_68e8b5 /></Press><Press style={s.s21} onPress={go('badges')}><V style={s.s16}><Art_182b2d /></V><V style={s.s19}><T style={s.s17}>{"Milestones"}</T><T style={s.s18}>{"12-day streak · 7 badges"}</T></V><Art_68e8b5 /></Press></V><V><T style={s.s15}>{"Updates"}</T><Press style={s.s20} onPress={go('current-affairs')}><V style={s.s16}><Art_c9c838 /></V><V style={s.s19}><T style={s.s17}>{"Current affairs"}</T><T style={s.s18}>{"3 new today"}</T></V><Art_68e8b5 /></Press><Press style={s.s21} onPress={go('announcements')}><V style={s.s16}><Art_c343eb /></V><V style={s.s19}><T style={s.s17}>{"Announcements"}</T></V><Art_68e8b5 /></Press></V><Press style={s.s21} onPress={go('settings')}><V style={s.s22}><Art_bc015b /></V><V style={s.s19}><T style={s.s17}>{"Settings"}</T></V><Art_68e8b5 /></Press></ScrollView><TabBar active="more" /></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48, flex: 1 },
  s1: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s2: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s3: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { width: 52, height: 52, borderRadius: 999, backgroundColor: c.mist, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 18, color: c.priInk },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s8: { flex: 1 },
  s9: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s10: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s11: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s13: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s14: { backgroundColor: c.ambT, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s15: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.mut, letterSpacing: 0.72, textTransform: 'uppercase', marginBottom: 2 },
  s16: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s18: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s19: { flex: 1, minWidth: 0, flexShrink: 1 },
  s20: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s21: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s22: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s23: { flex: 1, minHeight: 0 },
  s24: { paddingVertical: 8, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s25: { backgroundColor: c.bg, flex: 1 },
}));
