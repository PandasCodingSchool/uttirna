import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { dailyUsage } from '../../api/account';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles } from '../../theme';
import { go } from '../../ui/nav';
import { Heading, Row } from '../../ui/form';
import { Screen, T, V } from '../../ui/primitives';
import { TabBar } from '../../ui/TabBar';

export default function MoreScreen() {
  const s = useStyles();
  const { user } = useAuth();
  const [usage, setUsage] = useState<Awaited<ReturnType<typeof dailyUsage>> | null>(null);
  useFocusEffect(
    useCallback(() => {
      dailyUsage().then(setUsage, () => setUsage(null));
    }, []),
  );

  const about = [user?.username && `@${user.username}`, [user?.target_exam, user?.target_year].filter(Boolean).join(' '), user?.state]
    .filter(Boolean)
    .join(' · ');

  return (
    <Screen top="bg" bottom="nav">
      <V style={s.screen}>
        <ScrollView style={s.screen} contentContainerStyle={s.body}>
          <T style={s.title}>More</T>
          <Row title={user?.full_name ?? 'Your profile'} detail={about || user?.email} onPress={() => router.push('/profile-edit')} />
          {usage?.limited ? (
            <Row title={`Free plan · ${usage.remaining} of ${usage.limit} left today`} detail="Unlimited questions and full analysis with Pro" onPress={go('plans')} />
          ) : null}
          <Heading>Revise</Heading>
          <Row title="Mistake notebook" onPress={go('mistakes')} />
          <Row title="Bookmarks" onPress={go('bookmarks')} />
          <Heading>Compete</Heading>
          <Row title="Challenges" onPress={go('challenges')} />
          <Row title="Leaderboard" onPress={go('leaderboard')} />
          <Row title="Milestones" onPress={go('badges')} />
          <Heading>Updates</Heading>
          <Row title="Current affairs" onPress={go('current-affairs')} />
          <Row title="Announcements" onPress={go('announcements')} />
          <Row title="Settings" onPress={go('settings')} />
        </ScrollView>
        <TabBar active="more" />
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  body: { padding: 16, gap: 10 },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink },
}));
