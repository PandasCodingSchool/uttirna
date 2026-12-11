import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check as CheckIcon, Pause, Play, Plus, Square, Trash2, X } from 'lucide-react';
import { completeStudyTask, deleteStudyTask } from '../../../services/studyPlannerService';
import {
  type PlannerTask, type PlanOverview, type TrackerData,
  catchUp, fetchOverview, fetchTasksBetween, fetchTracker, logFocus, reopenTask, skipTask,
} from '../../../services/plannerService';
import { Notice, addDays, fmt, mondayOf, todayKey } from './plannerUi';

const FOCUS_SECONDS = 25 * 60;

interface Timer { task: PlannerTask; left: number; elapsed: number; running: boolean; last: number }

const minutesText = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
const mmss = (s: number) => `${String(Math.floor(Math.max(0, s) / 60)).padStart(2, '0')}:${String(Math.floor(Math.max(0, s)) % 60).padStart(2, '0')}`;

function Ring({ left }: { left: number }) {
  const r = 66;
  const c = 2 * Math.PI * r;
  return (
    <div className="pl-ring">
      <svg viewBox="0 0 150 150" aria-hidden="true">
        <circle cx="75" cy="75" r={r} fill="none" stroke="#EEF3F5" strokeWidth="10" />
        <circle cx="75" cy="75" r={r} fill="none" stroke="#1F7F77" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (Math.max(0, left) / FOCUS_SECONDS)} transform="rotate(-90 75 75)" />
      </svg>
      <div>
        <strong>{mmss(left)}</strong>
        <small>of 25 min</small>
      </div>
    </div>
  );
}

/** Today: the week strip, the selected day's tasks, catching up on missed topics and the 25-minute focus timer. */
export function PlannerToday({ version, onChanged, onAddTask, focusDate }: {
  version: number;
  onChanged: () => void;
  onAddTask: () => void;
  /** A day picked elsewhere (My plan, the month calendar) to open here. */
  focusDate?: string | null;
}) {
  const navigate = useNavigate();
  const today = todayKey();
  const [selected, setSelected] = useState(focusDate || today);
  useEffect(() => { if (focusDate) setSelected(focusDate); }, [focusDate]);
  const [tasks, setTasks] = useState<PlannerTask[]>([]);
  const [overdue, setOverdue] = useState<PlannerTask[]>([]);
  const [overview, setOverview] = useState<PlanOverview | null>(null);
  const [tracker, setTracker] = useState<TrackerData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [catching, setCatching] = useState<'now' | 'spread' | null>(null);
  const [timer, setTimer] = useState<Timer | null>(null);
  const timerRef = useRef<Timer | null>(null);
  timerRef.current = timer;
  const week = mondayOf(selected);
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));

  const load = useCallback(async () => {
    try {
      setTasks(await fetchTasksBetween(week, addDays(week, 6)));
      setError(null);
    } catch (e: any) {
      setError(e.message);
    }
  }, [week]);

  useEffect(() => { load(); }, [load, version]);

  // The catch-up banner and "This week" card are extras: the day's tasks show without them
  useEffect(() => {
    fetchOverview().then(setOverview).catch(() => {});
    fetchTracker('week', today).then(setTracker).catch(() => {});
    fetchTasksBetween(addDays(today, -21), addDays(today, -1))
      .then((list) => setOverdue(list.filter((t) => t.planned && !t.done && !t.block)))
      .catch(() => {});
  }, [version, today]);

  // Tick the focus timer once a second while it runs
  useEffect(() => {
    if (!timer?.running) return;
    const id = window.setInterval(() => {
      const t = timerRef.current;
      if (!t || !t.running) return;
      const now = Date.now();
      const dt = (now - t.last) / 1000;
      const left = t.left - dt;
      if (left > 0) {
        setTimer({ ...t, left, elapsed: t.elapsed + dt, last: now });
        return;
      }
      const done = { ...t, left: 0, elapsed: 0, running: false, last: now };
      timerRef.current = done;
      setTimer(done);
      const mins = Math.round((t.elapsed + dt) / 60);
      if (mins > 0) logFocus(mins, t.task.id).then(onChanged).catch(() => {});
      try { navigator.vibrate?.([200, 100, 200]); } catch { /* not supported */ }
      setMsg('Session complete. Take a 5 minute break.');
    }, 1000);
    return () => window.clearInterval(id);
  }, [timer?.running, onChanged]);

  const flushFocus = async (t: Timer | null) => {
    if (!t) return;
    const elapsed = t.elapsed + (t.running ? (Date.now() - t.last) / 1000 : 0);
    const mins = Math.round(elapsed / 60);
    if (mins > 0) await logFocus(mins, t.task.id).catch(() => {});
  };

  const run = async (fn: () => Promise<unknown>, after?: string) => {
    setError(null);
    try {
      await fn();
      if (after) setMsg(after);
      await load();
      onChanged();
    } catch (e: any) {
      setError(e.message);
    }
  };

  const toggle = (t: PlannerTask) => run(() => (t.done ? reopenTask(t.id) : completeStudyTask(String(t.id))),
    !t.done && t.planner_subtopic_id && !t.block ? 'Done. Marked covered, and revisions are lined up for +1, +3, +7 and +21 days.' : undefined);

  const startTimer = async (t: PlannerTask) => {
    await flushFocus(timerRef.current);
    setMsg(null);
    setTimer({ task: t, left: FOCUS_SECONDS, elapsed: 0, running: true, last: Date.now() });
  };

  const pauseOrResume = () => setTimer((t) => {
    if (!t) return t;
    if (t.left <= 0) return { ...t, left: FOCUS_SECONDS, running: true, last: Date.now() };
    if (!t.running) return { ...t, running: true, last: Date.now() };
    const dt = (Date.now() - t.last) / 1000;
    return { ...t, running: false, elapsed: t.elapsed + dt, left: t.left - dt };
  });

  const stopTimer = async (markDone: boolean) => {
    const t = timerRef.current;
    setTimer(null);
    await flushFocus(t);
    if (markDone && t && !t.task.done) await run(() => completeStudyTask(String(t.task.id)));
    else onChanged();
  };

  const practice = (t: PlannerTask) => {
    if (!t.practice) return;
    const q = new URLSearchParams({ exam: t.practice.exam || 'All Exams' });
    (['subject', 'topic', 'subtopic'] as const).forEach((k) => { const v = t.practice?.[k]; if (v) q.set(k, v); });
    navigate(`/practice-exam?${q.toString()}`);
  };

  const confirmCatchUp = async () => {
    const choice = catching;
    setCatching(null);
    if (choice === 'now') await startTimer(overdue[0]);
    else await run(async () => {
      const r = await catchUp();
      setMsg(`Moved ${r.moved} missed topic${r.moved === 1 ? '' : 's'} into the next few days.`);
    });
  };

  const dayTasks = tasks.filter((t) => t.date === selected);
  const planned = dayTasks.reduce((s, t) => s + t.minutes, 0);
  const firstOpen = dayTasks.find((t) => !t.done);
  const nextMock = overview?.day_list.find((d) => d.date >= today && d.subjects.includes('Mock Test'));
  const missed = overview?.missed ?? 0;

  const dayNote = (d: string) => {
    const list = tasks.filter((t) => t.date === d);
    if (!list.length) return { text: '', missed: false };
    const open = list.filter((t) => !t.done);
    if (!open.length) return { text: 'Done', missed: false };
    if (d < today) return { text: `${open.length} missed`, missed: true };
    if (d === today) return { text: 'Today', missed: false };
    if (list.some((t) => t.subject === 'Mock Test')) return { text: 'Mock', missed: false };
    return { text: minutesText(list.reduce((s, t) => s + t.minutes, 0)), missed: false };
  };

  return (
    <div className="pl-grid">
      <div className="pl-col">
        <div className="pl-weeknav">
          <button type="button" className="u-btn pl-small" onClick={() => setSelected(addDays(selected, -7))} aria-label="Previous week">←</button>
          <strong>{fmt(week, { month: 'short', day: 'numeric' })} – {fmt(addDays(week, 6), { month: 'short', day: 'numeric' })}</strong>
          <button type="button" className="u-btn pl-small" onClick={() => setSelected(addDays(selected, 7))} aria-label="Next week">→</button>
          {selected !== today && <button type="button" className="u-link" onClick={() => setSelected(today)}>Back to today</button>}
        </div>

        <div className="pl-week">
          {days.map((d) => {
            const note = dayNote(d);
            return (
              <button key={d} type="button" className={`pl-daytile${d === today ? ' today' : ''}`} aria-pressed={d === selected} onClick={() => setSelected(d)}>
                <small>{fmt(d, { weekday: 'short' })}</small>
                <strong>{fmt(d, { day: 'numeric' })}</strong>
                <em className={note.missed ? 'missed' : ''}>{note.text}</em>
              </button>
            );
          })}
        </div>

        {missed > 0 && overdue.length > 0 && (
          <div className="pl-banner">
            <span>
              <b>{missed} topic{missed === 1 ? '' : 's'} slipped.</b> {overdue[0].title}
              {missed > 1 ? ` and ${missed - 1} more` : ''}.
            </span>
            <button type="button" className="u-btn u-btn-amber pl-small" onClick={() => setCatching('now')}>Catch up</button>
          </div>
        )}

        {msg && <Notice kind="ok">{msg}</Notice>}
        {error && <Notice kind="error">{error}</Notice>}

        <section className="u-card">
          <div className="pl-head" style={{ marginBottom: 8 }}>
            <h2 className="pl-h">{fmt(selected, { weekday: 'long', day: 'numeric', month: 'short' })}</h2>
            <div className="pl-actions" style={{ alignItems: 'center' }}>
              {planned > 0 && <span className="u-muted">{minutesText(planned)} planned</span>}
              <button type="button" className="u-btn pl-small" onClick={onAddTask}><Plus size={14} /> Add task</button>
            </div>
          </div>
          {!dayTasks.length && <p className="u-muted">No tasks for this day yet. Create a plan in My plan, or add a task.</p>}
          {dayTasks.map((t) => (
            <div key={t.id} className={`pl-task${t.done ? ' done' : ''}`}>
              <button type="button" className="pl-tick" aria-pressed={t.done} aria-label={t.done ? `Mark "${t.title}" not done` : `Mark "${t.title}" done`} onClick={() => toggle(t)}>
                {t.done && <CheckIcon size={15} />}
              </button>
              <div className="pl-taskbody">
                <small>{[t.subject || 'Task', minutesText(t.minutes)].join(' · ')}</small>
                <strong>{t.title}</strong>
              </div>
              {!t.done && (
                <div className="pl-actions" style={{ alignItems: 'center' }}>
                  {t.practice && (
                    <button type="button" className={`u-btn pl-small${t === firstOpen ? ' u-btn-primary' : ''}`} onClick={() => practice(t)}>Practise</button>
                  )}
                  <button type="button" className="u-btn pl-small" onClick={() => startTimer(t)} title="Start a 25 min focus timer">
                    <Play size={12} /> Focus
                  </button>
                  <button type="button" className="pl-textbtn" onClick={() => run(() => skipTask(t.id), 'Moved to the next day.')}>Skip to next day</button>
                </div>
              )}
              <button type="button" className="pl-textbtn" aria-label={`Delete "${t.title}"`} onClick={() => window.confirm('Remove this task?') && run(() => deleteStudyTask(String(t.id)))}>
                {t.planned ? <X size={16} /> : <Trash2 size={16} />}
              </button>
            </div>
          ))}
        </section>
      </div>

      <div className="pl-col">
        <section className="u-card pl-timer">
          <h2 className="pl-h">Focus timer</h2>
          <Ring left={timer ? timer.left : FOCUS_SECONDS} />
          {timer ? (
            <>
              <p aria-live="polite">{timer.task.title}</p>
              <div className="pl-actions">
                <button type="button" className="u-btn u-btn-primary pl-small" onClick={pauseOrResume}>
                  {timer.running ? <><Pause size={13} /> Pause</> : <><Play size={13} /> {timer.left > 0 ? 'Resume' : 'Restart'}</>}
                </button>
                {timer.task.practice && <button type="button" className="u-btn pl-small" onClick={() => practice(timer.task)}>Open practice</button>}
                <button type="button" className="u-btn pl-small" onClick={() => stopTimer(true)}><CheckIcon size={13} /> Mark done</button>
                <button type="button" className="u-btn pl-small" onClick={() => stopTimer(false)}><Square size={12} /> Stop</button>
              </div>
            </>
          ) : firstOpen ? (
            <>
              <p>{firstOpen.title}</p>
              <button type="button" className="u-btn u-btn-primary" onClick={() => startTimer(firstOpen)}><Play size={14} /> Start focus</button>
            </>
          ) : (
            <p>Pick a task and press Focus to start a 25 minute session.</p>
          )}
        </section>

        {tracker && (
          <section className="u-card">
            <h2 className="pl-h">This week</h2>
            <dl className="pl-facts">
              <div><dt>Studied</dt><dd>{tracker.hours} h</dd></div>
              <div><dt>Tasks done</dt><dd>{tracker.done} of {tracker.total}</dd></div>
              <div><dt>Streak</dt><dd>{tracker.streak} day{tracker.streak === 1 ? '' : 's'}</dd></div>
              {nextMock && <div><dt>Next mock</dt><dd>{fmt(nextMock.date, { weekday: 'short', day: 'numeric', month: 'short' })}</dd></div>}
            </dl>
          </section>
        )}
      </div>

      {catching && overdue.length > 0 && (
        <div className="pl-overlay" role="dialog" aria-modal="true" aria-labelledby="pl-catch"
          onClick={(e) => e.target === e.currentTarget && setCatching(null)} onKeyDown={(e) => e.key === 'Escape' && setCatching(null)}>
          <div className="u-card pl-dialog">
            <h2 className="pl-h" id="pl-catch">Catch up on missed topics</h2>
            {([
              ['now', 'Start the oldest one now', `${overdue[0].title} · a 25 minute focus session`],
              ['spread', 'Spread over the next few days', `Moves ${missed} missed topic${missed === 1 ? '' : 's'} into your coming days`],
            ] as const).map(([key, title, text]) => (
              <label key={key} className={`pl-option${catching === key ? ' on' : ''}`}>
                <input type="radio" name="catch" checked={catching === key} onChange={() => setCatching(key)} autoFocus={key === 'now'} />
                <span><strong>{title}</strong><small>{text}</small></span>
              </label>
            ))}
            <div className="pl-actions">
              <button type="button" className="u-btn" onClick={() => setCatching(null)}>Cancel</button>
              <button type="button" className="u-btn u-btn-primary" onClick={confirmCatchUp}>Catch up now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
