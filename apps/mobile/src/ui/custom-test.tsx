import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { startCustomAttempt } from '../api/attempts';
import { countQuestions, countTestQuestions, QuestionFilters } from '../api/practice';
import type { Language } from '../api/questions';
import { useAuth } from '../auth/AuthProvider';
import { makeStyles } from '../theme';
import { Chips, Segment } from './choices';
import { Toggle } from './form';
import { Press, T, V } from './primitives';

type Span = 'last5' | 'last10' | 'all' | 'pick';

/** "Last 5" counts back from the newest paper on the server, not from today: papers lag the calendar. */
const lastYears = (years: number[], n: number) => Array.from({ length: n }, (_, i) => Math.max(...years) - i).join(',');

export function CustomTest({ subjects, years }: { subjects: { name: string }[]; years: number[] }) {
  const s = useStyles();
  const { user } = useAuth();
  const [chosen, setChosen] = useState<string[]>([]);
  const [weakFirst, setWeakFirst] = useState(false);
  const [span, setSpan] = useState<Span>('all');
  const [picked, setPicked] = useState<number[]>([]);
  const [count, setCount] = useState(25);
  const [mode, setMode] = useState<'practice' | 'test'>('test');
  const [found, setFound] = useState<{ key: string; n: number } | null>(null);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chosenYears =
    span === 'pick' ? picked.join(',') : span === 'all' || !years.length ? '' : lastYears(years, span === 'last5' ? 5 : 10);
  // One subject or none goes as before; several go as a list, which only a timed test can take
  const several = chosen.length > 1;
  const subject = chosen.length === 1 ? chosen[0] : '';
  const filters: QuestionFilters = { subject: subject || undefined, subjects: several ? chosen : undefined, years: chosenYears || undefined };
  const incomplete = span === 'pick' && !picked.length;
  const key = `${several ? 'test' : mode}|${chosen.join('~')}|${chosenYears}`;

  useEffect(() => {
    let current = true;
    const [wantedMode, wantedSubject, wantedYears] = key.split('|');
    const names = wantedSubject ? wantedSubject.split('~') : [];
    const f = { subject: names.length === 1 ? names[0] : undefined, subjects: names.length > 1 ? names : undefined, years: wantedYears || undefined };
    (wantedMode === 'test' ? countTestQuestions(f) : countQuestions(f)).then(
      (n) => current && setFound({ key, n }),
      () => current && setError('Couldn’t count matching questions.'),
    );
    return () => {
      current = false;
    };
  }, [key]);

  const available = found?.key === key ? found.n : null;
  const size = available === null ? count : Math.min(count, available);
  const blocked = starting || incomplete || !available;

  const timed = several || mode === 'test';

  const start = async () => {
    setError(null);
    if (!timed) {
      router.push({
        pathname: '/practice-question',
        params: { subject: subject || '', years: chosenYears, count: String(size), name: subject || 'Mixed practice' },
      });
      return;
    }
    setStarting(true);
    const language = (['hi', 'mr'].includes(user?.preferred_language ?? '') ? user!.preferred_language : 'en') as Language;
    try {
      const { exam_id } = await startCustomAttempt(filters, count, language, weakFirst);
      router.push({ pathname: '/test-question', params: { exam: exam_id, language } });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t start the test.');
    } finally {
      setStarting(false);
    }
  };

  return (
    <V style={s.wrap}>
      <ScrollView style={s.wrap} contentContainerStyle={s.body}>
        <T style={s.label}>Subjects</T>
        <Chips
          items={[{ label: 'All subjects', value: '' }, ...subjects.map((x) => ({ label: x.name, value: x.name }))]}
          selected={chosen.length ? chosen : ['']}
          onPress={(v) => setChosen((now) => (!v ? [] : now.includes(v) ? now.filter((x) => x !== v) : [...now, v]))}
        />
        <T style={s.label}>Years</T>
        <Segment<Span>
          items={[{ label: 'Last 5', value: 'last5' }, { label: 'Last 10', value: 'last10' }, { label: 'All', value: 'all' }, { label: 'Pick', value: 'pick' }]}
          value={span}
          onChange={setSpan}
        />
        {span === 'pick' ? (
          <Chips
            items={years.map((y) => ({ label: String(y), value: y }))}
            selected={picked}
            onPress={(y) => setPicked((p) => (p.includes(y) ? p.filter((x) => x !== y) : [...p, y]))}
          />
        ) : null}
        <T style={s.label}>Questions</T>
        <Segment items={[10, 25, 50, 100].map((n) => ({ label: String(n), value: n }))} value={count} onChange={setCount} />
        <T style={s.label}>Mode</T>
        <Segment<'practice' | 'test'>
          items={[{ label: 'Practice, untimed', value: 'practice' }, { label: 'Test, timed', value: 'test' }]}
          value={timed ? 'test' : 'practice'}
          onChange={setMode}
        />
        {several ? <T style={s.sub}>Several subjects run as a timed test.</T> : null}
        {timed ? <Toggle title="Weak topics first" detail="Start with what you usually get wrong" on={weakFirst} onChange={setWeakFirst} /> : null}
        <T style={s.sub}>
          {incomplete ? 'Pick at least one year.' : available === null ? 'Counting questions…' : available === 0 ? 'No questions match these choices.' : `${available} questions match.`}
        </T>
        {error ? <T style={s.error}>{error}</T> : null}
      </ScrollView>
      <V style={s.footer}>
        <Press style={[s.button, blocked && s.off]} disabled={blocked} onPress={start}>
          <T style={s.buttonText}>{starting ? 'Starting…' : `Start ${size}-question ${timed ? 'test' : 'practice'}`}</T>
        </Press>
      </V>
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  wrap: { flex: 1 },
  body: { paddingHorizontal: 20, paddingBottom: 20, gap: 10 },
  label: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, marginTop: 6 },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 6 },
  error: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.badInk },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: c.ln, backgroundColor: c.sf },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  off: { opacity: 0.4 },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
}));
