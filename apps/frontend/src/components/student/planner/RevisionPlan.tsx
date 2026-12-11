import { useEffect, useState } from 'react';
import { Repeat2 } from 'lucide-react';
import { type RevisionPlanData, addRevisionPlan, fetchRevisionPlan } from '../../../services/plannerService';
import { LockedCard } from '../../report/bits';
import '../../../pages/report.css';
import { Notice } from './plannerUi';

const STRONG = 65;

function Subjects({ title, list, empty }: { title: string; list: RevisionPlanData['subjects']; empty: string }) {
  return (
    <section className="u-card">
      <h2 className="pl-h">{title}</h2>
      {!list.length && <p className="u-muted" style={{ margin: '10px 0 0' }}>{empty}</p>}
      {list.map((s) => (
        <div key={s.name} className="pl-barrow">
          <div><span>{s.name}</span><strong>{s.accuracy}%</strong></div>
          <div className="u-bar"><span style={{ width: `${s.accuracy}%`, background: s.accuracy < STRONG ? '#F2B84B' : undefined }} /></div>
        </div>
      ))}
    </section>
  );
}

/** Revision plan (Pro): strong and weak subjects, repeated mistakes, and a 7-day plan to add. */
export function RevisionPlan({ pro, onChanged, onUpgrade }: { pro: boolean; onChanged: () => void; onUpgrade: () => void }) {
  const [data, setData] = useState<RevisionPlanData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!pro) return;
    fetchRevisionPlan().then(setData).catch((e) => setError(e.message));
  }, [pro]);

  if (!pro) {
    return (
      <div className="pl" style={{ maxWidth: 620 }}>
        <LockedCard title="7-day revision plan" text="Your weakest subjects and the questions you keep getting wrong, turned into a week of tasks" />
        <button type="button" className="u-btn u-btn-amber u-btn-block" onClick={onUpgrade}>See Pro plans</button>
      </div>
    );
  }

  const add = async () => {
    setBusy(true);
    setError(null);
    try {
      const r = await addRevisionPlan();
      setAdded(`Added ${r.added} tasks to your planner, starting tomorrow.`);
      onChanged();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pl-grid">
      <div className="pl-col">
        {error && <Notice kind="error">{error}</Notice>}
        {!data && !error && <p className="u-muted">Loading…</p>}
        {data && (
          <>
            {data.sample && (
              <p className="pl-warn">Sample analysis shown. Take a test or practise a few questions, and this page will use your real results.</p>
            )}
            <div className="pl-pair">
              <Subjects title="↑ Strong" list={data.subjects.filter((s) => s.accuracy >= STRONG)} empty="Nothing here yet. Keep practising." />
              <Subjects title="↓ Needs work" list={data.subjects.filter((s) => s.accuracy < STRONG)} empty="No weak subjects right now." />
            </div>
            {data.mistakes.length > 0 && (
              <section className="u-card">
                <h2 className="pl-h">Mistakes you repeat</h2>
                {data.mistakes.map((m) => (
                  <div key={m.question_id} className="pl-mistake">
                    <i><Repeat2 size={16} /></i>
                    <span>
                      <strong>{m.question}</strong>
                      <small>{m.subject || 'General'} · missed {m.wrong} time{m.wrong === 1 ? '' : 's'}</small>
                    </span>
                  </div>
                ))}
              </section>
            )}
          </>
        )}
      </div>

      {data && (
        <div className="pl-col">
          <section className="u-card">
            <div className="pl-head" style={{ marginBottom: 8 }}>
              <h2 className="pl-h">7-day revision plan</h2>
              <span className="u-badge amber">Pro</span>
            </div>
            {data.plan.map((items, i) => (
              <div key={i} className="pl-revday">
                <b>Day {i + 1}</b>
                <div>{items.map((t) => <div key={t.title}>{t.title} <small>· {t.minutes} min</small></div>)}</div>
              </div>
            ))}
            {added && <div style={{ margin: '10px 0' }}><Notice kind="ok">{added}</Notice></div>}
            <button type="button" className="u-btn u-btn-primary u-btn-block" style={{ marginTop: 12 }} disabled={busy || !!added} onClick={add}>
              {added ? 'Added to your planner' : 'Add to my planner'}
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
