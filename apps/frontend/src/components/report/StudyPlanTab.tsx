import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, CheckCircle2 } from 'lucide-react';
import { bulkAddTasksFromReport } from '../../services/studyPlannerService';
import { type PlanTask, duration, dayName } from './reportData';

const keyOf = (t: PlanTask) => t.task_id || t.title;

export function StudyPlanTab({ attemptId, tasks }: { attemptId: string; tasks: PlanTask[] }) {
  const [added, setAdded] = useState<Set<string>>(() => new Set(tasks.filter((t) => t.is_added_to_plan).map(keyOf)));
  const [picked, setPicked] = useState<Set<string>>(() => new Set(tasks.filter((t) => !t.is_added_to_plan).slice(0, 4).map(keyOf)));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  if (!tasks.length) {
    return <div className="u-card u-empty">We're still preparing study tasks from this test. Check back in a minute.</div>;
  }

  const chosen = tasks.filter((t) => picked.has(keyOf(t)) && !added.has(keyOf(t)));
  const minutes = chosen.reduce((s, t) => s + (t.allocated_time_minutes || 30), 0);
  const byDay = new Map<number, PlanTask[]>();
  chosen.forEach((t) => {
    const day = t.due_in_days ?? 1;
    byDay.set(day, [...(byDay.get(day) || []), t]);
  });

  const toggle = (key: string) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const add = async () => {
    setSaving(true);
    setError('');
    try {
      await bulkAddTasksFromReport(attemptId, chosen);
      setAdded((prev) => new Set([...prev, ...chosen.map(keyOf)]));
    } catch (err: any) {
      setError(err.message || 'Could not add these tasks. Try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rp-grid">
      <div className="rp-col">
        <section className="u-card">
          <p className="rp-lead">
            Based on this test, here's what to study next.
            {chosen.length > 0 && ` The ${chosen.length} ticked task${chosen.length === 1 ? ' adds' : 's add'} about ${duration(minutes * 60)}.`}
          </p>
          {tasks.map((t) => {
            const key = keyOf(t);
            const done = added.has(key);
            return (
              <label key={key} className="rp-row">
                <input type="checkbox" className="rp-check" checked={done || picked.has(key)} disabled={done} onChange={() => toggle(key)} />
                <span className="rp-grow">
                  <strong>{t.title}</strong>
                  <small>
                    {[t.subject, duration((t.allocated_time_minutes || 30) * 60), dayName(t.due_in_days ?? 1)].filter(Boolean).join(' · ')}
                  </small>
                  {t.reasoning && <small>{t.reasoning}</small>}
                </span>
                {done && (
                  <span className="u-badge ok">
                    <CheckCircle2 size={13} /> In your plan
                  </span>
                )}
              </label>
            );
          })}
        </section>
        {error && <div className="u-error" role="alert">{error}</div>}
        {chosen.length > 0 ? (
          <button type="button" className="u-btn u-btn-primary u-btn-block" onClick={add} disabled={saving}>
            {saving ? 'Adding…' : `Add ${chosen.length} task${chosen.length === 1 ? '' : 's'} to my plan`}
          </button>
        ) : (
          <Link className="u-btn u-btn-block" to="/study-planner">Open my plan</Link>
        )}
      </div>

      {byDay.size > 0 && (
        <div className="rp-col">
          <section className="u-card">
            <h3 className="rp-h">Where they go</h3>
            {[...byDay].sort((a, b) => a[0] - b[0]).map(([day, list]) => (
              <div key={day} className="rp-day">
                <b>{dayName(day)}</b>
                <span>{list.map((t) => <span key={keyOf(t)}>{t.title}</span>)}</span>
              </div>
            ))}
            <p className="rp-info">
              <Info size={16} /> You can move or remove any of these in your planner.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
