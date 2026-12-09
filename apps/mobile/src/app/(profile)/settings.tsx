import { ScrollView } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles, ThemeMode, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_0bc052, Art_1fb5b4, Art_34f6c7, Art_68e8b5, Art_74c306, Art_7da2df, Art_8cebb2, Art_aea97f, Art_d4787e, Art_e82f05 } from '../../ui/art';

const THEME_MODES: ThemeMode[] = ['system', 'light', 'dark'];

export default function SettingsScreen() {
  const s = useStyles();
  const { signOut } = useAuth();
  // The Theme control drives the app theme: System, Light, Dark.
  const { colors: c, mode, setMode } = useTheme();
  const g0 = THEME_MODES.indexOf(mode);
  const set_g0 = (i: number) => setMode(THEME_MODES[i]);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s22}><V style={s.s3}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Settings"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s20} contentContainerStyle={s.s21}><V><T style={s.s4}>{"Appearance"}</T><V style={s.s11}><T style={s.s5}>{"Theme"}</T><V style={s.s10}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s7}>{"System"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s8} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s9}>{"System"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s7}>{"Light"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s8} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s9}>{"Light"}</T></Press>)}{g0 === 2 ? (<Press onPress={() => set_g0(2)} style={s.s6} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s7}>{"Dark"}</T></Press>) : (<Press onPress={() => set_g0(2)} style={s.s8} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s9}>{"Dark"}</T></Press>)}</V></V><Press style={s.s15} onPress={go('practice-textsize')}><V style={s.s12}><Art_8cebb2 /></V><V style={s.s2}><T style={s.s13}>{"Question text size"}</T><T style={s.s14}>{"115% · comfortable spacing"}</T></V><Art_68e8b5 /></Press><Press style={s.s17} onPress={go('profile-edit')}><V style={s.s12}><Art_e82f05 /></V><V style={s.s2}><T style={s.s13}>{"Second language"}</T><T style={s.s16}>{"हिंदी"}</T></V><Art_68e8b5 /></Press></V><V><T style={s.s4}>{"Account"}</T><Press style={s.s15} onPress={go('notif-settings')}><V style={s.s12}><Art_1fb5b4 /></V><V style={s.s2}><T style={s.s13}>{"Notifications"}</T></V><Art_68e8b5 /></Press><Press style={s.s15} onPress={go('security')}><V style={s.s12}><Art_0bc052 /></V><V style={s.s2}><T style={s.s13}>{"Security and password"}</T><T style={s.s14}>{"Signed in with email"}</T></V><Art_68e8b5 /></Press><Press style={s.s17} onPress={go('plans')}><V style={s.s12}><Art_74c306 /></V><V style={s.s2}><T style={s.s13}>{"Plan and billing"}</T><T style={s.s14}>{"Free"}</T></V><Art_68e8b5 /></Press></V><V><T style={s.s4}>{"Support"}</T><Press style={s.s15} onPress={go('feedback')}><V style={s.s12}><Art_aea97f /></V><V style={s.s2}><T style={s.s13}>{"Send feedback"}</T></V><Art_68e8b5 /></Press><V style={s.s17}><V style={s.s12}><Art_d4787e /></V><V style={s.s2}><T style={s.s13}>{"Help"}</T></V><Art_68e8b5 /></V></V><Press style={s.s19} onPress={() => signOut().finally(() => router.replace('/entry-welcome'))}><Art_7da2df /><T style={s.s18}>{"Sign out"}</T></Press></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.mut, letterSpacing: 0.72, textTransform: 'uppercase', marginBottom: 2 },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink, marginBottom: 8 },
  s6: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s8: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s10: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s11: { paddingTop: 8, paddingBottom: 4 },
  s12: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s15: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s16: { fontFamily: 'Mukta_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s17: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.bad },
  s19: { minHeight: 52, gap: 12, flexDirection: 'row', alignItems: 'center' },
  s20: { flex: 1, minHeight: 0 },
  s21: { paddingVertical: 8, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s22: { backgroundColor: c.bg, flex: 1 },
}));
