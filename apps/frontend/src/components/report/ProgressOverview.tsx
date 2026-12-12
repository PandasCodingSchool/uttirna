import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, CalendarRange, ChevronRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { type AttemptHistoryItem } from '../../services/examService';
import type { PsychometricReport } from '../../types/exam';
import { PsychometricReportView } from '../student/PsychometricReportView';
import { guardedFetch } from '../../utils/apiGuard';
import { cleanExamTitle } from '../../utils/formatEnum';
import { UpgradeButton, LockedCard } from './bits';
import { num } from './reportData';

interface TrendTest {
  attempt_id: number;
  date: string;
  seconds_per_question: number | null;
  negative_marks: number;
  accuracy: number | null;
}

const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

type Range = 'recent' | 'quarter' | 'all';

function TrendCard({
  title,
  note,
  data,
  field,
  color,
  unit,
}: {
  title: string;
  note: string;
  data: any[];
  field: string;
  color: string;
  unit: string;
}) {
  return (
    <section className="u-card rp-trend">
      <h3 className="rp-h">{title}</h3>
      <div className="u-muted">{note}</div>
      <ResponsiveContainer width="100%" height={130}>
        <LineChart data={data} margin={{ top: 12, right: 8, bottom: 0, left: 8 }}>
          {/* Keyed by position: two tests on one day share a date label, which would merge their points */}
          <XAxis
            dataKey="idx"
            tickFormatter={(i: number) => data[i]?.label || ''}
            tick={{ fontSize: 11, fill: '#5B6E7B' }}
            tickLine={false}
            axisLine={{ stroke: '#DCE5EA' }}
            interval="preserveStartEnd"
          />
          <YAxis hide domain={['auto', 'auto']} />
          <Tooltip
            labelFormatter={(i: unknown) => data[Number(i)]?.label}
            formatter={(v: unknown) => [`${v}${unit}`, title]}
          />
          <Line
            type="monotone"
            dataKey={field}
            stroke={color}
            strokeWidth={2.5}
            dot={{ r: 3, fill: color }}
            connectNulls
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </section>
  );
}

/** First to latest value in the range, in plain words. */
function change(values: (number | null)[], describe: (diff: number) => string): string {
  const seen = values.filter((v): v is number => v !== null);
  if (seen.length < 2) return 'Take another test to see a trend';
  const diff = Math.round((seen[seen.length - 1] - seen[0]) * 100) / 100;
  return diff === 0 ? 'No change over these tests' : describe(diff);
}

function Trends() {
  const [tests, setTests] = useState<TrendTest[] | null>(null);
  const [range, setRange] = useState<Range>('recent');

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    guardedFetch('/api/v1/analytics/trends/speed-negative?limit=50', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setTests(d?.tests || []))
      .catch(() => setTests([]));
  }, []);

  if (!tests || tests.length < 2) return null;

  const since = Date.now() - 90 * 24 * 3600 * 1000;
  const shown =
    range === 'recent'
      ? tests.slice(-8)
      : range === 'quarter'
        ? tests.filter((t) => new Date(t.date).getTime() >= since)
        : tests;
  const data = shown.map((t, idx) => ({
    idx,
    label: shortDate(t.date),
    accuracy: t.accuracy === null ? null : Math.round(t.accuracy),
    speed: t.seconds_per_question === null ? null : Math.round(t.seconds_per_question),
    lost: t.negative_marks,
  }));

  return (
    <>
      <div className="rp-chips" role="group" aria-label="Which tests">
        {(
          [
            ['recent', 'Last 8 tests'],
            ['quarter', 'Last 3 months'],
            ['all', 'All'],
          ] as [Range, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className="u-chip"
            aria-pressed={range === key}
            onClick={() => setRange(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="rp-trends">
        <TrendCard
          title="Accuracy"
          note={change(
            data.map((d) => d.accuracy),
            (v) => `${v > 0 ? '+' : '−'}${Math.abs(v)} points in ${data.length} tests`,
          )}
          data={data}
          field="accuracy"
          color="#1F7F77"
          unit="%"
        />
        <TrendCard
          title="Speed"
          note={change(
            data.map((d) => d.speed),
            (v) => `${Math.abs(v)}s ${v < 0 ? 'faster' : 'slower'} per question`,
          )}
          data={data}
          field="speed"
          color="#B07A12"
          unit="s per question"
        />
        <TrendCard
          title="Marks lost to wrong answers"
          note={change(
            data.map((d) => d.lost),
            (v) => `${Math.abs(v)} ${v < 0 ? 'fewer' : 'more'} per test`,
          )}
          data={data}
          field="lost"
          color="#B3261E"
          unit=" marks"
        />
      </div>
    </>
  );
}

function ReportLinks() {
  const month = new Date().toLocaleDateString('en-IN', { month: 'long' });
  const rows = [
    {
      to: '/reports/weekly',
      Icon: CalendarDays,
      title: 'Weekly report',
      sub: 'Study time, questions and what to focus on next',
    },
    {
      to: '/reports/monthly',
      Icon: CalendarRange,
      title: `Monthly report · ${month}`,
      sub: 'Readiness, projected rank and hours by subject',
    },
  ];
  return (
    <section className="u-card">
      <h3 className="rp-h">Reports</h3>
      {rows.map(({ to, Icon, title, sub }) => (
        <Link key={to} to={to} className="rp-row">
          <span className="rp-tile teal">
            <Icon size={17} />
          </span>
          <span className="rp-grow">
            <strong>{title}</strong>
            <small>{sub}</small>
          </span>
          <ChevronRight size={17} className="rp-chev" />
        </Link>
      ))}
    </section>
  );
}

interface Props {
  attempts: AttemptHistoryItem[];
  report: PsychometricReport | null;
  locked: boolean;
  onOpen: (attemptId: number | string) => void;
}

/** Progress across every test: trends, the list of completed tests, and the periodic reports. */
export function ProgressOverview({ attempts, report, locked, onOpen }: Props) {
  const [count, setCount] = useState(8);
  const [detail, setDetail] = useState(false);

  const attemptLabel = (a: AttemptHistoryItem) => {
    const same = attempts.filter((x) => String(x.exam_id) === String(a.exam_id));
    if (same.length < 2) return null;
    return `Attempt ${same.length - same.findIndex((x) => x.attempt_id === a.attempt_id)}`;
  };

  return (
    <div className="rp">
      <div className="u-seg rp-switch" role="group" aria-label="Progress views">
        <button type="button" aria-pressed="true">
          Tests
        </button>
        <Link to="/study-planner?tab=progress">Study time</Link>
        <Link to="/reports/weekly">Reports</Link>
      </div>

      {locked ? (
        <div className="rp-col">
          <LockedCard
            title="Your trends across tests"
            text="Accuracy, speed and marks lost, test by test, plus subject analysis"
          />
          <UpgradeButton />
        </div>
      ) : (
        <Trends />
      )}

      <div className="rp-grid">
        <section className="u-card rp-tests">
          <div className="rp-cardhead">
            <h3 className="rp-h">Recent tests</h3>
            <span className="u-muted">{attempts.length} completed</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Test</th>
                <th>Date</th>
                <th>Score</th>
                <th aria-label="Report" />
              </tr>
            </thead>
            <tbody>
              {attempts.slice(0, count).map((a) => (
                <tr key={a.attempt_id}>
                  <td className="c-name">
                    <strong>{cleanExamTitle(a.exam_name)}</strong>
                    {attemptLabel(a) && <small>{attemptLabel(a)}</small>}
                  </td>
                  <td className="c-date">{shortDate(a.submitted_at || a.started_at)}</td>
                  <td className="c-score">
                    {num(a.total_score || 0)} <span>/ {num(a.max_possible_score || 0)}</span>
                  </td>
                  <td className="c-open">
                    <button type="button" className="u-link" onClick={() => onOpen(a.attempt_id)}>
                      Report
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {count < attempts.length && (
            <button
              type="button"
              className="u-btn u-btn-block"
              onClick={() => setCount(count + 10)}
            >
              Show more
            </button>
          )}
        </section>
        <div className="rp-col">
          <ReportLinks />
        </div>
      </div>

      {report && !locked && (
        <div className="rp-col">
          <button
            type="button"
            className="u-btn rp-detailbtn"
            aria-expanded={detail}
            onClick={() => setDetail(!detail)}
          >
            {detail ? 'Hide full analysis' : 'Show full analysis across all tests'}
          </button>
          {detail && <PsychometricReportView report={report} />}
        </div>
      )}
    </div>
  );
}
