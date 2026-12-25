import { Linking } from 'react-native';
import { notificationFeed } from '../../api/library';
import { shortDate } from '../../api/reports';
import { Button, Heading, Note, Page } from '../../ui/form';
import { Card, useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function AnnouncementsScreen() {
  const { data, error, reload } = useLoad(notificationFeed);
  return (
    <Page title="Announcements" from="more">
      {!data ? (
        <Notice message={error?.message ?? null} action="Try again" onPress={reload} />
      ) : data.items.length ? (
        data.items.map((a) => (
          <Card key={a.id}>
            <Heading>{a.title}</Heading>
            {a.publishedAt ? <Note>{shortDate(a.publishedAt)}</Note> : null}
            {a.description ? <Note>{a.description}</Note> : null}
            {a.link?.startsWith('http') ? <Button label="Open link" quiet onPress={() => Linking.openURL(a.link!)} /> : null}
          </Card>
        ))
      ) : (
        <Note>No announcements yet.</Note>
      )}
    </Page>
  );
}
