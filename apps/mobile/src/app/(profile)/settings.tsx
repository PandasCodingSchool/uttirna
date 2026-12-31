import { router } from 'expo-router';
import { useState } from 'react';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles, ThemeMode, useTheme } from '../../theme';
import { Segment } from '../../ui/choices';
import { Page } from '../../ui/form';
import { Icon, MenuRow, Section } from '../../ui/menu';
import { go } from '../../ui/nav';
import { Press, T, V } from '../../ui/primitives';
import { SHORT_NAME } from '../../ui/question';
import { ReadingSheet, useReading } from '../../ui/reading';

const LANGUAGES: Record<string, string> = { en: 'English only', hi: 'हिंदी', mr: 'मराठी' };

export default function SettingsScreen() {
  const s = useStyles();
  const { user, signOut } = useAuth();
  const { mode, setMode, colors: c } = useTheme();
  const reading = useReading();
  const [sizing, setSizing] = useState(false);
  const second = user?.preferred_language === 'hi' || user?.preferred_language === 'mr' ? user.preferred_language : null;
  return (
    <Page title="Settings" from="more">
      <V style={s.group}>
        <Section title="Appearance" />
        <T style={s.label}>Theme</T>
        <Segment<ThemeMode> items={[{ label: 'System', value: 'system' }, { label: 'Light', value: 'light' }, { label: 'Dark', value: 'dark' }]} value={mode} onChange={setMode} />
        <MenuRow plain icon="textSize" title="Question text size" detail={`${Math.round(reading.scale * 100)}% · ${reading.spacing} spacing`} onPress={() => setSizing(true)} />
        <MenuRow plain icon="language" title="Second language" detail={LANGUAGES[user?.preferred_language ?? 'en'] ?? user?.preferred_language} onPress={go('profile-edit')} />
      </V>
      <V style={s.group}>
        <Section title="Account" />
        <MenuRow plain icon="bell" title="Notifications" onPress={go('notif-settings')} />
        <MenuRow plain icon="shield" title="Security and password" detail={user?.email} onPress={go('security')} />
        <MenuRow plain icon="card" title="Plan and billing" detail={user?.subscription_tier === 'PREMIUM' ? 'Pro' : 'Free'} onPress={go('subscription')} />
      </V>
      <V style={s.group}>
        <Section title="Support" />
        <MenuRow plain icon="feedback" title="Help" onPress={go('help')} />
        <MenuRow plain icon="feedback" title="Send feedback" onPress={go('feedback')} />
      </V>
      <Press style={s.signOut} onPress={() => signOut().finally(() => router.replace('/entry-welcome'))}>
        <Icon name="signOut" color={c.bad} />
        <T style={s.signOutText}>Sign out</T>
      </Press>
      <ReadingSheet visible={sizing} onClose={() => setSizing(false)} secondName={second ? SHORT_NAME[second as 'hi' | 'mr'] : null} />
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  group: { gap: 6 },
  label: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  signOut: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48 },
  signOutText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.bad },
}));
