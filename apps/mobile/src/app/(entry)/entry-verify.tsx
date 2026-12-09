import { Linking } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { Art_34f6c7, Art_ac10df } from '../../ui/art';

export default function EntryVerifyScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { user, signOut } = useAuth();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s17}>
        <V style={s.s1}>
          <Press style={s.s0} onPress={() => signOut().then(() => router.replace('/entry-signup'))} accessibilityLabel={"Back"}>
            <Art_34f6c7 color={c.ink} />
          </Press>
        </V>
        <V style={s.s8}>
          <V style={s.s3}>
            <Art_ac10df />
            <V style={s.s2} />
          </V>
          <T style={s.s4}>{"Check your inbox"}</T>
          <T style={s.s5}>{"We sent a link to"}{"\n"}<T style={s.s6}>{user?.email ?? 'your email'}</T>{"\n"}{"Tap it to verify your email. It works for 24 hours."}</T>
          <T style={s.s7}>{"Not there? Check Spam or Promotions."}</T>
        </V>
        <V style={s.s9} />
        <V style={s.s16}>
          <Press style={s.s10} onPress={() => router.replace('/onb-exam')}>
            <T style={s.s11}>{"Continue setting up"}</T>
          </Press>
          <Press style={s.s12} onPress={() => Linking.openURL('mailto:').catch(() => undefined)}>
            <T style={s.s13}>{"Open email app"}</T>
          </Press>
          <Press style={s.s14} onPress={() => signOut().then(() => router.replace('/entry-signup'))}>
            <T style={s.s15}>{"Use a different email"}</T>
          </Press>
        </V>
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { paddingTop: 10, paddingRight: 8, paddingLeft: 8 },
  s2: { position: 'absolute', top: 14, right: 14, width: 28, height: 28, borderRadius: 999, backgroundColor: c.amb, borderWidth: 3, borderColor: c.bg },
  s3: { width: 120, height: 120, borderRadius: 999, backgroundColor: c.mist, alignItems: 'center', justifyContent: 'center' },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, letterSpacing: -0.52, textAlign: 'center', marginTop: 12 },
  s5: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink2, lineHeight: 25, textAlign: 'center' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, lineHeight: 25, textAlign: 'center' },
  s7: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, lineHeight: 21, textAlign: 'center', marginTop: 4 },
  s8: { paddingTop: 40, paddingRight: 24, paddingLeft: 24, gap: 12, alignItems: 'center' },
  s9: { flex: 1 },
  s10: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s12: { height: 48, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_600SemiBold', fontSize: 15, color: c.mut, textAlign: 'center' },
  s14: { height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.priInk },
  s16: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20, gap: 10 },
  s17: { backgroundColor: c.bg, flex: 1 },
}));
