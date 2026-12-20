import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Difficulty, listBookmarks, removeBookmark } from '../../api/library';
import { solutionFor } from '../../api/practice';
import { makeStyles } from '../../theme';
import { Button, Chips, Input, Note, Page } from '../../ui/form';
import { useLoad } from '../../ui/planner';
import { Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

const LEVELS = [['ALL', 'All'], ['EASY', 'Easy'], ['MEDIUM', 'Medium'], ['HARD', 'Hard']] as const;

export default function BookmarksScreen() {
  const s = useStyles();
  const [q, setQ] = useState('');
  const [level, setLevel] = useState<Difficulty | 'ALL'>('ALL');
  const [limit, setLimit] = useState(20);
  const load = useCallback(() => listBookmarks({ limit, q: q.trim(), difficulty: level === 'ALL' ? null : level }), [limit, q, level]);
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

  const filtered = !!q.trim() || level !== 'ALL';
  return (
    <Page
      title={data && !filtered ? `Bookmarks · ${data.total}` : 'Bookmarks'}
      from="more"
      footer={data?.total && !filtered ? <Button label="Practise my bookmarks" onPress={() => router.push({ pathname: '/practice-question', params: { source: 'bookmarks' } })} /> : null}>
      <Input label="Search" value={q} onChangeText={setQ} placeholder="Words in the question" />
      <Chips options={LEVELS} value={level} onChange={setLevel} />
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {failed ? <Note tone="bad">{failed}</Note> : null}
          {!data.items.length ? (
            <Note>{filtered ? 'No bookmarks match.' : 'Nothing saved yet. Tap the bookmark icon on a question to keep it here.'}</Note>
          ) : null}
          {data.items.map((b) => (
            <V key={b.question_id} style={s.card}>
              <Press onPress={() => show(b.question_id)} accessibilityState={{ expanded: open === b.question_id }}>
                <T style={s.text} numberOfLines={open === b.question_id ? undefined : 3}>{b.question_text}</T>
              </Press>
              <Note>{[b.exam_name, b.source_year, b.difficulty.toLowerCase()].filter(Boolean).join(' · ')}</Note>
              {open === b.question_id ? <T style={s.answer}>{answers[b.question_id] ?? 'Loading…'}</T> : null}
              <V style={s.actions}>
                <Press style={s.action} onPress={() => show(b.question_id)}><T style={s.link}>{open === b.question_id ? 'Hide' : 'Explanation'}</T></Press>
                <Press style={s.action} onPress={() => remove(b.question_id)}><T style={s.link}>Remove</T></Press>
              </V>
            </V>
          ))}
          {data.items.length < data.total && limit < 100 ? <Button label="Show more" quiet onPress={() => setLimit(limit + 20)} /> : null}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 14, gap: 6 },
  text: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, lineHeight: 24 },
  answer: { fontFamily: 'Mukta_400Regular', fontSize: 15, color: c.ink2, lineHeight: 24, borderTopWidth: 1, borderTopColor: c.ln, paddingTop: 8 },
  actions: { flexDirection: 'row', justifyContent: 'space-between' },
  action: { minHeight: 36, justifyContent: 'center' },
  link: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
}));
