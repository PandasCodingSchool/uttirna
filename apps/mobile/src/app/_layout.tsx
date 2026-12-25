import { ClerkProvider } from '@clerk/expo';
import { tokenCache } from '@clerk/expo/token-cache';
import { useFonts } from 'expo-font';
import { router, Stack, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import screens from '../screens.json';
import { AuthProvider, useAuth } from '../auth/AuthProvider';
import { GuestProvider } from '../auth/guest';
import { OnboardingProvider } from '../auth/onboarding';
import { ThemeProvider, useTheme } from '../theme';
import { fontAssets } from '../theme/fonts';

SplashScreen.preventAutoHideAsync().catch(() => {});

// Public by design; used only for Google sign-in.
const CLERK_KEY = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ?? '';

const TABS = ['home', 'practice', 'planner-today', 'analytics', 'more'];
/** Screens drawn as a sheet over a scrim in the design. */
const SHEETS = ['practice-filters', 'practice-textsize', 'test-palette', 'test-submit', 'test-pause', 'report-question', 'limit-sheet'];

function Navigator() {
  const { colors } = useTheme();
  const { status } = useAuth();
  const [group] = useSegments() as string[];
  // Everything outside the entry screens needs an account. Without this, a session that ends while the app is
  // open leaves the student on "Not authenticated" with no way to sign in again.
  const needsSignIn = status === 'signedOut' && !!group?.startsWith('(') && group !== '(entry)';
  useEffect(() => {
    if (needsSignIn) router.replace('/entry-welcome');
  }, [needsSignIn]);
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      {screens.map(([group, name]) => (
        <Stack.Screen
          key={name}
          name={`(${group})/${name}`}
          options={{ animation: TABS.includes(name) ? 'none' : SHEETS.includes(name) ? 'fade' : 'default' }}
        />
      ))}
    </Stack>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts(fontAssets);

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);

  if (!loaded && !error) return null;
  return (
    <ClerkProvider publishableKey={CLERK_KEY} tokenCache={tokenCache}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AuthProvider>
            <OnboardingProvider>
              <GuestProvider>
                <Navigator />
              </GuestProvider>
            </OnboardingProvider>
          </AuthProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </ClerkProvider>
  );
}
