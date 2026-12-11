import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { countDynamicQuestions, fetchMasterSyllabus, startExamAttempt, type DynamicTestFilters } from '../../services/examService';
import { practiceUrl, useExamOptions } from './data';

const YEAR = new Date().getFullYear();
const RANGES = [['5', 'Last 5'], ['10', 'Last 10'], ['', 'All']];
const DIFFICULTIES = [['', 'Mixed'], ['EASY', 'Easy'], ['MEDIUM', 'Medium'], ['HARD', 'Hard']];
const SIZES = [10, 25, 50, 100];
const lastYears = (n: number) => Array.from({ length: n }, (_, i) => YEAR - i);

function Segment<T>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div>
      <span className="u-label">{label}</span>
      <div className="u-seg" role="group" aria-label={label}>
        {options.map(([v, text]) => (
          <button key={text} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>{text}</button>
        ))}
      </div>
    </div>
  );
}

export function CustomTab() {
  const navigate = useNavigate();
  const examOptions = useExamOptions();
  const [syllabus, setSyllabus] = useState<any[]>([]);
  const [subject, setSubject] = useState('');
  const [exam, setExam] = useState('');
  const [topic, setTopic] = useState('');
  const [range, setRange] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [size, setSize] = useState(25);
  const [mode, setMode] = useState<'practice' | 'test'>('test');
  const [matches, setMatches] = useState<number | null>(null);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMasterSyllabus().then((s) => setSyllabus(s?.subjects ?? [])).catch(() => undefined);
  }, []);

  const topics: any[] = syllabus.find((s) => s.name === subject)?.topics ?? [];

  const filters = useMemo<DynamicTestFilters>(() => ({
    dynamic_exams: exam || undefined,
    dynamic_years: range ? lastYears(Number(range)).join(',') : undefined,
    dynamic_subject: subject || undefined,
    dynamic_topic: topic || undefined,
    dynamic_difficulty: difficulty || undefined,
  }), [exam, range, subject, topic, difficulty]);

  useEffect(() => {
    let live = true;
    setMatches(null);
    const timer = setTimeout(() => {
      countDynamicQuestions(filters).then((n) => live && setMatches(n)).catch(() => undefined);
    }, 250);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [filters]);

  const count = matches === null ? size : Math.min(size, matches);
  const minutes = Math.round((count * 72) / 60);

  const start = async () => {
    setError(null);
    if (mode === 'practice') {
      const year = range ? lastYears(Number(range)).join(',') : undefined;
      navigate(practiceUrl({ exam, year, subject, topic, difficulty }));
      return;
    }
    setStarting(true);
    try {
      const res = await startExamAttempt({ exam_id: 'dynamic', force_new: true, dynamic_limit: count, ...filters } as any);
      navigate(`/exam/${res.exam_id}?type=PYQ`);
    } catch {
      setError('Could not start the test. Please try again.');
      setStarting(false);
    }
  };

  const summary: [string, string][] = [
    ['Questions', matches === null ? '…' : String(count)],
    ['Time limit', mode === 'practice' ? 'Untimed' : `about ${minutes} min`],
    ['Subject', subject || 'All'],
    ['Years', range ? `${YEAR - Number(range) + 1}–${YEAR}` : 'All'],
  ];

  return (
    <div className="pr-builder">
      <section className="u-card pr-form">
        <div>
          <span className="u-label">Subject</span>
          <div className="pr-chips">
            {syllabus.map((s) => (
              <button
                key={s.name}
                type="button"
                className="u-chip"
                aria-pressed={subject === s.name}
                onClick={() => { setTopic(''); setSubject(subject === s.name ? '' : s.name); }}
              >
                {s.name}
              </button>
            ))}
            {!syllabus.length && <span className="u-muted">No subjects yet.</span>}
          </div>
        </div>
        <div className="pr-two">
          <div>
            <label className="u-label" htmlFor="ct-exam">Exam</label>
            <select id="ct-exam" className="u-select" value={exam} onChange={(e) => setExam(e.target.value)}>
              <option value="">All exams</option>
              {examOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div>
            <label className="u-label" htmlFor="ct-topic">Topics</label>
            <select id="ct-topic" className="u-select" value={topic} disabled={!topics.length} onChange={(e) => setTopic(e.target.value)}>
              <option value="">All topics</option>
              {topics.map((t) => <option key={t.name}>{t.name}</option>)}
            </select>
          </div>
          <Segment label="Years" value={range} options={RANGES as [string, string][]} onChange={setRange} />
          <Segment label="Difficulty" value={difficulty} options={DIFFICULTIES as [string, string][]} onChange={setDifficulty} />
          <Segment label="Questions" value={size} options={SIZES.map((n): [number, string] => [n, String(n)])} onChange={setSize} />
          <Segment label="Mode" value={mode} options={[['practice', 'Practice, untimed'], ['test', 'Test, timed']] as ['practice' | 'test', string][]} onChange={setMode} />
        </div>
      </section>

      <section className="u-card pr-yourtest">
        <h2>Your test</h2>
        <dl>
          {summary.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        {matches === 0 && <div className="u-error">No questions match these choices yet.</div>}
        {error && <div className="u-error" role="alert">{error}</div>}
        <button type="button" className="u-btn u-btn-primary u-btn-block" disabled={!matches || starting} onClick={start}>
          {starting ? 'Starting…' : mode === 'practice' ? 'Start practising' : `Start ${count}-question test`}
        </button>
      </section>
    </div>
  );
}
