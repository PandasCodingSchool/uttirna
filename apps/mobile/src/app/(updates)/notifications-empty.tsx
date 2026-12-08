import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_36a90b } from '../../ui/art';

export default function NotificationsEmptyScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s12}><V style={s.s3}><Press style={s.s0} onPress={back('home')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Notifications"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s10} contentContainerStyle={s.s11}><V style={s.s9}><V style={s.s4}><Art_36a90b /></V><T style={s.s5}>{"You’re all caught up"}</T><T style={s.s6}>{"Reports, revision reminders and challenge news"}{"\n"}{"will show up here."}</T><Press style={s.s7} onPress={go('notif-settings')}><T style={s.s8}>{"Notification settings"}</T></Press></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { width: 72, height: 72, borderRadius: 999, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 18, color: c.ink, textAlign: 'center' },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 21, textAlign: 'center' },
  s7: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk, textAlign: 'center' },
  s9: { gap: 10, paddingTop: 120, alignItems: 'center' },
  s10: { flex: 1, minHeight: 0 },
  s11: { paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s12: { backgroundColor: c.bg, flex: 1 },
}));
