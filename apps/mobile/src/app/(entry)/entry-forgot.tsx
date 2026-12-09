import { useState } from 'react';
import { ActivityIndicator, Linking } from 'react-native';
import { ApiError } from '../../api/client';
import { forgotPassword } from '../../api/auth';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_34f6c7, Art_91beeb } from '../../ui/art';

export default function EntryForgotScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (busy) return;
    if (!email.trim()) return setError('Enter the email you signed up with.');
    setBusy(true);
    setError(null);
    try {
      await forgotPassword(email.trim());
      setSent(true);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s19}>
        <V style={s.s1}>
          <Press style={s.s0} onPress={back('entry-signin')} accessibilityLabel={"Back"}>
            <Art_34f6c7 color={c.ink} />
          </Press>
        </V>
        <V style={s.s4}>
          <T style={s.s2}>{"Reset your password"}</T>
          <T style={s.s3}>{"Enter the email you signed up with. We’ll send a link to set a new password."}</T>
        </V>
        <V style={s.s12}>
          <V style={s.s7}>
            <T style={s.s5}>{"Email"}</T>
            <Field style={s.s6} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" onSubmitEditing={submit} />
          </V>
          {error ? <T style={{ fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.bad }} accessibilityRole="alert">{error}</T> : null}
          {sent ? (
            <V style={s.s11}>
              <V style={s.s8}>
                <Art_91beeb />
              </V>
              <T style={s.s9}>
                <T style={s.s10}>{"Link sent."}</T>{" It works for 1 hour. If you don’t see it in a few minutes, check Spam."}</T>
            </V>
          ) : null}
        </V>
        <V style={s.s13} />
        <V style={s.s18}>
          {sent ? (
            <>
              <Press style={s.s14} onPress={() => Linking.openURL('mailto:').catch(() => undefined)}>
                <T style={s.s15}>{"Open email app"}</T>
              </Press>
              <Press style={s.s16} onPress={submit} disabled={busy}>
                <T style={s.s17}>{busy ? 'Sending…' : 'Send again'}</T>
              </Press>
            </>
          ) : (
            <Press style={[s.s14, busy && { opacity: 0.6 }]} onPress={submit} disabled={busy}>
              {busy ? <ActivityIndicator color={c.onPri} /> : <T style={s.s15}>{"Send reset link"}</T>}
            </Press>
          )}
        </V>
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { paddingTop: 10, paddingRight: 8, paddingLeft: 8 },
  s2: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, letterSpacing: -0.52 },
  s3: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, lineHeight: 22, marginTop: 6 },
  s4: { paddingTop: 8, paddingRight: 24, paddingLeft: 24 },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s6: { height: 52, paddingHorizontal: 14, borderWidth: 2, borderColor: c.pri, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s7: { gap: 6 },
  s8: { marginTop: 1 },
  s9: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20, flexShrink: 1 },
  s10: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 20 },
  s11: { gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.mist, flexDirection: 'row', alignItems: 'flex-start' },
  s12: { paddingTop: 24, paddingRight: 20, paddingLeft: 20, gap: 16 },
  s13: { flex: 1 },
  s14: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s15: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s16: { height: 48, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  s17: { fontFamily: 'Manrope_600SemiBold', fontSize: 15, color: c.mut, textAlign: 'center' },
  s18: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20, gap: 10 },
  s19: { backgroundColor: c.bg, flex: 1 },
}));
