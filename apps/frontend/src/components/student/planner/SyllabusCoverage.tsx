import { useEffect, useState } from 'react';
import { type PlannerExams, type SyllabusData, fetchSyllabus, savePlannerSettings, setCoverage } from '../../../services/plannerService';
import { ExamPicker, validSyllabusId } from './ExamPicker';
import { Notice } from './plannerUi';

const percent = (done: number, total: number) => (total ? Math.round((done / total) * 100) : 0);

/** Syllabus coverage: pick a subject, tick its subtopics off as you cover them. */
export function SyllabusCoverage({ exams, version, initialExam, onChanged }: {
  exams: PlannerExams;
  version: number;
  /** The syllabus to open on (the student's last plan). */
  initialExam?: number | null;
  onChanged: () => void;
}) {
  const [exam, setExam] = useState<number | null>(() => validSyllabusId(exams, initialExam));
  const [data, setData] = useState<SyllabusData | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [target, setTarget] = useState<number | ''>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!exam) return;
    fetchSyllabus(exam).then((d) => { setData(d); setTarget(d.weekly_target); }).catch((e) => setError(e.message));
  }, [exam, version]);

  const toggle = async (id: number, covered: boolean) => {
    // Optimistic: flip the tick and the counts, then save
    setData((d) => {
      if (!d) return d;
      const delta = covered ? 1 : -1;
      return {
        ...d,
        done: d.done + delta,
        percent: d.total ? Math.round(((d.done + delta) * 100) / d.total) : 0,
        week_done: Math.max(0, d.week_done + delta),
        subjects: d.subjects.map((s) => {
          const has = s.topics.some((t) => t.subtopics.some((st) => st.id === id));
          return !has ? s : {
            ...s,
            done: s.done + delta,
            topics: s.topics.map((t) => ({ ...t, subtopics: t.subtopics.map((st) => (st.id === id ? { ...st, covered } : st)) })),
          };
        }),
      };
    });
    try {
      await setCoverage(id, covered);
      onChanged();
    } catch (e: any) {
      setError(e.message);
      fetchSyllabus(exam!).then(setData).catch(() => {});
    }
  };

  const saveTarget = async () => {
    const t = Math.max(1, Number(target) || 5);
    try {
      await savePlannerSettings({ weekly_target: t });
      setData((d) => (d ? { ...d, weekly_target: t } : d));
      setTarget(t);
    } catch (e: any) {
      setError(e.message);
    }
  };


  const subject = data?.subjects.find((s) => s.id === picked) || data?.subjects[0];

  return (
    <div className="pl">
      <section className="u-card">
        <div className="pl-head" style={{ marginBottom: 12 }}>
          <h2 className="pl-h">Syllabus coverage</h2>
          {data && <span className="pl-pct">{data.percent}% · {data.done} of {data.total} subtopics</span>}
        </div>
        <ExamPicker exams={exams} value={exam} onChange={(id) => { setExam(id); setPicked(null); }} />
        {data && (
          <>
            <div className="u-bar" style={{ margin: '14px 0' }}><span style={{ width: `${data.percent}%` }} /></div>
            <div className="pl-actions" style={{ alignItems: 'center', fontSize: 14 }}>
              <span>Weekly target</span>
              <input className="pl-input narrow" type="number" min={1} value={target} aria-label="Weekly target (topics)"
                onChange={(e) => setTarget(e.target.value === '' ? '' : Number(e.target.value))} />
              <button type="button" className="u-btn pl-small" onClick={saveTarget}>Save target</button>
              <span className="u-muted">{data.week_done} of {data.weekly_target} covered this week</span>
            </div>
          </>
        )}
      </section>

      {error && <Notice kind="error">{error}</Notice>}
      {data && !data.subjects.length && <p className="u-muted">No syllabus added yet for {data.exam.label}.</p>}

      {data && subject && (
        <div className="pl-split">
          <div className="u-card pl-subjects" role="group" aria-label="Subjects">
            {data.subjects.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === subject.id} onClick={() => setPicked(s.id)}>
                <span>{s.name} <small className="u-muted">{percent(s.done, s.total)}%</small></span>
                <div className="u-bar"><span style={{ width: `${percent(s.done, s.total)}%` }} /></div>
              </button>
            ))}
          </div>
          <section className="u-card">
            <div className="pl-head">
              <h2 className="pl-h">{subject.name}</h2>
              <span className="pl-pct">{percent(subject.done, subject.total)}% covered · {subject.done} of {subject.total}</span>
            </div>
            <div className="u-bar" style={{ marginTop: 12 }}><span style={{ width: `${percent(subject.done, subject.total)}%` }} /></div>
            {subject.topics.map((t) => (
              <div key={t.id} className="pl-topic">
                <h4>{t.name}</h4>
                {t.subtopics.map((st) => (
                  <label key={st.id} className={st.covered ? 'done' : ''}>
                    <input type="checkbox" checked={st.covered} onChange={(e) => toggle(st.id, e.target.checked)} />
                    {st.name}
                  </label>
                ))}
              </div>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}
