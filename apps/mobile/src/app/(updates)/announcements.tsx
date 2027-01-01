import { useState } from 'react';
import { Linking } from 'react-native';
import { notificationFeed } from '../../api/library';
import { shortDate } from '../../api/reports';
import { makeStyles } from '../../theme';
import { Chips, Note, Page } from '../../ui/form';
import { ListRow } from '../../ui/list';
import { useLoad } from '../../ui/planner';
import { Press, T } from '../../ui/primitives';
import { Notice } from '../../ui/state';

const TYPE_NAMES: Record<string, string> = { video: 'Videos', pdf: 'PDFs', article: 'Articles', other: 'Other' };

export default function AnnouncementsScreen() {
  const s = useStyles();
  const { data, error, reload } = useLoad(notificationFeed);
  const [open, setOpen] = useState<number | null>(null);
  const [type, setType] = useState('');
  const types = [...new Set((data?.items ?? []).map((a) => a.contentType ?? 'other'))].sort();
  const items = (data?.items ?? []).filter((a) => !type || (a.contentType ?? 'other') === type);
  return (
    <Page title="Announcements" from="more">
      {!data ? (
        <Notice message={error?.message ?? null} action="Try again" onPress={reload} />
      ) : data.items.length ? (
        <>
          {types.length > 1 ? (
            <Chips options={[['', 'All'] as const, ...types.map((t) => [t, TYPE_NAMES[t] ?? t] as const)]} value={type} onChange={setType} />
          ) : null}
          {items.map((a) => (
          <ListRow key={a.id} icon="announcements" title={a.title} meta={a.publishedAt ? shortDate(a.publishedAt) : undefined} chevron onPress={() => setOpen(open === a.id ? null : a.id)}>
            {open === a.id && a.description ? <T style={s.text}>{a.description}</T> : null}
            {open === a.id && a.link?.startsWith('http') ? (
              <Press style={s.action} onPress={() => Linking.openURL(a.link!)}><T style={s.link}>Open link</T></Press>
            ) : null}
          </ListRow>
          ))}
        </>
      ) : (
        <Note>No announcements yet.</Note>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  text: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 20, paddingTop: 4 },
  action: { minHeight: 40, justifyContent: 'center' },
  link: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
}));
