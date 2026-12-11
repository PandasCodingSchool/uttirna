import { useEffect, useState, type ReactNode } from 'react';
import { Check as CheckIcon, Calendar, Download, Link2, Pencil } from 'lucide-react';
import {
  type PlanOverview, type PlannerTask, catchUp, clearPlan, fetchOverview, fetchPlanTasks, fetchTasksBetween, sharePlan,
} from '../../../services/plannerService';
import { downloadPlanIcs, downloadPlanPdf } from '../../../utils/planExport';
import { Notice, ProTag, fmt, todayKey } from './plannerUi';
import { CalendarDialog } from './CalendarDialog';

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** "My plan": progress, the list of plan days, progress by subject, and catch up / export / share / edit / clear. */
export function MyPlan({ version, pro, onChanged, onOpenDay, onUpgrade, onEdit, setup }: {
  version: number;
  pro: boolean;
  onChanged: () => void;
  onOpenDay: (date: string) => void;
  onUpgrade: () => void;
  onEdit: () => void;
  /** Shown instead when the student has no plan yet. */
  setup: ReactNode;
}) {
  const [ov, setOv] = useState<PlanOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [popup, setPopup] = useState<{ date: string; tasks: PlannerTask[] } | null>(null);

  useEffect(() => {
    fetchOverview().then((o) => { setOv(o); if (o.auto_catchup) setMsg(o.auto_catchup); }).catch((e) => setError(e.message));
  }, [version]);

  const act = async (fn: () => Promise<string | void>) => {
    setError(null);
    setMsg(null);
    try {
      const m = await fn();
      if (m) setMsg(m);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const examLabel = ov?.plan?.exam_label || 'Study plan';
  const exportWith = (kind: 'pdf' | 'ics') => act(async () => {
    const tasks = await fetchPlanTasks();
    if (kind === 'pdf') downloadPlanPdf(tasks, examLabel);
    else downloadPlanIcs(tasks);
    return kind === 'ics' ? 'Calendar file downloaded. Open it to add all days to your calendar.' : undefined;
  });

  const share = () => act(async () => {
    const { token } = await sharePlan();
    const link = `${window.location.origin}/study-planner?plan=${token}`;
    setShareLink(link);
    try {
      if (navigator.share) { await navigator.share({ title: 'My study plan', text: `My ${examLabel} study plan on Uttirna`, url: link }); return; }
    } catch (e: any) {
      if (e?.name === 'AbortError') return;
    }
    try { await navigator.clipboard.writeText(link); return 'Plan link copied.'; } catch { return 'Copy the link below.'; }
  });

  const openPopup = async (date: string) => {
    try {
      const tasks = (await fetchTasksBetween(date, date)).filter((t) => t.planned);
      setPopup({ date, tasks });
    } catch (e: any) {
      setError(e.message);
    }
  };

  if (!ov) return <section className="u-card">{error ? <Notice kind="error">{error}</Notice> : <p className="u-muted">Loading your plan…</p>}</section>;

  if (!ov.day_list.length) {
    return (
      <>
        {msg && <Notice kind="ok">{msg}</Notice>}
        {error && <Notice kind="error">{error}</Notice>}
        {setup}
      </>
    );
  }

  const today = todayKey();
  const total = ov.day_list.reduce((n, d) => n + d.total, 0);
  const done = ov.day_list.reduce((n, d) => n + d.done, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const dayNumber = ov.day_list.filter((d) => d.date <= today).length;
  // Open the list around today, not at the first day of a long plan
  const from = Math.max(0, ov.day_list.findIndex((d) => d.date >= today) - 3);
  const visible = showAll ? ov.day_list : ov.day_list.slice(from, from + 14);

  return (
    <div className="pl-grid">
      <div className="pl-col">
        {msg && <Notice kind="ok">{msg}</Notice>}
        {error && <Notice kind="error">{error}</Notice>}
        <section className="u-card">
          <div className="pl-head">
            <h2 className="pl-h">{examLabel} · {plural(ov.days, 'day')}</h2>
            <span className="pl-pct">Day {Math.max(1, dayNumber)} · {pct}% done</span>
          </div>
          <div className="u-bar" style={{ margin: '12px 0' }}><span style={{ width: `${pct}%` }} /></div>
          <p className="u-muted">
            {plural(ov.topics, 'topic')} · {ov.done} covered
            {ov.end_date && ` · ends ${fmt(ov.end_date, { day: 'numeric', month: 'short' })}`}
          </p>
          <div className="pl-actions" style={{ marginTop: 14 }}>
            <button type="button" className="u-btn pl-small" onClick={() => (pro ? share() : onUpgrade())}><Link2 size={14} /> Copy share link{!pro && <ProTag />}</button>
            <button type="button" className="u-btn pl-small" onClick={() => (pro ? exportWith('pdf') : onUpgrade())}><Download size={14} /> Download PDF{!pro && <ProTag />}</button>
            <button type="button" className="u-btn pl-small" onClick={() => (pro ? setCalendarOpen(true) : onUpgrade())}><Calendar size={14} /> Add to calendar{!pro && <ProTag />}</button>
            <button type="button" className="u-btn pl-small" onClick={onEdit}><Pencil size={14} /> Edit plan</button>
          </div>
          {shareLink && (
            <input readOnly className="pl-input" value={shareLink} onFocus={(e) => e.target.select()} aria-label="Plan link" style={{ width: '100%', marginTop: 12 }} />
          )}
        </section>

        {ov.missed > 0 && (
          <div className="pl-banner">
            <span><b>{plural(ov.missed, 'topic')} missed.</b> Move them into the next few days.</span>
            <button type="button" className="u-btn u-btn-amber pl-small"
              onClick={() => act(async () => { const r = await catchUp(); onChanged(); return `Moved ${plural(r.moved, 'missed topic')} into the next few days.`; })}>
              Catch up
            </button>
          </div>
        )}

        <section className="u-card">
          <div className="pl-head">
            <h2 className="pl-h">Day by day</h2>
            {ov.day_list.length > 14 && (
              <button type="button" className="u-link" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show less' : `Show all ${ov.day_list.length}`}</button>
            )}
          </div>
          <div className="pl-days">
            {visible.map((d) => {
              const complete = d.total > 0 && d.done === d.total;
              const current = d.date === today;
              return (
                <button key={d.date} type="button" className={`pl-dayrow${current ? ' current' : ''}`} onClick={() => openPopup(d.date)}>
                  <i className={`pl-dot${complete ? ' done' : current ? ' current' : ''}`}>{complete && <CheckIcon size={12} />}</i>
                  <b>{fmt(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}</b>
                  <span>{d.subjects.join(', ') || 'Tasks'}</span>
                  <small>{d.done}/{d.total}</small>
                </button>
              );
            })}
          </div>
        </section>

        <button type="button" className="pl-textbtn" style={{ alignSelf: 'flex-start' }}
          onClick={() => window.confirm('Remove all pending plan topics and auto revisions? Completed tasks and your own tasks stay.')
            && act(async () => { const r = await clearPlan(); onChanged(); return `Plan cleared (${plural(r.removed, 'task')} removed).`; })}>
          Clear plan
        </button>
      </div>

      <div className="pl-col">
        <section className="u-card">
          <h2 className="pl-h">Subjects</h2>
          {ov.subjects.map((r) => (
            <div key={r.name} className="pl-barrow">
              <div><span>{r.name}</span><strong>{r.done}/{r.total}</strong></div>
              <div className="u-bar"><span style={{ width: `${r.total ? (r.done / r.total) * 100 : 0}%` }} /></div>
            </div>
          ))}
        </section>
      </div>

      {calendarOpen && <CalendarDialog onClose={() => setCalendarOpen(false)} onDownload={() => exportWith('ics')} />}

      {popup && (
        <div className="pl-overlay" role="dialog" aria-modal="true" aria-label={`Tasks on ${popup.date}`}
          onClick={(e) => e.target === e.currentTarget && setPopup(null)} onKeyDown={(e) => e.key === 'Escape' && setPopup(null)}>
          <div className="u-card pl-dialog">
            <h3 className="pl-h">{fmt(popup.date, { weekday: 'long', day: 'numeric', month: 'long' })}</h3>
            <ul className="pl-list">
              {!popup.tasks.length && <li>No tasks planned.</li>}
              {popup.tasks.map((t) => (
                <li key={t.id} className={t.done ? 'done' : ''}>
                  <span>{t.title}</span><small className="u-muted" style={{ whiteSpace: 'nowrap' }}>{t.minutes} min</small>
                </li>
              ))}
            </ul>
            <div className="pl-actions">
              <button type="button" className="u-btn" onClick={() => setPopup(null)} autoFocus>Close</button>
              <button type="button" className="u-btn u-btn-primary" onClick={() => { onOpenDay(popup.date); setPopup(null); }}>Open this day</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
