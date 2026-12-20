import { Href, router } from 'expo-router';
import { useState } from 'react';
import { Linking } from 'react-native';
import { markAllRead, markRead, notificationFeed } from '../../api/library';
import { makeStyles } from '../../theme';
import { Button, Heading, Note, Page } from '../../ui/form';
import { go } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { Press, T, V } from '../../ui/primitives';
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

const when = (iso: string | null) => {
  if (!iso) return '';
  // The server's times are UTC, with or without saying so
  const d = new Date(/[zZ]|\+\d\d:?\d\d$/.test(iso) ? iso : `${iso}Z`);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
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
    <V key={n.key} style={[s.card, n.unread && s.unread]}>
      <Press onPress={() => press(n)} accessibilityLabel={n.title} style={s.body}>
        <V style={s.head}>
          <T style={s.title}>{n.title}</T>
          {n.unread ? <V style={s.dot} accessibilityLabel="Unread" /> : null}
        </V>
        <T style={s.message} numberOfLines={open === n.key ? undefined : 2}>{n.message}</T>
        <Note>{when(n.date)}</Note>
      </Press>
      {open === n.key && n.link?.startsWith('http') ? (
        <Press style={s.action} onPress={() => Linking.openURL(n.link!)}><T style={s.link}>Open link</T></Press>
      ) : null}
    </V>
  );

  return (
    <Page title="Notifications" from="home" footer={unread.length ? <Button label="Mark all read" quiet onPress={() => act(markAllRead)} /> : null}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {failed ? <Note tone="bad">{failed}</Note> : null}
          {unread.length ? <Heading>New</Heading> : null}
          {unread.map(row)}
          {earlier.length ? <Heading>Announcements</Heading> : null}
          {earlier.map(row)}
          {!unread.length && !earlier.length ? (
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
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  unread: { borderColor: c.pri },
  body: { gap: 4 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: c.amb },
  message: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 20 },
  action: { minHeight: 36, justifyContent: 'center' },
  link: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
}));
