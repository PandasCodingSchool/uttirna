import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_0b39b4, Art_34f6c7, Art_860b79, Art_9661b4, Art_c9c838, Art_d1ec23 } from '../../ui/art';

export default function NotificationsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s19}><V style={s.s5}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Notifications"}</T></V><V style={s.s3}><T style={s.s4}>{"Mark all read"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s17} contentContainerStyle={s.s18}><V style={s.s6}><T style={s.s7}>{"Today"}</T></V><Press style={s.s13} onPress={go('report-weekly')}><V style={s.s8}><Art_0b39b4 /></V><V style={s.s11}><T style={s.s9}>{"Your weekly report is ready: 11 h 40 min and +3 accuracy."}</T><T style={s.s10}>{"9:00 am"}</T></V><V style={s.s12} accessibilityLabel={"Unread"} /></Press><Press style={s.s13} onPress={go('challenge-result')}><V style={s.s14}><Art_9661b4 /></V><V style={s.s11}><T style={s.s9}>{"Rohan beat your score in "}<T style={s.s9}>{"Polity sprint"}</T>{". You’re now 3rd."}</T><T style={s.s10}>{"8:12 am"}</T></V><V style={s.s12} accessibilityLabel={"Unread"} /></Press><Press style={s.s13} onPress={go('srs-session')}><V style={s.s8}><Art_d1ec23 /></V><V style={s.s11}><T style={s.s9}>{"18 questions are due for revision."}</T><T style={s.s10}>{"7:30 am"}</T></V><V style={s.s12} accessibilityLabel={"Unread"} /></Press><V style={s.s15}><T style={s.s7}>{"Earlier"}</T></V><Press style={s.s13} onPress={go('current-affairs')}><V style={s.s8}><Art_c9c838 /></V><V style={s.s11}><T style={s.s16}>{"3 new current affairs explainers, with linked PYQs."}</T><T style={s.s10}>{"Yesterday"}</T></V></Press><Press style={s.s13} onPress={go('home')}><V style={s.s14}><Art_860b79 /></V><V style={s.s11}><T style={s.s16}>{"10 minutes tonight keeps your 12-day streak going."}</T><T style={s.s10}>{"Yesterday"}</T></V></Press></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { marginRight: 12, minHeight: 44, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
  s5: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s6: { paddingTop: 4 },
  s7: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.mut, letterSpacing: 0.72, textTransform: 'uppercase' },
  s8: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s9: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 20 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s11: { flex: 1 },
  s12: { width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb, flexShrink: 0 },
  s13: { gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'flex-start' },
  s14: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.ambT, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s15: { paddingTop: 12 },
  s16: { fontFamily: 'Manrope_500Medium', fontSize: 14, color: c.ink, lineHeight: 20 },
  s17: { flex: 1, minHeight: 0 },
  s18: { paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s19: { backgroundColor: c.bg, flex: 1 },
}));
