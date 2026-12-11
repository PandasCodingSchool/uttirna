import { useEffect, useState } from 'react';
import { type TrackerData, fetchTracker, savePlannerSettings } from '../../../services/plannerService';
import { Notice, RichText, fmt, parseKey, todayKey, dateKey } from './plannerUi';

/** Progress: a week or month calendar against the daily goal, study stats, subjects and this week's tips. */
export function ProgressTracker({ version, onOpenDay }: { version: number; onOpenDay: (date: string) => void }) {
  const [range, setRange] = useState<'week' | 'month'>('month');
  const [anchor, setAnchor] = useState(todayKey());
  const [data, setData] = useState<TrackerData | null>(null);
  const [goal, setGoal] = useState<number | ''>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTracker(range, anchor).then((d) => { setData(d); setGoal(d.daily_goal); }).catch((e) => setError(e.message));
  }, [range, anchor, version]);

  const stepMonth = (dir: number) => {
    const d = parseKey(anchor);
    setAnchor(dateKey(new Date(d.getFullYear(), d.getMonth() + dir, 1)));
  };

  const saveGoal = async () => {
    const g = Math.max(1, Math.min(30, Number(goal) || 3));
    try {
      await savePlannerSettings({ daily_goal: g });
      setData((d) => (d ? { ...d, daily_goal: g } : d));
      setGoal(g);
    } catch (e: any) {
      setError(e.message);
    }
  };

  if (!data) return <section className="u-card">{error ? <Notice kind="error">{error}</Notice> : 'Loading progress…'}</section>;
  const goalMet = data.today_done >= data.daily_goal;
  const lead = (parseKey(data.start).getDay() + 6) % 7;
  const today = todayKey();
  const label = range === 'week'
    ? `${fmt(data.start, { month: 'short', day: 'numeric' })} – ${fmt(data.end, { month: 'short', day: 'numeric' })}`
    : fmt(data.start, { month: 'long', year: 'numeric' });
  // A day with no tasks is a rest day; a past day with nothing ticked is missed
  const state = (c: TrackerData['calendar'][number]) =>
    !c.total ? 'rest' : c.done >= Math.min(c.total, data.daily_goal) ? 'met' : c.done ? 'part' : c.date < today ? 'missed' : '';

  return (
    <div className="pl-grid">
      <div className="pl-col">
        {error && <Notice kind="error">{error}</Notice>}
        <section className="u-card">
          <div className="pl-head">
            <div className="pl-weeknav">
              {range === 'month' && <button type="button" className="u-btn pl-small" aria-label="Previous month" onClick={() => stepMonth(-1)}>←</button>}
              <strong>{label}</strong>
              {range === 'month' && <button type="button" className="u-btn pl-small" aria-label="Next month" onClick={() => stepMonth(1)}>→</button>}
            </div>
            <div className="u-seg" role="group" aria-label="Range">
              {(['week', 'month'] as const).map((r) => (
                <button key={r} type="button" aria-pressed={range === r} onClick={() => { setRange(r); setAnchor(todayKey()); }}>
                  {r === 'week' ? 'Week' : 'Month'}
                </button>
              ))}
            </div>
          </div>
          <div className="pl-cal">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((x) => <small key={x}>{x}</small>)}
            {Array.from({ length: lead }, (_, i) => <div key={`x${i}`} />)}
            {data.calendar.map((c) => (
              <button key={c.date} type="button" className={`pl-cell ${state(c)}${c.date === today ? ' today' : ''}`} onClick={() => onOpenDay(c.date)}
                aria-label={`${fmt(c.date, { month: 'long', day: 'numeric' })}: ${c.done} of ${c.total} done`}>
                {parseKey(c.date).getDate()}
                {c.total > 0 && <small>{c.done}/{c.total}</small>}
              </button>
            ))}
          </div>
          <div className="pl-legend">
            {[['met', 'Goal met'], ['part', 'Partly'], ['missed', 'Missed'], ['rest', 'No tasks']].map(([k, text]) => (
              <span key={k}><i className={`pl-key ${k}`} /> {text}</span>
            ))}
          </div>
        </section>

        {data.subjects.length > 0 && (
          <section className="u-card">
            <h2 className="pl-h">By subject</h2>
            {data.subjects.map((r) => (
              <div key={r.name} className="pl-barrow">
                <div><span>{r.name}</span><strong>{r.done}/{r.total}</strong></div>
                <div className="u-bar"><span style={{ width: `${r.total ? (r.done / r.total) * 100 : 0}%` }} /></div>
              </div>
            ))}
          </section>
        )}
      </div>

      <div className="pl-col">
        <div className="pl-stats">
          {[
            [`${data.hours} h`, 'studied'],
            [String(data.streak), 'day streak'],
            [`${data.done} of ${data.total}`, 'tasks done'],
            [`${data.percent}%`, 'completed'],
          ].map(([v, l]) => (
            <div key={l} className="u-card"><strong>{v}</strong><span>{l}</span></div>
          ))}
        </div>

        <section className="u-card">
          <div className="pl-head">
            <h2 className="pl-h">Daily goal</h2>
            <span className="u-muted">{goalMet ? 'Met today' : `Today ${data.today_done}/${data.daily_goal}`}</span>
          </div>
          <div className="u-bar" style={{ margin: '12px 0' }}>
            <span style={{ width: `${Math.min(100, (data.today_done / data.daily_goal) * 100)}%` }} />
          </div>
          <label className="pl-check">
            <input className="pl-input narrow" type="number" min={1} max={30} value={goal} aria-label="Daily goal (tasks)"
              onChange={(e) => setGoal(e.target.value === '' ? '' : Number(e.target.value))} onBlur={saveGoal} onKeyDown={(e) => e.key === 'Enter' && saveGoal()} />
            tasks a day
          </label>
          <p className="u-muted" style={{ margin: '10px 0 0' }}>
            {data.focus_minutes ? `Focus timer logged ${Math.floor(data.focus_minutes / 60)} h ${data.focus_minutes % 60} min.` : 'No focus sessions logged in this range.'}
          </p>
        </section>

        {data.tips.length > 0 && (
          <div className="pl-info">
            <strong>Tips for this week</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, listStyle: 'disc' }}>
              {data.tips.map((t) => <li key={t}><RichText text={t} /></li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
