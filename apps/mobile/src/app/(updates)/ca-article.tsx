import { useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { getAffair } from '../../api/affairs';
import { dayLabel } from '../../api/planner';
import { makeStyles } from '../../theme';
import { Note, Page } from '../../ui/form';
import { Markdown } from '../../ui/markdown';
import { useLoad } from '../../ui/planner';
import { T } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function CaArticleScreen() {
  const s = useStyles();
  const { id = '' } = useLocalSearchParams<{ id?: string }>();
  const load = useCallback(() => getAffair(id), [id]);
  const { data, error, reload } = useLoad(load);

  return (
    <Page title="Current affairs" from="current-affairs">
      {!data || String(data.id) !== id ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <T style={s.title}>{data.title}</T>
          <Note>{[data.topic, data.subtopic, dayLabel(data.date)].filter(Boolean).join(' · ')}</Note>
          <Markdown>{data.content}</Markdown>
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink, lineHeight: 30 },
}));
