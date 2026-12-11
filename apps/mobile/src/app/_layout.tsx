import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import screens from '../screens.json';
import { AuthProvider } from '../auth/AuthProvider';
import { OnboardingProvider } from '../auth/onboarding';
import { ThemeProvider, useTheme } from '../theme';
import { fontAssets } from '../theme/fonts';

SplashScreen.preventAutoHideAsync().catch(() => {});

const TABS = ['home', 'practice', 'planner-today', 'analytics', 'more'];
/** Screens drawn as a sheet over a scrim in the design. */
const SHEETS = ['home-log', 'practice-filters', 'practice-textsize', 'test-palette', 'test-submit', 'test-pause', 'report-question', 'limit-sheet'];

function Navigator() {
  const { colors } = useTheme();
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
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <OnboardingProvider>
            <Navigator />
          </OnboardingProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
