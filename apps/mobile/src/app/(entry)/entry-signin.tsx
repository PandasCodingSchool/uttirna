import { useState } from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { ApiError } from '../../api/client';
import { homeFor, useAuth } from '../../auth/AuthProvider';
import { useGoogleSignIn } from '../../auth/useGoogleSignIn';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_585c04, Art_911a19 } from '../../ui/art';

export default function EntrySigninScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const google = useGoogleSignIn(setError);

  const submit = async () => {
    if (busy) return;
    if (!email.trim() || !password) return setError('Enter your email and password.');
    setBusy(true);
    setError(null);
    try {
      const user = await signIn(email.trim(), password);
      router.replace(homeFor(user));
    } catch (e) {
      setError(e instanceof ApiError ? e.message : 'Something went wrong. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen top="bg" bottom="bg">
      <ScrollView style={s.s32} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <V style={s.s1}>
          <Press style={s.s0} onPress={back('entry-welcome')} accessibilityLabel={"Back"}>
            <Art_34f6c7 color={c.ink} />
          </Press>
        </V>
        <V style={s.s4}>
          <T style={s.s2}>{"Welcome back"}</T>
          <T style={s.s3}>{"Pick up where you left off."}</T>
        </V>
        <V style={s.s9}>
          <Press style={s.s8} onPress={() => {
            setError(null);
            google.signInWithGoogle();
          }}>
            <V style={s.s5}>
              <T style={s.s6}>{"G"}</T>
            </V>
            <T style={s.s7}>{"Continue with Google"}</T>
          </Press>
        </V>
        <V style={s.s12}>
          <V style={s.s10} />
          <T style={s.s11}>{"or with email"}</T>
          <V style={s.s10} />
        </V>
        <V style={s.s25}>
          {error ? (
            <V style={s.s15} accessibilityRole="alert">
              <V style={s.s13}>
                <Art_585c04 color={c.badInk} />
              </V>
              <T style={s.s14}>{error}</T>
            </V>
          ) : null}
          <V style={s.s18}>
            <T style={s.s16}>{"Email"}</T>
            <Field style={s.s17} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" textContentType="username" />
          </V>
          <V style={s.s18}>
            <T style={s.s16}>{"Password"}</T>
            <V>
              <Field
                style={[s.s19, !error && { borderWidth: 1, borderColor: c.ln2 }]}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!show}
                autoCapitalize="none"
                autoComplete="current-password"
                textContentType="password"
                onSubmitEditing={submit}
              />
              <Press style={s.s20} onPress={() => setShow((v) => !v)} accessibilityLabel={show ? 'Hide password' : 'Show password'}>
                <Art_911a19 color={c.ink2} />
              </Press>
            </V>
          </V>
          <Press style={s.s23} onPress={go('entry-forgot')}>
            <T style={s.s24}>{"Forgot password?"}</T>
          </Press>
        </V>
        <V style={s.s26} />
        <V style={s.s31}>
          <Press style={[s.s27, busy && { opacity: 0.6 }]} onPress={submit} disabled={busy}>
            {busy ? <ActivityIndicator color={c.onPri} /> : <T style={s.s28}>{"Sign in"}</T>}
          </Press>
          <T style={s.s29}>{"New here? "}<T style={s.s30} onPress={go('entry-auth')}>{"Create an account"}</T>
          </T>
        </V>
      </ScrollView>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { paddingTop: 10, paddingRight: 8, paddingLeft: 8 },
  s2: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, letterSpacing: -0.52 },
  s3: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, marginTop: 6 },
  s4: { paddingTop: 8, paddingRight: 24, paddingLeft: 24 },
  s5: { width: 27, height: 27, borderRadius: 999, borderWidth: 1.5, borderColor: c.ink, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  s7: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s8: { height: 54, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s9: { paddingTop: 24, paddingRight: 20, paddingLeft: 20 },
  s10: { flex: 1, height: 1, backgroundColor: c.ln },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, flexShrink: 1 },
  s12: { gap: 12, paddingTop: 20, paddingRight: 24, paddingBottom: 4, paddingLeft: 24, flexDirection: 'row', alignItems: 'center' },
  s13: { marginTop: 1 },
  s14: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.badInk, lineHeight: 20, flexShrink: 1 },
  s15: { gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.badT, flexDirection: 'row', alignItems: 'flex-start' },
  s16: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s17: { height: 52, paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s18: { gap: 6 },
  s19: { width: '100%', height: 52, paddingRight: 56, paddingLeft: 14, borderWidth: 2, borderColor: c.bad, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s20: { position: 'absolute', right: 4, top: 4, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.bad },
  s22: { gap: 6, flexDirection: 'row', alignItems: 'center' },
  s23: { alignSelf: 'flex-start', minHeight: 44, flexDirection: 'row', alignItems: 'center' },
  s24: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.priInk, textDecorationLine: 'underline' },
  s25: { paddingTop: 12, paddingRight: 20, paddingLeft: 20, gap: 16 },
  s26: { flex: 1 },
  s27: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s28: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s29: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, textAlign: 'center' },
  s30: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.priInk, textAlign: 'center', textDecorationLine: 'underline' },
  s31: { paddingRight: 20, paddingBottom: 28, paddingLeft: 20, gap: 12 },
  s32: { backgroundColor: c.bg, flex: 1 },
}));
