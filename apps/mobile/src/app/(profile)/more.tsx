import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { dailyUsage } from '../../api/account';
import { api } from '../../api/client';
import { listBookmarks } from '../../api/library';
import { listMistakes } from '../../api/practice';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles, useTheme } from '../../theme';
import { Art_f524ca, Art_ff5d78 } from '../../ui/art';
import { Avatar } from '../../ui/avatar';
import { Icon, IconName, MenuRow, Section } from '../../ui/menu';
import { go } from '../../ui/nav';
import { Press, Screen, T, V } from '../../ui/primitives';
import { TabBar } from '../../ui/TabBar';

type Counts = { usage?: Awaited<ReturnType<typeof dailyUsage>>; mistakes?: number; bookmarks?: number; rank?: number; unread?: number };

const questions = (n?: number) => (n === undefined ? undefined : `${n} ${n === 1 ? 'question' : 'questions'}`);

export default function MoreScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { user } = useAuth();
  const [counts, setCounts] = useState<Counts>({});

  useFocusEffect(
    useCallback(() => {
      // Each count is an extra: a row still works when its request fails (mistakes are refused on a limited plan).
      const set = (patch: Counts) => setCounts((now) => ({ ...now, ...patch }));
      dailyUsage().then((usage) => set({ usage }), () => {});
      listMistakes('all').then((r) => set({ mistakes: r.counts.open }), () => {});
      listBookmarks({ limit: 1 }).then((r) => set({ bookmarks: r.total }), () => {});
      api<{ me: { rank?: number } | null }>('/leaderboard?limit=1').then((r) => set({ rank: r.me?.rank }), () => {});
      api<{ unread_count: number }>('/notifications?limit=1').then((r) => set({ unread: r.unread_count }), () => {});
    }, []),
  );

  const about = [user?.username && `@${user.username}`, [user?.target_exam, user?.target_year].filter(Boolean).join(' '), user?.state]
    .filter(Boolean)
    .join(' · ');
  const { usage } = counts;

  const row = (icon: IconName, title: string, to: string, detail?: string) => (
    <MenuRow key={to} icon={icon} title={title} detail={detail} plain={to === 'settings'} onPress={go(to)} />
  );

  return (
    <Screen top="bg" bottom="nav">
      <V style={s.screen}>
        <V style={s.header}>
          <T style={s.title}>More</T>
          <Press style={s.action} onPress={go('search')} accessibilityLabel="Search">
            <Art_f524ca color={c.ink} />
          </Press>
          <Press style={s.action} onPress={go('notifications')} accessibilityLabel={counts.unread ? `Notifications, ${counts.unread} new` : 'Notifications'}>
            <Art_ff5d78 color={c.ink} />
            {counts.unread ? <V style={s.dot} /> : null}
          </Press>
        </V>
        <ScrollView style={s.screen} contentContainerStyle={s.body}>
          <Press style={s.profile} onPress={() => router.push('/profile-edit')}>
            <Avatar image={user?.profile_image} name={user?.full_name} />
            <V style={s.grow}>
              <T style={s.person}>{user?.full_name ?? 'Your profile'}</T>
              <T style={s.sub}>{about || user?.email}</T>
            </V>
            <Icon name="chevron" color={c.mut} size={18} />
          </Press>
          {usage?.limited ? (
            <Press style={s.plan} onPress={go('plans')}>
              <Icon name="star" color={c.ambInk} />
              <V style={s.grow}>
                <T style={s.name}>{`Free plan · ${usage.remaining} of ${usage.limit} left today`}</T>
                <T style={s.sub}>Unlimited questions and full analysis with Pro</T>
              </V>
              <Icon name="chevron" color={c.mut} size={18} />
            </Press>
          ) : null}
          <V>
            <Section title="Revise" />
            {row('mistakes', 'Mistake notebook', 'mistakes', questions(counts.mistakes))}
            {row('bookmarks', 'Bookmarks', 'bookmarks', questions(counts.bookmarks))}
          </V>
          <V>
            <Section title="Compete" />
            {row('challenges', 'Challenges', 'challenges')}
            {row('leaderboard', 'Leaderboard', 'leaderboard', counts.rank ? `#${counts.rank.toLocaleString('en-IN')} nationally` : undefined)}
            {row('milestones', 'Milestones', 'badges', `${user?.current_streak ?? 0}-day streak`)}
          </V>
          <V>
            <Section title="Updates" />
            {row('affairs', 'Current affairs', 'current-affairs')}
            {row('announcements', 'Announcements', 'announcements')}
            {row('settings', 'Settings', 'settings')}
          </V>
        </ScrollView>
        <TabBar active="more" />
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  grow: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 12, paddingLeft: 20, paddingRight: 8, paddingBottom: 4 },
  title: { flex: 1, fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink },
  action: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 4, backgroundColor: c.amb },
  body: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 20, gap: 12 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16 },
  person: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink },
  plan: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.ambT, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16 },
  name: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
}));
