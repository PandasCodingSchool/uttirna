import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { countQuestions, QuestionFilters, syllabusTree } from '../api/practice';
import { makeStyles } from '../theme';
import { Chips, Segment } from './choices';
import { Press, T, V } from './primitives';
import { Sheet } from './sheet';

type Row = 'years' | 'subject' | 'topic' | 'subtopic';
type Tree = Awaited<ReturnType<typeof syllabusTree>>;

/** Narrows the question bank and opens what matches as untimed practice. */
export function FilterSheet({ visible, onClose, years }: { visible: boolean; onClose: () => void; years: number[] }) {
  const s = useStyles();
  const [filters, setFilters] = useState<QuestionFilters>({});
  const [open, setOpen] = useState<Row | null>(null);
  const [tree, setTree] = useState<Tree>([]);
  const [found, setFound] = useState<{ key: string; n: number } | null>(null);

  useEffect(() => {
    if (visible && !tree.length) syllabusTree().then(setTree, () => {});
  }, [visible, tree.length]);

  const key = JSON.stringify(filters);
  useEffect(() => {
    if (!visible) return;
    let current = true;
    countQuestions(JSON.parse(key) as QuestionFilters).then(
      (n) => current && setFound({ key, n }),
      () => {},
    );
    return () => {
      current = false;
    };
  }, [visible, key]);

  const count = found?.key === key ? found.n : null;
  const topics = tree.find((x) => x.name === filters.subject)?.topics ?? [];
  const subtopics = topics.find((x) => x.name === filters.topic)?.subtopics ?? [];
  const rows: { row: Row; label: string; values: string[] }[] = [
    { row: 'years', label: 'Year', values: years.map(String) },
    { row: 'subject', label: 'Subject', values: tree.map((x) => x.name) },
    { row: 'topic', label: 'Topic', values: topics.map((x) => x.name) },
    { row: 'subtopic', label: 'Subtopic', values: subtopics.map((x) => x.name) },
  ];

  // A narrower choice stops applying when the one above it changes.
  const choose = (row: Row, value: string) => {
    const next = value || undefined;
    setFilters((f) => ({
      ...f,
      [row]: next,
      ...(row === 'subject' ? { topic: undefined, subtopic: undefined } : row === 'topic' ? { subtopic: undefined } : {}),
    }));
    setOpen(null);
  };

  const show = () => {
    onClose();
    router.push({
      pathname: '/practice-question',
      params: {
        subject: filters.subject ?? '',
        topic: filters.topic ?? '',
        subtopic: filters.subtopic ?? '',
        years: filters.years ?? '',
        difficulty: filters.difficulty ?? '',
        name: filters.subtopic ?? filters.topic ?? filters.subject ?? 'Filtered questions',
      },
    });
  };

  return (
    <Sheet
      visible={visible}
      title="Filters"
      onClose={onClose}
      footer={
        <V style={s.footer}>
          <Press style={s.clear} onPress={() => { setFilters({}); setOpen(null); }}>
            <T style={s.clearText}>Clear all</T>
          </Press>
          <Press style={[s.button, !count && s.off]} disabled={!count} onPress={show}>
            <T style={s.buttonText}>{count === null ? 'Counting…' : `Show ${count} questions`}</T>
          </Press>
        </V>
      }
    >
      {rows.map(({ row, label, values }) => (
        <V key={row}>
          <Press style={s.row} disabled={!values.length} onPress={() => setOpen(open === row ? null : row)} accessibilityState={{ expanded: open === row }}>
            <T style={[s.label, !values.length && s.off]}>{label}</T>
            <T style={s.value} numberOfLines={1}>{filters[row] ?? 'All'}</T>
          </Press>
          {open === row ? (
            <V style={s.options}>
              <Chips
                items={[{ label: 'All', value: '' }, ...values.map((v) => ({ label: v, value: v }))]}
                selected={[filters[row] ?? '']}
                onPress={(v) => choose(row, v)}
              />
            </V>
          ) : null}
        </V>
      ))}
      <T style={s.label}>Difficulty</T>
      <Segment
        items={[{ label: 'All', value: '' }, { label: 'Easy', value: 'EASY' }, { label: 'Medium', value: 'MEDIUM' }, { label: 'Hard', value: 'HARD' }]}
        value={filters.difficulty ?? ''}
        onChange={(v) => setFilters((f) => ({ ...f, difficulty: v || undefined }))}
      />
    </Sheet>
  );
}

const useStyles = makeStyles((c) => ({
  row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: c.ln },
  label: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  value: { flex: 1, textAlign: 'right', fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut },
  options: { paddingVertical: 10 },
  footer: { flexDirection: 'row', gap: 8 },
  clear: { height: 52, paddingHorizontal: 22, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, alignItems: 'center', justifyContent: 'center' },
  clearText: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  button: { flex: 1, height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  off: { opacity: 0.4 },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
