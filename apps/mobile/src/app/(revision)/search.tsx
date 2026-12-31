import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { search, SearchHit, SearchResults } from '../../api/library';
import { makeStyles } from '../../theme';
import { Heading, Input, Note, Page } from '../../ui/form';
import { Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

/** Splits `text` into [part, matches] pairs, so the searched words can be highlighted. */
function marked(text: string, q: string): [string, boolean][] {
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return text.split(new RegExp(`(${escaped})`, 'gi')).map((part, i) => [part, i % 2 === 1]);
}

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
          <Press key={hit.id} style={s.hit} onPress={() => open(hit)}>
            <T style={s.title}>
              {marked(hit.title, q).map(([part, on], i) => (
                <T key={i} style={on ? s.mark : undefined}>{part}</T>
              ))}
            </T>
            <T style={s.hint}>{hit.type}</T>
          </Press>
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
  group: { gap: 0 },
  hit: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: c.ln, gap: 2 },
  title: { fontFamily: 'Mukta_400Regular', fontSize: 15, lineHeight: 23, color: c.ink },
  mark: { backgroundColor: c.ambT, color: c.ink },
  hint: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, lineHeight: 19 },
}));
