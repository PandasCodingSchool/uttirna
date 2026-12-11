import { useEffect, useMemo, useState } from 'react';
import {
  type PlanRequest, type PlannerExams, type PlannerSettings, estimatePlan, fetchSyllabus, generatePlan,
} from '../../../services/plannerService';
import { ExamPicker, validSyllabusId } from './ExamPicker';
import { Notice, ProTag, WEEKDAYS, addDays, fmt, todayKey } from './plannerUi';

const DAY_PRESETS = [7, 15, 30, 60, 90];
const HOUR_PRESETS = [1, 2, 3, 4, 6];

const DEFAULTS: PlanRequest = {
  syllabus_id: 0, days: 30, exam_date: null, subjects: null, subject_days: {}, hours: 4, mock: 0, rest: null,
  tail: true, mix: 1, ca: true, pyq: true, custom_title: '', weak_first: false, auto_catch: true,
};

/** "Create a plan": exam and dates, subjects, the shape of the week, with a summary that updates as you go. */
export function PlanSetup({ exams, settings, onGenerated, onUpgrade }: {
  exams: PlannerExams;
  settings: PlannerSettings;
  onGenerated: (message: string, warning: string | null) => void;
  onUpgrade: () => void;
}) {
  const [form, setForm] = useState<PlanRequest>(() => {
    const p = { ...DEFAULTS, ...(settings.prefs || {}) } as PlanRequest;
    p.syllabus_id = validSyllabusId(exams, p.syllabus_id) ?? 0;
    if (!settings.pro) p.days = Math.min(p.days, settings.free_max_days);
    return p;
  });
  const [subjects, setSubjects] = useState<{ name: string; pending: number }[]>([]);
  const [estimate, setEstimate] = useState<{ text: string; warning: string | null } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Planning by date or by a number of days; both end up as `days`
  const [byDate, setByDate] = useState(Boolean(settings.prefs?.exam_date && settings.prefs.exam_date > todayKey()));
  const pro = settings.pro;

  const set = <K extends keyof PlanRequest>(k: K, v: PlanRequest[K]) => setForm((f) => ({ ...f, [k]: v }));

  // Subjects of the chosen exam; a new exam starts with all of them selected
  useEffect(() => {
    let live = true;
    if (!form.syllabus_id) return;
    fetchSyllabus(form.syllabus_id).then((s) => {
      if (!live) return;
      const list = s.subjects.map((x) => ({ name: x.name, pending: x.total - x.done }));
      setSubjects(list);
      setForm((f) => {
        const keep = f.subjects?.filter((n) => list.some((x) => x.name === n));
        return { ...f, subjects: keep && keep.length ? keep : list.map((x) => x.name) };
      });
    }).catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [form.syllabus_id]);

  const request = useMemo<PlanRequest>(() => ({
    ...form,
    exam_date: form.exam_date || null,
    subject_days: pro ? Object.fromEntries(Object.entries(form.subject_days || {}).filter(([k, v]) => v > 0 && form.subjects?.includes(k))) : {},
    weak_first: pro && form.weak_first,
  }), [form, pro]);

  // Live estimate, debounced
  useEffect(() => {
    if (!request.syllabus_id || !request.subjects || !request.days) return;
    const id = window.setTimeout(() => {
      estimatePlan(request).then((e) => setEstimate(e)).catch((e) => setEstimate({ text: e.message, warning: null }));
    }, 300);
    return () => window.clearTimeout(id);
  }, [request]);

  const examDateChanged = (v: string) => {
    set('exam_date', v || null);
    if (!v) return;
    const left = Math.round((new Date(`${v}T00:00:00`).getTime() - new Date(`${todayKey()}T00:00:00`).getTime()) / 86400000);
    if (left >= 1) set('days', Math.min(pro ? 365 : settings.free_max_days, left));
  };

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await generatePlan(request);
      onGenerated(res.message, res.warning);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const daysOk = pro || form.days <= settings.free_max_days;
  const noSubjects = !form.subjects?.length;

  const weeks = Math.floor(form.days / 7);
  const restDays = form.rest === null ? 0 : weeks;
  const mockDays = form.mock === null ? 0 : weeks;
  const studyDays = Math.max(0, form.days - restDays);
  const revisionDays = form.tail && form.days >= 14 ? Math.round(form.days * 0.12) : 0;
  const assigned = Object.entries(form.subject_days || {}).filter(([k]) => form.subjects?.includes(k)).reduce((s, [, v]) => s + v, 0);

  const setSubjectDays = (name: string, v: number) => {
    const next = { ...(form.subject_days || {}) };
    if (v > 0) next[name] = Math.min(365, v);
    else delete next[name];
    set('subject_days', next);
  };

  const planByDays = () => {
    setByDate(false);
    set('exam_date', null);
  };

  const weekdaySelect = (id: string, value: number | null, onChange: (v: number | null) => void) => (
    <select id={id} className="u-select" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}>
      <option value="">None</option>
      {WEEKDAYS.map((d, i) => <option key={d} value={i}>{d}</option>)}
    </select>
  );

  return (
    <div className="pl-grid">
      <div className="pl-col">
        <section className="u-card">
          <h2 className="pl-h" style={{ marginBottom: 14 }}>1 · Exam and dates</h2>
          <ExamPicker exams={exams} value={form.syllabus_id || null} onChange={(id) => set('syllabus_id', id)} />

          <div className="pl-field">
            <span className="u-label">Plan by</span>
            <div className="u-seg" role="group" aria-label="Plan by">
              <button type="button" aria-pressed={!byDate} onClick={planByDays}>Number of days</button>
              <button type="button" aria-pressed={byDate} onClick={() => setByDate(true)}>Exam date</button>
            </div>
          </div>

          {byDate ? (
            <div className="pl-field">
              <label className="u-label" htmlFor="examDate">Exam date</label>
              <input id="examDate" className="pl-input" type="date" min={addDays(todayKey(), 1)} value={form.exam_date || ''} onChange={(e) => examDateChanged(e.target.value)} />
            </div>
          ) : (
            <div className="pl-field">
              <label className="u-label" htmlFor="planDays">Days</label>
              <div className="pl-chips">
                {DAY_PRESETS.map((d) => (
                  <button key={d} type="button" className="u-chip" aria-pressed={form.days === d} disabled={!pro && d > settings.free_max_days} onClick={() => set('days', d)}>{d}</button>
                ))}
                <input id="planDays" className="pl-input narrow" type="number" min={1} max={pro ? 365 : settings.free_max_days} inputMode="numeric" value={form.days || ''}
                  onChange={(e) => set('days', Math.max(0, Math.min(365, parseInt(e.target.value, 10) || 0)))} />
              </div>
            </div>
          )}

          <div className="pl-field">
            <label className="u-label" htmlFor="planHours">Hours per day</label>
            <div className="pl-chips">
              {HOUR_PRESETS.map((h) => (
                <button key={h} type="button" className="u-chip" aria-pressed={form.hours === h} onClick={() => set('hours', h)}>{h}</button>
              ))}
              <input id="planHours" className="pl-input narrow" type="number" min={1} max={14} step={0.5} inputMode="decimal" value={form.hours}
                onChange={(e) => set('hours', Math.max(1, Math.min(14, parseFloat(e.target.value) || 1)))} />
            </div>
          </div>
        </section>

        <section className="u-card">
          <div className="pl-head" style={{ marginBottom: 8 }}>
            <h2 className="pl-h">2 · Subjects and days</h2>
            {pro && assigned > 0 && <span className="u-muted">{assigned} of {studyDays} study days assigned</span>}
          </div>
          <p className="u-muted">
            Leave a subject on "auto" and days are split by number of topics. Topics you've covered are left out.
            {!pro && <> Setting days yourself is part of Pro.<ProTag /></>}
          </p>
          {!subjects.length && <p className="u-muted">No subjects in this exam yet.</p>}
          {subjects.map((s) => {
            const on = !!form.subjects?.includes(s.name);
            const d = form.subject_days?.[s.name] || 0;
            return (
              <div key={s.name} className="pl-subject">
                <label>
                  <input type="checkbox" checked={on}
                    onChange={(e) => set('subjects', e.target.checked ? [...(form.subjects || []), s.name] : (form.subjects || []).filter((n) => n !== s.name))} />
                  <span>{s.name} <small>· {s.pending} topics left</small></span>
                </label>
                <div className="pl-stepper">
                  <button type="button" aria-label={`Fewer days for ${s.name}`} disabled={!pro || !on || !d} onClick={() => setSubjectDays(s.name, d - 1)}>−</button>
                  <span>{d ? `${d} day${d === 1 ? '' : 's'}` : 'auto'}</span>
                  <button type="button" aria-label={`More days for ${s.name}`} disabled={!pro || !on} onClick={() => setSubjectDays(s.name, d + 1)}>+</button>
                </div>
              </div>
            );
          })}
          <label className="pl-check" style={{ marginTop: 14 }}>
            <input type="checkbox" checked={pro && form.weak_first} disabled={!pro} onChange={(e) => set('weak_first', e.target.checked)} />
            <span>Weak topics first, based on your practice{!pro && <ProTag />}</span>
          </label>
        </section>

        <section className="u-card">
          <h2 className="pl-h">3 · Week shape</h2>
          <div className="pl-row">
            <div className="pl-field">
              <label className="u-label" htmlFor="mockDay">Mock test day</label>
              {weekdaySelect('mockDay', form.mock, (v) => set('mock', v))}
            </div>
            <div className="pl-field">
              <label className="u-label" htmlFor="restDay">Rest day</label>
              {weekdaySelect('restDay', form.rest, (v) => set('rest', v))}
            </div>
          </div>
          <div className="pl-field">
            <span className="u-label">Subjects per day</span>
            <div className="pl-chips">
              {[1, 2, 3].map((m) => (
                <button key={m} type="button" className="u-chip" aria-pressed={form.mix === m} onClick={() => set('mix', m)}>{m === 1 ? 'One by one' : `${m} mixed`}</button>
              ))}
            </div>
          </div>
          <div className="pl-field">
            <span className="u-label">Daily blocks</span>
            <div className="pl-chips">
              <button type="button" className="u-chip" aria-pressed={form.ca} onClick={() => set('ca', !form.ca)}>Current affairs · 30 min</button>
              <button type="button" className="u-chip" aria-pressed={form.pyq} onClick={() => set('pyq', !form.pyq)}>10 PYQs · 20 min</button>
            </div>
            <input className="pl-input" type="text" maxLength={60} placeholder="Your own daily task, e.g. Revise notes (optional)" aria-label="Your own daily task"
              value={form.custom_title} onChange={(e) => set('custom_title', e.target.value)} />
          </div>
          <div className="pl-field">
            <label className="pl-check">
              <input type="checkbox" checked={form.tail} onChange={(e) => set('tail', e.target.checked)} />
              <span>Keep the last days for full revision (plans of 14 days or more)</span>
            </label>
            <label className="pl-check">
              <input type="checkbox" checked={form.auto_catch} onChange={(e) => set('auto_catch', e.target.checked)} />
              <span>Auto catch-up: shift missed topics forward every day</span>
            </label>
          </div>
        </section>
      </div>

      <div className="pl-col">
        <section className="u-card">
          <h2 className="pl-h">Your plan</h2>
          <dl className="pl-facts">
            <div><dt>Length</dt><dd>{form.days} days{form.days > 0 && ` · to ${fmt(addDays(todayKey(), form.days - 1), { day: 'numeric', month: 'short' })}`}</dd></div>
            <div><dt>Study days</dt><dd>about {studyDays}</dd></div>
            <div><dt>Total time</dt><dd>about {Math.round(studyDays * form.hours)} h</dd></div>
            <div><dt>Mock tests</dt><dd>{mockDays || 'None'}</dd></div>
            <div><dt>Final revision</dt><dd>{revisionDays ? `${revisionDays} days` : 'None'}</dd></div>
          </dl>
          <div className="pl-col" style={{ gap: 10, marginTop: 12 }}>
            {estimate && <p className="pl-info">{estimate.text}</p>}
            {estimate?.warning && <p className="pl-warn">{estimate.warning}</p>}
            {!pro && (
              <p className="pl-info">
                Free plans cover up to {settings.free_max_days} days.{' '}
                <button type="button" className="u-link" onClick={onUpgrade}>Upgrade to Pro</button> for longer ones.
              </p>
            )}
            {error && <Notice kind="error">{error}</Notice>}
            <button type="button" className="u-btn u-btn-primary u-btn-block" disabled={busy || noSubjects || !daysOk || !form.days} onClick={submit}>
              {busy ? 'Creating…' : 'Create my plan'}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
