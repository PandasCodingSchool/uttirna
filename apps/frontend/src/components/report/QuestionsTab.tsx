import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Check, X, Minus } from 'lucide-react';
import { type ReportQuestion, CONFIDENCE_LABEL, clock, signed } from './reportData';

export type QuestionFilter = 'all' | 'wrong' | 'skipped' | 'guessed' | 'changed' | 'slow';

const FILTERS: { key: QuestionFilter; label: string; test: (q: ReportQuestion) => boolean }[] = [
  { key: 'all', label: 'All', test: () => true },
  { key: 'wrong', label: 'Wrong', test: (q) => q.attempted && !q.correct },
  { key: 'skipped', label: 'Skipped', test: (q) => !q.attempted },
  { key: 'guessed', label: 'Guessed', test: (q) => q.confidence === 'GUESS' },
  { key: 'changed', label: 'Changed', test: (q) => q.switched },
  { key: 'slow', label: 'Over 2 min', test: (q) => q.seconds > 120 },
];

function Solution({ q }: { q: ReportQuestion }) {
  return (
    <div className="rp-solution">
      <p className="rp-qtext">{q.text}</p>
      <ul className="rp-options">
        {q.options.map((o) => (
          <li key={o.label} className={o.correct ? 'right' : o.label === q.selected ? 'wrong' : ''}>
            <b>{o.label}</b>
            <span>
              {o.text}
              {o.why && (o.correct || o.label === q.selected) && <small>{o.why}</small>}
            </span>
            <em>{o.correct ? 'Correct answer' : o.label === q.selected ? 'Your answer' : ''}</em>
          </li>
        ))}
      </ul>
      {q.solution && (
        <div className="rp-md">
          <h4>Solution</h4>
          <ReactMarkdown>{q.solution}</ReactMarkdown>
        </div>
      )}
      {q.takeaways.length > 0 && (
        <div className="rp-md">
          <h4>Remember</h4>
          <ul>{q.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}
      {q.traps.length > 0 && (
        <div className="rp-md">
          <h4>Common trap</h4>
          <ul>{q.traps.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

export function QuestionsTab({ questions, initialFilter }: { questions: ReportQuestion[]; initialFilter: QuestionFilter }) {
  const [filter, setFilter] = useState<QuestionFilter>(initialFilter);
  const [sort, setSort] = useState<'number' | 'time' | 'marks'>('number');
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => setFilter(initialFilter), [initialFilter]);

  const rows = questions.filter(FILTERS.find((f) => f.key === filter)!.test);
  if (sort === 'time') rows.sort((a, b) => b.seconds - a.seconds);
  if (sort === 'marks') rows.sort((a, b) => a.marks - b.marks);

  return (
    <div className="rp-col">
      <div className="rp-toolbar">
        <div className="rp-chips" role="group" aria-label="Filter questions">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className="u-chip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label} {questions.filter(f.test).length}
            </button>
          ))}
        </div>
        <select className="u-select" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort questions">
          <option value="number">Question number</option>
          <option value="time">Slowest first</option>
          <option value="marks">Marks lost first</option>
        </select>
      </div>

      <section className="u-card rp-table">
        {rows.length === 0 ? (
          <div className="u-empty">No questions match this filter.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th aria-label="Result" />
                <th>Question</th>
                <th>Subject</th>
                <th>How sure</th>
                <th>Time</th>
                <th>Changes</th>
                <th>Marks</th>
                <th aria-label="Solution" />
              </tr>
            </thead>
            <tbody>
              {rows.map((q) => {
                const state = !q.attempted ? 'skip' : q.correct ? 'ok' : 'bad';
                const changes = [q.switched && 'Changed', q.revisited && 'Revisited'].filter(Boolean).join(' · ');
                return (
                  <React.Fragment key={q.id}>
                    <tr>
                      <td className="c-state">
                        <span className={`rp-state ${state}`} title={state === 'ok' ? 'Right' : state === 'bad' ? 'Wrong' : 'Skipped'}>
                          {state === 'ok' ? <Check size={14} /> : state === 'bad' ? <X size={14} /> : <Minus size={14} />}
                        </span>
                      </td>
                      <td className="c-q">
                        <span>Q{q.number} · {q.text}</span>
                      </td>
                      <td className="c-sub">{q.subject}</td>
                      <td className="c-meta">{q.confidence ? CONFIDENCE_LABEL[q.confidence] : '—'}</td>
                      <td className="c-meta">{clock(q.seconds)}</td>
                      <td className="c-meta">{changes || '—'}</td>
                      <td className={`c-marks ${q.marks > 0 ? 'ok' : q.marks < 0 ? 'bad' : ''}`}>{signed(q.marks)}</td>
                      <td className="c-open">
                        <button type="button" className="u-link" aria-expanded={open === q.id} onClick={() => setOpen(open === q.id ? null : q.id)}>
                          {open === q.id ? 'Hide' : 'Solution'}
                        </button>
                      </td>
                    </tr>
                    {open === q.id && (
                      <tr className="rp-open">
                        <td colSpan={8}><Solution q={q} /></td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
