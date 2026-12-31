import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Difficulty, listBookmarks, removeBookmark } from '../../api/library';
import { solutionFor } from '../../api/practice';
import { makeStyles } from '../../theme';
import { Button, Chips, Input, Note, Page } from '../../ui/form';
import { ListRow } from '../../ui/list';
import { useLoad } from '../../ui/planner';
import { Press, T } from '../../ui/primitives';
import { Notice } from '../../ui/state';

const LEVELS = [['ALL', 'All'], ['EASY', 'Easy'], ['MEDIUM', 'Medium'], ['HARD', 'Hard']] as const;

export default function BookmarksScreen() {
  const s = useStyles();
  const [q, setQ] = useState('');
  const [level, setLevel] = useState<Difficulty | 'ALL'>('ALL');
  const [limit, setLimit] = useState(20);
  const [subject, setSubject] = useState('');
  const load = useCallback(() => listBookmarks({ limit, q: q.trim(), difficulty: level === 'ALL' ? null : level, subject }), [limit, q, level, subject]);
  const { data, error, reload } = useLoad(load);
  const [open, setOpen] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState<string | null>(null);

  const show = (id: string) => {
    setOpen(open === id ? null : id);
    if (answers[id]) return;
    solutionFor(id, 'en').then(
      ({ explanation }) => setAnswers((a) => ({ ...a, [id]: explanation?.detailed_solution?.replace(/\*/g, '') || 'No explanation yet.' })),
      () => setFailed('Couldn’t load the explanation.'),
    );
  };
  const remove = async (id: string) => {
    setFailed(null);
    try {
      await removeBookmark(id);
      await reload();
    } catch (e) {
      setFailed(e instanceof Error ? e.message : 'Couldn’t remove the bookmark.');
    }
  };

  const filtered = !!q.trim() || level !== 'ALL' || !!subject;
  return (
    <Page
      title="Bookmarks"
      subtitle={data && !filtered ? `${data.total} question${data.total === 1 ? '' : 's'}` : undefined}
      from="more"
      footer={data?.total && !filtered ? <Button label={`Practise all ${data.total}`} onPress={() => router.push({ pathname: '/practice-question', params: { source: 'bookmarks' } })} /> : null}>
      <Input label="Search" value={q} onChangeText={setQ} placeholder="Words in the question" />
      <Chips options={LEVELS} value={level} onChange={setLevel} />
      {data?.subjects && data.subjects.length > 1 ? (
        <Chips options={[['', 'All subjects'] as const, ...data.subjects.map((n) => [n, n] as const)]} value={subject} onChange={setSubject} />
      ) : null}
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {failed ? <Note tone="bad">{failed}</Note> : null}
          {!data.items.length ? (
            <Note>{filtered ? 'No bookmarks match.' : 'Nothing saved yet. Tap the bookmark icon on a question to keep it here.'}</Note>
          ) : null}
          {data.items.map((b) => (
            <ListRow
              key={b.question_id}
              icon="bookmarks"
              title={b.question_text}
              lines={open === b.question_id ? undefined : 2}
              meta={[b.exam_name, b.source_year, b.difficulty.toLowerCase()].filter(Boolean).join(' · ')}
              chevron
              onPress={() => show(b.question_id)}
            >
              {open === b.question_id ? (
                <>
                  <T style={s.answer}>{answers[b.question_id] ?? 'Loading…'}</T>
                  <Press style={s.action} onPress={() => remove(b.question_id)}><T style={s.link}>Remove bookmark</T></Press>
                </>
              ) : null}
            </ListRow>
          ))}
          {data.items.length < data.total && limit < 100 ? <Button label="Show more" quiet onPress={() => setLimit(limit + 20)} /> : null}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  answer: { fontFamily: 'Mukta_400Regular', fontSize: 15, color: c.ink2, lineHeight: 24, borderTopWidth: 1, borderTopColor: c.ln, paddingTop: 8 },
  action: { minHeight: 36, justifyContent: 'center' },
  link: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
}));
