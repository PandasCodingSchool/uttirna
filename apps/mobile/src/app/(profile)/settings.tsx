import { router } from 'expo-router';
import { useAuth } from '../../auth/AuthProvider';
import { ThemeMode, useTheme } from '../../theme';
import { Button, Chips, Heading, Page, Row } from '../../ui/form';
import { go } from '../../ui/nav';

const LANGUAGES: Record<string, string> = { en: 'English only', hi: 'हिंदी', mr: 'मराठी' };

export default function SettingsScreen() {
  const { user, signOut } = useAuth();
  const { mode, setMode } = useTheme();
  return (
    <Page title="Settings" from="more">
      <Heading>Appearance</Heading>
      <Chips<ThemeMode> label="Theme" options={[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']]} value={mode} onChange={setMode} />
      <Row title="Second language" detail={LANGUAGES[user?.preferred_language ?? 'en'] ?? user?.preferred_language} onPress={go('profile-edit')} />
      <Heading>Account</Heading>
      <Row title="Reminders" onPress={go('notif-settings')} />
      <Row title="Security and password" detail={user?.email} onPress={go('security')} />
      <Row title="Plan and billing" detail={user?.subscription_tier === 'PREMIUM' ? 'Pro' : 'Free'} onPress={go('subscription')} />
      <Heading>Support</Heading>
      <Row title="Send feedback" onPress={go('feedback')} />
      <Button quiet label="Sign out" onPress={() => signOut().finally(() => router.replace('/entry-welcome'))} />
    </Page>
  );
}
