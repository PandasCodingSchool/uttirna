import { Link } from 'react-router-dom';
import { practiceUrl } from '../practice/data';
import { ScoreBar } from './bits';
import { type ReportQuestion, groupScore, clock } from './reportData';

const BINS = [30, 60, 90, 120, 180, 300];

export function TopicsTab({ questions }: { questions: ReportQuestion[] }) {
  const subjects = groupScore(questions, (q) => q.subject);
  const weakest = subjects[subjects.length - 1];
  const weakTopics = weakest ? groupScore(questions.filter((q) => q.subject === weakest.name), (q) => q.topic) : [];
  const types = groupScore(questions, (q) => q.type);
  const levels = ['EASY', 'MEDIUM', 'HARD'];

  // Skipped questions with no time on them would drag the average down
  const timed = questions.filter((q) => q.seconds > 0);
  const average = timed.length ? timed.reduce((s, q) => s + q.seconds, 0) / timed.length : 0;
  const bins = [...BINS, Infinity].map((upper, i) => {
    const lower = i === 0 ? 0 : BINS[i - 1];
    return {
      label: upper === Infinity ? `${clock(lower)}+` : clock(upper),
      slow: lower >= 120,
      count: timed.filter((q) => q.seconds > lower && q.seconds <= upper).length,
    };
  });
  const tallest = Math.max(1, ...bins.map((b) => b.count));
  const slowOnes = timed.filter((q) => q.seconds > 120);
  const slowWrong = slowOnes.filter((q) => !q.correct).length;

  return (
    <div className="rp-grid even">
      <div className="rp-col">
        <section className="u-card">
          <h3 className="rp-h">By subject</h3>
          {subjects.map((s) => <ScoreBar key={s.name} name={s.name} value={`${s.right}/${s.total}`} pct={s.pct} />)}
        </section>
        <section className="u-card">
          <h3 className="rp-h">By difficulty</h3>
          <DifficultyBars questions={questions} levels={levels} />
        </section>
        {types.length > 0 && (
          <section className="u-card">
            <h3 className="rp-h">By question type</h3>
            {types.map((t) => <ScoreBar key={t.name} name={t.name} value={`${t.right}/${t.total}`} pct={t.pct} />)}
          </section>
        )}
      </div>
      <div className="rp-col">
        {weakest && (
          <section className="u-card">
            <h3 className="rp-h">{weakest.name}, by topic</h3>
            {weakTopics.map((t) => <ScoreBar key={t.name} name={t.name} value={`${t.right}/${t.total}`} pct={t.pct} />)}
            <Link className="u-btn u-btn-block" to={practiceUrl({ subject: weakest.name })}>
              Practise {weakest.name}
            </Link>
          </section>
        )}
        {timed.length > 0 && (
          <section className="u-card">
            <div className="rp-cardhead">
              <h3 className="rp-h">Time per question</h3>
              <span className="u-muted">avg {clock(average)}</span>
            </div>
            <div className="rp-hist">
              {bins.map((b) => (
                <div key={b.label}>
                  <span className="n">{b.count || ''}</span>
                  <span className={`bar${b.slow ? ' slow' : ''}`} style={{ height: `${(b.count / tallest) * 90}px` }} />
                  <small>{b.label}</small>
                </div>
              ))}
            </div>
            <p className="rp-note">
              {slowOnes.length
                ? `${slowOnes.length} question${slowOnes.length === 1 ? '' : 's'} took over 2 minutes; ${slowWrong} of them didn't score.`
                : 'No question took you more than 2 minutes.'}
            </p>
          </section>
        )}
      </div>
    </div>
  );
}

function DifficultyBars({ questions, levels }: { questions: ReportQuestion[]; levels: string[] }) {
  return (
    <>
      {levels.map((level) => {
        const of = questions.filter((q) => q.difficulty === level);
        if (!of.length) return null;
        const right = of.filter((q) => q.correct).length;
        return (
          <ScoreBar key={level} name={level[0] + level.slice(1).toLowerCase()} value={`${right}/${of.length}`} pct={(right / of.length) * 100} />
        );
      })}
    </>
  );
}
