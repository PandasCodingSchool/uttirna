import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { search, SearchHit, SearchResults } from '../../api/library';
import { makeStyles } from '../../theme';
import { Heading, Input, Note, Page, Row } from '../../ui/form';
import { T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function SearchScreen() {
  const s = useStyles();
  const [text, setText] = useState('');
  const [found, setFound] = useState<{ q: string; results: SearchResults | null; error?: string } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const q = text.trim();

  useEffect(() => {
    if (q.length < 2) return;
    let live = true;
    // Wait for a pause in typing
    const timer = setTimeout(() => {
      search(q).then(
        (results) => live && setFound({ q, results }),
        (e) => live && setFound({ q, results: null, error: e instanceof Error ? e.message : 'Couldn’t search.' }),
      );
    }, 400);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [q, attempt]);

  const current = found?.q === q ? found : null;
  const results = current?.results;
  // When nothing matches the server suggests the planner; that isn't a result
  const topics = results?.topics.filter((t) => t.type === 'Topic') ?? [];
  const tests = results ? [...results.pyqs, ...results.mocks] : [];
  const nothing = !!results && !results.questions.length && !topics.length && !tests.length;

  const section = (title: string, hits: SearchHit[], open: (hit: SearchHit) => void) =>
    hits.length ? (
      <V style={s.group}>
        <Heading>{title}</Heading>
        {hits.map((hit) => (
          <Row key={hit.id} title={hit.title} detail={hit.type} onPress={() => open(hit)} />
        ))}
      </V>
    ) : null;

  return (
    <Page title="Search" from="home">
      <Input label="Search questions, papers and topics" value={text} onChangeText={setText} placeholder="e.g. fundamental rights" autoFocus returnKeyType="search" />
      {q.length < 2 ? (
        <T style={s.hint}>Type at least two letters. Questions match in English, Hindi and Marathi.</T>
      ) : !current ? (
        <Notice />
      ) : !results ? (
        <Notice message={current.error} action="Try again" onPress={() => { setFound(null); setAttempt((n) => n + 1); }} />
      ) : (
        <>
          {nothing ? <Note>{`Nothing found for “${q}”.`}</Note> : null}
          {section('Questions', results.questions, (hit) => router.push({ pathname: '/practice-question', params: { source: 'search', q, start: hit.id } }))}
          {section('Papers and tests', tests, (hit) => router.push({ pathname: '/test-intro', params: { exam: hit.id } }))}
          {section('Topics', topics, (hit) => router.push({ pathname: '/practice-question', params: { topic: hit.title } }))}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  group: { gap: 8 },
  hint: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, lineHeight: 19 },
}));
