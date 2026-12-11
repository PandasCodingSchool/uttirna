import { useState } from 'react';
import { Check, X, Minus, ChevronRight, Repeat2, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { practiceUrl, useQuestionBank } from '../practice/data';
import { ScoreBar, LockedCard, UpgradeButton } from './bits';
import { type ReportQuestion, scorecard, groupScore, readTasks, num, signed } from './reportData';

/** Stepped line from 0 to full marks: filled up to the score, dotted for the rest, with the cut-off marked. */
function ScoreStairs({ score, max, cutoff, cutoffLabel }: { score: number; max: number; cutoff?: number; cutoffLabel: string }) {
  const W = 600;
  const H = 96;
  const STEPS = 10;
  const frac = (v: number) => Math.max(0, Math.min(1, max ? v / max : 0));
  const y = (i: number) => H - 8 - (i / STEPS) * (H - 24);
  let d = `M0 ${y(0)}`;
  for (let i = 0; i < STEPS; i++) d += ` H${((i + 1) * W) / STEPS} V${y(i + 1)}`;
  const at = frac(score) * W;
  const dotY = y(Math.min(STEPS, Math.floor(frac(score) * STEPS)));
  return (
    <svg className="rp-stairs" viewBox={`0 -4 ${W} ${H + 8}`} role="img" aria-label={`Score ${num(score)} of ${num(max)}`}>
      <defs>
        <clipPath id="rp-done"><rect x="0" y="-4" width={at} height={H + 8} /></clipPath>
        <clipPath id="rp-rest"><rect x={at} y="-4" width={W - at} height={H + 8} /></clipPath>
      </defs>
      <path d={d} clipPath="url(#rp-done)" fill="none" stroke="#1F7F77" strokeWidth="4" />
      <path d={d} clipPath="url(#rp-rest)" fill="none" stroke="#9FB0BC" strokeWidth="3" strokeDasharray="3 6" />
      {cutoff !== undefined && cutoff > 0 && cutoff <= max && (
        <>
          <line x1={frac(cutoff) * W} x2={frac(cutoff) * W} y1="6" y2={H} stroke="#B07A12" strokeWidth="2" strokeDasharray="5 4" />
          <text
            x={frac(cutoff) * W + (frac(cutoff) > 0.7 ? -8 : 8)}
            textAnchor={frac(cutoff) > 0.7 ? 'end' : 'start'}
            y="14"
            fontSize="13"
            fill="#7A4F00"
          >
            {cutoffLabel} {num(cutoff)}
          </text>
        </>
      )}
      <circle cx={at} cy={dotY} r="8" fill="#F2B84B" stroke="#fff" strokeWidth="3" />
    </svg>
  );
}

interface Props {
  report: any;
  questions: ReportQuestion[];
  examName: string;
  locked: boolean;
  onReviewMistakes: () => void;
  onSeeAll: () => void;
  onTopics: () => void;
  onPlan: () => void;
}

/** Topics the student got wrong, with how often each has been asked in past papers. */
function SameTheme({ questions }: { questions: ReportQuestion[] }) {
  const { questions: bank } = useQuestionBank('');
  const missed = [...new Set(questions.filter((q) => !q.correct).map((q) => q.topic))];
  const rows = missed
    .map((topic) => {
      const asked = (bank || []).filter((b) => b.topic === topic && b.year);
      return { topic, count: asked.length, years: new Set(asked.map((a) => a.year)).size };
    })
    .filter((r) => r.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);
  if (!rows.length) return null;
  return (
    <section className="u-card">
      <h3 className="rp-h">Same theme in other years</h3>
      {rows.map((r) => (
        <Link key={r.topic} className="rp-row" to={practiceUrl({ topic: r.topic })}>
          <span className="rp-tile teal"><Repeat2 size={17} /></span>
          <span className="rp-grow">
            <strong>{r.topic}</strong>
            <small>
              {r.count} PYQ{r.count === 1 ? '' : 's'} from {r.years} year{r.years === 1 ? '' : 's'}
            </small>
          </span>
          <ChevronRight size={17} className="rp-chev" />
        </Link>
      ))}
    </section>
  );
}

export function SummaryTab({ report, questions, examName, locked, onReviewMistakes, onSeeAll, onTopics, onPlan }: Props) {
  const [shared, setShared] = useState('');
  const card = scorecard(report);
  const summary = card.score_summary || {};
  const attempt = report?.metadata?.exam_attempt || {};
  const score = Number(summary.total_score ?? attempt.total_score ?? attempt.total_score_awarded) || 0;
  const max = Number(summary.max_score ?? attempt.max_possible_score) || 0;
  const right = summary.correct_count ?? questions.filter((q) => q.correct).length;
  const wrong = summary.incorrect_count ?? questions.filter((q) => q.attempted && !q.correct).length;
  const skipped = summary.unattempted_count ?? questions.filter((q) => !q.attempted).length;
  const lost = questions.filter((q) => q.marks < 0).reduce((s, q) => s + q.marks, 0);

  const bench = card.upsc_prelims_benchmark || {};
  const cutoff = Number(bench.expected_cutoff_marks) || undefined;
  const cutoffLabel = bench.is_practice_mode ? 'Benchmark' : 'Cut-off';
  const margin = cutoff !== undefined ? score - cutoff : undefined;
  const percentile = card.irt_3pl?.percentile_rank;
  const readiness = card.icrs?.icrs_score;

  const subjects = groupScore(questions, (q) => q.subject);
  const topics = groupScore(questions, (q) => q.topic);
  const strong = topics.filter((t) => t.pct >= 70).slice(0, 2).map((t) => t.name);
  const weak = [...topics].reverse().filter((t) => t.pct < 50).slice(0, 2).map((t) => t.name);

  const tasks = readTasks(report);
  const calibration = card.confidence_calibration?.by_level || {};
  const sureLevels = [
    ['SURE', 'Sure'],
    ['FIFTY_FIFTY', '50-50'],
    ['GUESS', 'Guess'],
  ].filter(([key]) => calibration[key]?.answered);
  const switches = card.switch_regret || {};
  const revisited = questions.filter((q) => q.revisited).length;

  const share = async () => {
    const text = `I scored ${num(score)} / ${num(max)} in ${examName} on Uttirna.`;
    try {
      if (navigator.share) await navigator.share({ title: 'My test report', text });
      else {
        await navigator.clipboard.writeText(text);
        setShared('Score copied');
      }
    } catch {
      // Closing the share sheet is not an error
    }
  };

  return (
    <div className="rp-grid">
      <div className="rp-col">
        <section className="u-card">
          <div className="rp-scorehead">
            <div>
              <div className="u-muted">Score with negative marking</div>
              <div className="rp-score">
                {num(score)} <span>/ {num(max)}</span>
              </div>
            </div>
            {!locked && margin !== undefined && (
              <div className="rp-margin">
                <strong>
                  {margin >= 0 ? `${signed(margin)} above` : `${num(Math.abs(margin))} below`} {cutoffLabel.toLowerCase()}
                </strong>
                <small>
                  {cutoffLabel} {num(cutoff!)}
                  {percentile !== undefined && ` · est. percentile ${Math.round(percentile)}`}
                </small>
              </div>
            )}
          </div>
          <ScoreStairs score={score} max={max} cutoff={locked ? undefined : cutoff} cutoffLabel={cutoffLabel} />
          <div className="rp-counts">
            <div><Check size={16} color="#1E7A4C" /> Right <strong>{right}</strong></div>
            <div><X size={16} color="#B3261E" /> Wrong <strong>{wrong}</strong>{lost < 0 && <em>{signed(lost)}</em>}</div>
            <div><Minus size={16} color="#5B6E7B" /> Skipped <strong>{skipped}</strong></div>
          </div>
        </section>

        {!locked && tasks.length > 0 && (
          <section className="u-card">
            <div className="rp-cardhead">
              <h3 className="rp-h">Act on these first</h3>
              <button type="button" className="u-link" onClick={onPlan}>
                {Math.min(3, tasks.length)} of {tasks.length} →
              </button>
            </div>
            {tasks.slice(0, 3).map((t, i) => (
              <button type="button" key={t.task_id || t.title} className="rp-row" onClick={onPlan}>
                <span className="rp-tile amber">{i + 1}</span>
                <span className="rp-grow">
                  <strong>{t.title}</strong>
                  {t.reasoning && <small>{t.reasoning}</small>}
                </span>
                <ChevronRight size={17} className="rp-chev" />
              </button>
            ))}
          </section>
        )}

        {!locked && <SameTheme questions={questions} />}

        <div className="rp-actions">
          {locked ? (
            <>
              <button type="button" className="u-btn u-btn-primary" onClick={onSeeAll}>
                See all {questions.length} solutions
              </button>
              {wrong > 0 && (
                <button type="button" className="u-btn" onClick={onReviewMistakes}>
                  Review {wrong} mistake{wrong === 1 ? '' : 's'}
                </button>
              )}
            </>
          ) : (
            <>
              {wrong > 0 && (
                <button type="button" className="u-btn u-btn-primary" onClick={onReviewMistakes}>
                  Review {wrong} mistake{wrong === 1 ? '' : 's'}
                </button>
              )}
              <button type="button" className="u-btn" onClick={onSeeAll}>
                See all solutions
              </button>
            </>
          )}
          <button type="button" className="u-link rp-share" onClick={share}>
            <Share2 size={15} /> {shared || 'Share score'}
          </button>
        </div>
      </div>

      <div className="rp-col">
        {locked ? (
          <>
            <LockedCard title="Topic and subject analysis" text="See which topics cost you marks" />
            <LockedCard title="Guessing and answer changes" text="Whether your guesses and second thoughts pay off" />
            <LockedCard title="Readiness and percentile" text="How ready you are and where you stand" />
            <UpgradeButton />
          </>
        ) : (
          <>
            {readiness !== undefined && (
              <section className="u-card">
                <h3 className="rp-h">Readiness</h3>
                <div className="rp-big">
                  {Math.round(readiness)}% <span>{card.icrs?.readiness_label}</span>
                </div>
                <div className="u-bar"><span style={{ width: `${Math.round(readiness)}%` }} /></div>
                {strong.length > 0 && <p className="rp-note"><b>Strong:</b> {strong.join(', ')}</p>}
                {weak.length > 0 && <p className="rp-note"><b>Work on:</b> {weak.join(', ')}</p>}
              </section>
            )}
            {subjects.length > 0 && (
              <section className="u-card">
                <div className="rp-cardhead">
                  <h3 className="rp-h">By subject</h3>
                  <button type="button" className="u-link" onClick={onTopics}>All topics →</button>
                </div>
                {subjects.map((s) => (
                  <ScoreBar key={s.name} name={s.name} value={`${s.right}/${s.total}`} pct={s.pct} />
                ))}
              </section>
            )}
            {(sureLevels.length > 0 || switches.total_switches > 0 || revisited > 0) && (
              <section className="u-card">
                <div className="rp-cardhead">
                  <h3 className="rp-h">Guessing &amp; risk</h3>
                  <span className="u-muted">net marks</span>
                </div>
                {sureLevels.map(([key, label]) => {
                  const level = calibration[key];
                  return (
                    <div key={key} className="rp-line">
                      <span>
                        <strong>{label}</strong>
                        <small>{level.correct} right · {level.wrong} wrong</small>
                      </span>
                      <b className={level.net_marks < 0 ? 'bad' : 'ok'}>{signed(level.net_marks)}</b>
                    </div>
                  );
                })}
                <dl className="rp-facts">
                  <div><dt>Answer changes that helped</dt><dd>{switches.positive_switches ?? 0}</dd></div>
                  <div><dt>Answer changes that hurt</dt><dd>{switches.negative_regret_switches ?? 0}</dd></div>
                  <div><dt>Questions you came back to</dt><dd>{revisited}</dd></div>
                </dl>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
