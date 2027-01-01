import { Href, router } from 'expo-router';
import { useState } from 'react';
import { Linking } from 'react-native';
import { markAllRead, markRead, notificationFeed } from '../../api/library';
import { makeStyles } from '../../theme';
import { Button, Note, Page } from '../../ui/form';
import { ListRow } from '../../ui/list';
import { IconName, Section } from '../../ui/menu';
import { go } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { Press, T } from '../../ui/primitives';
import { Notice } from '../../ui/state';

/** The app screen for a notification's web address; null when the app has nothing to show for it. */
function screenFor(url: string | null): Href | null {
  if (!url) return null;
  const [path, query = ''] = url.split('?');
  const params = new URLSearchParams(query);
  if (path === '/study-planner') return '/planner-today';
  if (path === '/dashboard') return '/home';
  if (path === '/practice-exam') {
    if (params.get('source') === 'revision') return { pathname: '/practice-question', params: { source: 'revision' } };
    const subject = params.get('subject');
    return subject ? { pathname: '/practice-question', params: { subject, topic: params.get('topic') ?? '' } } : '/practice';
  }
  const challenge = path.match(/^\/challenges\/(\d+)$/);
  if (challenge) return { pathname: '/challenge-landing', params: { id: challenge[1] } };
  const article = path.match(/^\/learn\/current-affairs(?:\/(\d+))?$/);
  if (article) return article[1] ? { pathname: '/ca-article', params: { id: article[1] } } : '/current-affairs';
  const exam = path.match(/^\/exam\/(\d+)$/);
  return exam ? { pathname: '/test-intro', params: { exam: exam[1] } } : null;
}

// The server's times are UTC, with or without saying so
const parse = (iso: string) => new Date(/[zZ]|\+\d\d:?\d\d$/.test(iso) ? iso : `${iso}Z`);
const isToday = (iso: string | null) => !!iso && parse(iso).toDateString() === new Date().toDateString();
const when = (iso: string | null) => {
  if (!iso) return '';
  const d = parse(iso);
  return isToday(iso) ? d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }) : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

const iconFor = (screen: Href | null): IconName => {
  const to = JSON.stringify(screen ?? '');
  if (to.includes('challenge')) return 'challenges';
  if (to.includes('revision')) return 'mistakes';
  if (to.includes('affairs') || to.includes('ca-article')) return 'affairs';
  if (to.includes('planner')) return 'milestones';
  return 'announcements';
};

type Item = { key: string; title: string; message: string; date: string | null; unread: boolean; screen: Href | null; link: string | null };

export default function NotificationsScreen() {
  const s = useStyles();
  const { data, error, reload } = useLoad(notificationFeed);
  const [open, setOpen] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const announcements = new Map(data?.items.map((a) => [a.id, a]));
  const unread: Item[] = (data?.notifications ?? []).map((n) => {
    const a = n.broadcast_id ? announcements.get(n.broadcast_id) : undefined;
    return { key: n.id, title: n.title, message: n.message, date: n.created_at, unread: true, screen: a ? null : screenFor(n.action_url), link: a?.link ?? null };
  });
  const isUnread = new Set(unread.map((n) => n.key));
  const earlier: Item[] = (data?.items ?? [])
    .filter((a) => !isUnread.has(`broadcast_${a.id}`))
    .map((a) => ({ key: `broadcast_${a.id}`, title: a.title, message: a.description ?? '', date: a.publishedAt, unread: false, screen: null, link: a.link }));

  const act = async (fn: () => Promise<unknown>) => {
    setFailed(null);
    try {
      await fn();
      await reload();
    } catch (e) {
      setFailed(e instanceof Error ? e.message : 'Couldn’t update your notifications.');
    }
  };
  const press = (n: Item) => {
    setOpen(open === n.key ? null : n.key);
    if (n.unread) act(() => markRead(n.key));
    if (n.screen) router.push(n.screen);
  };

  const row = (n: Item) => (
    <ListRow key={n.key} icon={iconFor(n.screen)} title={n.title} meta={when(n.date)} bold={n.unread} dot={n.unread} onPress={() => press(n)}>
      {open === n.key && n.message ? <T style={s.message}>{n.message}</T> : null}
      {open === n.key && n.link?.startsWith('http') ? (
        <Press style={s.action} onPress={() => Linking.openURL(n.link!)}><T style={s.link}>Open link</T></Press>
      ) : null}
    </ListRow>
  );
  const all = [...unread, ...earlier];
  const today = all.filter((n) => isToday(n.date));
  const older = all.filter((n) => !isToday(n.date));

  return (
    <Page
      title="Notifications"
      from="home"
      right={unread.length ? <Press style={s.action} onPress={() => act(markAllRead)}><T style={s.link}>Mark all read</T></Press> : null}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {failed ? <Note tone="bad">{failed}</Note> : null}
          {today.length ? <Section title="Today" /> : null}
          {today.map(row)}
          {older.length ? <Section title="Earlier" /> : null}
          {older.map(row)}
          {!all.length ? (
            <>
              <Note>You’re all caught up.</Note>
              <Button label="Notification settings" quiet onPress={go('notif-settings')} />
            </>
          ) : null}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  message: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 20, paddingTop: 4 },
  action: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 4 },
  link: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
}));
