import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText } from 'lucide-react';
import {
  countDynamicQuestions, fetchMasterSyllabus, getAttemptStatusByExam, listExams, startExamAttempt,
  type DynamicTestFilters, type ExamAttemptStatusEntry, type ExamItem,
} from '../../services/examService';
import { examKey, practiceUrl, useExamOptions } from './data';

const DIFFICULTIES = [['', 'All'], ['EASY', 'Easy'], ['MEDIUM', 'Medium'], ['HARD', 'Hard']];
const SETS = [['gs', 'GS I'], ['csat', 'CSAT'], ['', 'Both']];
const isCsat = (e: ExamItem) => /csat|gs2/i.test(`${e.subject_code ?? ''} ${e.name}`);

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function PapersTab() {
  const navigate = useNavigate();
  const examOptions = useExamOptions();
  const [papers, setPapers] = useState<ExamItem[] | null>(null);
  const [status, setStatus] = useState<Record<string, ExamAttemptStatusEntry>>({});

  const [exams, setExams] = useState<string[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [set, setSet] = useState('');
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [subtopic, setSubtopic] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [syllabus, setSyllabus] = useState<any[]>([]);
  const [matches, setMatches] = useState<number | null>(null);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listExams(undefined, false, localStorage.getItem('access_token') || undefined)
      .then((list) => setPapers(
        list.filter((e: any) => e.is_active && !e.is_mixed_bank).sort((a, b) => (b.source_year || 0) - (a.source_year || 0)),
      ))
      .catch(() => setPapers([]));
    getAttemptStatusByExam().then(setStatus).catch(() => undefined);
    fetchMasterSyllabus().then((s) => setSyllabus(s?.subjects ?? [])).catch(() => undefined);
  }, []);

  const allYears = useMemo(
    () => [...new Set((papers ?? []).map((p) => p.source_year).filter(Boolean) as number[])].sort((a, b) => b - a),
    [papers],
  );

  const shown = (papers ?? []).filter(
    (p) =>
      (!exams.length || exams.includes(examKey(p.name))) &&
      (!years.length || (p.source_year && years.includes(p.source_year))) &&
      (!set || (set === 'csat') === isCsat(p)),
  );

  // Subject, topic and difficulty narrow questions rather than whole papers: offer a test built from them.
  const topics: any[] = syllabus.find((s) => s.name === subject)?.topics ?? [];
  const subtopics: any[] = topics.find((t) => t.name === topic)?.subtopics ?? [];
  const questionFilter = !!(subject || difficulty);
  const filters = useMemo<DynamicTestFilters>(() => ({
    dynamic_exams: exams.join(',') || undefined,
    dynamic_years: years.join(',') || undefined,
    dynamic_subject: subject || undefined,
    dynamic_topic: topic || undefined,
    dynamic_subtopic: subtopic || undefined,
    dynamic_difficulty: difficulty || undefined,
  }), [exams, years, subject, topic, subtopic, difficulty]);

  useEffect(() => {
    if (!questionFilter) return;
    let live = true;
    setMatches(null);
    const timer = setTimeout(() => {
      countDynamicQuestions(filters).then((n) => live && setMatches(n)).catch(() => undefined);
    }, 250);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [filters, questionFilter]);

  const startFiltered = async () => {
    setStarting(true);
    setError(null);
    try {
      const res = await startExamAttempt({ exam_id: 'dynamic', force_new: true, dynamic_limit: Math.min(matches ?? 100, 100), ...filters } as any);
      navigate(`/exam/${res.exam_id}?type=PYQ`);
    } catch {
      setError('Could not start the test. Please try again.');
      setStarting(false);
    }
  };

  const practiceLink = () =>
    practiceUrl({ exam: exams.join(','), year: years.join(','), subject, topic, subtopic, difficulty });

  const clear = () => {
    setExams([]); setYears([]); setSet(''); setSubject(''); setTopic(''); setSubtopic(''); setDifficulty('');
  };

  const chips: [string, () => void][] = [
    ...exams.map((v): [string, () => void] => [examOptions.find((o) => o.value === v)?.label ?? v, () => setExams(toggle(exams, v))]),
    ...years.map((y): [string, () => void] => [String(y), () => setYears(toggle(years, y))]),
    ...(subject ? ([[subject, () => { setSubject(''); setTopic(''); setSubtopic(''); }]] as [string, () => void][]) : []),
  ];

  return (
    <div className="pr-split">
      <div className="u-card pr-filters">
        <div className="pr-head">
          <h2>Filters</h2>
          <button type="button" className="u-link" onClick={clear}>Clear</button>
        </div>
        <fieldset>
          <legend>Exam</legend>
          {examOptions.map((o) => (
            <label key={o.value} className="pr-check">
              <input type="checkbox" checked={exams.includes(o.value)} onChange={() => setExams(toggle(exams, o.value))} />
              <span>{o.label}</span>
              <em>{(papers ?? []).filter((p) => examKey(p.name) === o.value).length}</em>
            </label>
          ))}
        </fieldset>
        {allYears.length > 0 && (
          <fieldset className="pr-scroll">
            <legend>Year</legend>
            {allYears.map((y) => (
              <label key={y} className="pr-check">
                <input type="checkbox" checked={years.includes(y)} onChange={() => setYears(toggle(years, y))} />
                <span>{y}</span>
                <em>{(papers ?? []).filter((p) => p.source_year === y).length}</em>
              </label>
            ))}
          </fieldset>
        )}
        <fieldset>
          <legend>Subject and topic</legend>
          <label className="u-label" htmlFor="pr-subject">Subject</label>
          <select id="pr-subject" className="u-select" value={subject} onChange={(e) => { setSubject(e.target.value); setTopic(''); setSubtopic(''); }}>
            <option value="">All subjects</option>
            {syllabus.map((s) => <option key={s.name}>{s.name}</option>)}
          </select>
          <label className="u-label" htmlFor="pr-topic">Topic</label>
          <select id="pr-topic" className="u-select" value={topic} disabled={!subject} onChange={(e) => { setTopic(e.target.value); setSubtopic(''); }}>
            <option value="">All topics</option>
            {topics.map((t) => <option key={t.name}>{t.name}</option>)}
          </select>
          <label className="u-label" htmlFor="pr-subtopic">Subtopic</label>
          <select id="pr-subtopic" className="u-select" value={subtopic} disabled={!topic} onChange={(e) => setSubtopic(e.target.value)}>
            <option value="">All subtopics</option>
            {subtopics.map((t) => <option key={t.name}>{t.name}</option>)}
          </select>
        </fieldset>
        <fieldset>
          <legend>Difficulty</legend>
          <div className="u-seg">
            {DIFFICULTIES.map(([v, label]) => (
              <button key={label} type="button" aria-pressed={difficulty === v} onClick={() => setDifficulty(v)}>{label}</button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Paper set</legend>
          <div className="u-seg">
            {SETS.map(([v, label]) => (
              <button key={label} type="button" aria-pressed={set === v} onClick={() => setSet(v)}>{label}</button>
            ))}
          </div>
        </fieldset>
      </div>

      <div style={{ minWidth: 0 }}>
        <div className="pr-summary">
          <span className="u-muted">
            {papers === null ? 'Loading papers…' : `${shown.length} paper${shown.length === 1 ? '' : 's'}`}
          </span>
          <div className="pr-chips">
            {chips.map(([label, remove]) => (
              <button key={label} type="button" className="u-chip" aria-pressed="true" onClick={remove}>{label} ×</button>
            ))}
          </div>
        </div>

        {questionFilter && (
          <div className="pr-banner">
            <span>
              {matches === null ? 'Counting matching questions…' : <><strong>{matches}</strong> question{matches === 1 ? '' : 's'} match your subject and difficulty filters.</>}
            </span>
            {!!matches && (
              <span className="pr-actions">
                <Link className="u-btn" to={practiceLink()}>Practise</Link>
                <button type="button" className="u-btn u-btn-primary" disabled={starting} onClick={startFiltered}>
                  {starting ? 'Starting…' : 'Take test'}
                </button>
              </span>
            )}
          </div>
        )}
        {error && <div className="u-error" role="alert" style={{ marginBottom: 12 }}>{error}</div>}

        <div className="u-card pr-table">
          {papers !== null && shown.length === 0 && <div className="u-empty">No papers match these filters.</div>}
          {papers === null && <div className="u-skel" style={{ height: 160 }} />}
          {shown.length > 0 && (
            <table>
              <thead>
                <tr><th>Paper</th><th>Time</th><th>Status</th><th>Score</th><th><span className="sr-only">Actions</span></th></tr>
              </thead>
              <tbody>
                {shown.map((p) => {
                  const st = status[String(p.id)];
                  const paused = !!st?.in_progress_attempt_id;
                  const done = !!st?.completed_attempt_id;
                  return (
                    <tr key={p.id}>
                      <td>
                        <div className="pr-paper">
                          <span className="pr-tile"><FileText size={18} /></span>
                          <div>
                            <strong>{p.name}</strong>
                            <div className="u-muted">{[p.source_year, p.total_questions && `${p.total_questions} questions`].filter(Boolean).join(' · ')}</div>
                          </div>
                        </div>
                      </td>
                      <td>{p.total_duration_minutes ? `${p.total_duration_minutes} min` : '—'}</td>
                      <td>
                        {paused ? (
                          <span className="u-badge amber">{st.in_progress_answered != null ? `${st.in_progress_answered} answered · paused` : 'Paused'}</span>
                        ) : done ? (
                          <span className="u-badge ok">Done</span>
                        ) : (
                          <span className="u-badge">Not started</span>
                        )}
                      </td>
                      <td>
                        {done && st.total_score != null ? (
                          <Link className="u-link" to={`/analytics?attemptId=${st.completed_attempt_id}`}>{Number(st.total_score).toFixed(2)}</Link>
                        ) : '—'}
                      </td>
                      <td>
                        <div className="pr-actions">
                          <Link className="u-btn" to={practiceUrl({ exam: examKey(p.name), year: p.source_year ? `${p.source_year} PYQs` : undefined })}>Practise</Link>
                          <Link className="u-btn u-btn-primary" to={`/exam/${p.id}?${done && !paused ? 'forceNew=true&' : ''}type=PYQ`}>
                            {paused ? 'Resume' : done ? 'Retake' : 'Take test'}
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
