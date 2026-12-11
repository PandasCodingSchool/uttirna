import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { countBy, practiceUrl, useExamOptions, useQuestionBank } from './data';

const MAX_YEARS = 11;
const MAX_ROWS = 12;

export function FrequencyTab() {
  const examOptions = useExamOptions();
  const [exam, setExam] = useState('');
  const [by, setBy] = useState<'topic' | 'subject'>('topic');
  const { questions, failed } = useQuestionBank(exam);

  const dated = (questions ?? []).filter((q) => q.year);
  const years = [...new Set(dated.map((q) => q.year as number))].sort((a, b) => a - b).slice(-MAX_YEARS);
  const inRange = dated.filter((q) => years.includes(q.year as number));
  const rows = countBy(inRange, (q) => q[by]).slice(0, MAX_ROWS);
  const cell = (name: string, year: number) => inRange.filter((q) => q[by] === name && q.year === year).length;
  const peak = Math.max(1, ...rows.flatMap(([name]) => years.map((y) => cell(name, y))));
  const level = (n: number) => (n === 0 ? 0 : Math.min(4, Math.ceil((n / peak) * 4)));
  const top = rows[0];
  const topYears = top ? years.filter((y) => cell(top[0], y) > 0).length : 0;

  return (
    <>
      <div className="pr-toolbar">
        <div className="u-seg" style={{ width: 'min(320px, 100%)' }}>
          <button type="button" aria-pressed={by === 'topic'} onClick={() => setBy('topic')}>By topic</button>
          <button type="button" aria-pressed={by === 'subject'} onClick={() => setBy('subject')}>By subject</button>
        </div>
        <div style={{ width: 'min(280px, 100%)' }}>
          <label className="u-label" htmlFor="fq-exam">Exam</label>
          <select id="fq-exam" className="u-select" value={exam} onChange={(e) => setExam(e.target.value)}>
            <option value="">All exams</option>
            {examOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {failed && <div className="u-error" role="alert">Couldn’t load the analysis. Reload the page to try again.</div>}
      {!failed && !questions && <div className="u-skel" style={{ height: 260 }} />}
      {questions && !rows.length && <div className="u-card u-empty">No dated questions for this exam yet.</div>}

      {top && (
        <>
          <div className="pr-banner">
            <span>
              <Info size={16} style={{ verticalAlign: -3, marginRight: 8 }} />
              <strong>{top[0]}</strong> has the most questions: {top[1]}, appearing in {topYears} of {years.length} year{years.length === 1 ? '' : 's'}.
            </span>
            {by === 'subject' && <Link className="u-link" to={practiceUrl({ exam, subject: top[0] })}>Practise {top[1]} PYQs</Link>}
          </div>
          <div className="u-card pr-heat">
            <table>
              <thead>
                <tr>
                  <th>{by === 'topic' ? 'Topic' : 'Subject'}</th>
                  {years.map((y) => <th key={y}>{y}</th>)}
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([name, total]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    {years.map((y) => {
                      const n = cell(name, y);
                      return <td key={y}><span className={`heat heat-${level(n)}`}>{n}</span></td>;
                    })}
                    <td><strong>{total}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
