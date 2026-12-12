import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { StudentLayout } from '../components/student/StudentLayout';
import { fetchMonthlyBenchmark, type MonthlyBenchmarkResponse } from '../services/analyticsService';
import { fetchStudyActivities } from '../services/studyPlannerService';
import { formatEnum } from '../utils/formatEnum';
import { Breadcrumb, ScoreBar } from '../components/report/bits';
import './report.css';

/** Hours studied per subject in the current calendar month, most first. */
function useMonthHours(): [string, number][] {
  const [hours, setHours] = useState<[string, number][]>([]);
  useEffect(() => {
    fetchStudyActivities()
      .then((list) => {
        const now = new Date();
        const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        const bySubject = new Map<string, number>();
        list
          .filter((a) => a.date?.startsWith(month))
          .forEach((a) =>
            bySubject.set(a.subject, (bySubject.get(a.subject) || 0) + a.duration_minutes / 60),
          );
        setHours([...bySubject].sort((a, b) => b[1] - a[1]));
      })
      .catch(() => setHours([]));
  }, []);
  return hours;
}

export function MonthlyReportPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<MonthlyBenchmarkResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const subjectHours = useMonthHours();

  const load = useCallback(async (signal?: AbortSignal, forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('access_token');
      const res = await fetchMonthlyBenchmark(token || undefined, { signal, forceRefresh });
      if (!signal?.aborted) setData(res);
    } catch (err: any) {
      if (err?.name === 'AbortError' || signal?.aborted) return;
      console.error(err);
      setError('Could not load your monthly report. Please try again.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const curve = data?.monthly_growth_curve || [];
  const thisMonthTests = curve.length ? curve[curve.length - 1].tests : 0;
  const readiness = data?.readiness_index;
  const mostHours = Math.max(1, ...subjectHours.map(([, h]) => h));

  return (
    <StudentLayout pageTitle="Progress">
      <div className="rp">
        <header className="rp-headrow">
          <div>
            <Breadcrumb
              items={[
                { label: 'Progress', onClick: () => navigate('/analytics') },
                { label: 'Reports' },
              ]}
            />
            <h2 className="u-page-title">{data?.period || 'This month'}</h2>
            <p className="u-page-sub">Monthly report</p>
          </div>
          <button
            type="button"
            className="u-btn"
            onClick={() => load(undefined, true)}
            disabled={loading}
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
        </header>

        {error && (
          <div className="u-error" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <div className="u-skel" style={{ height: 220 }} />
        ) : data ? (
          <div className="rp-grid">
            <div className="rp-col">
              <section className="u-card">
                <h3 className="rp-h">Exam readiness</h3>
                {readiness != null ? (
                  <>
                    <div className="rp-score">{Math.round(readiness)}%</div>
                    <div className="u-bar">
                      <span style={{ width: `${readiness}%` }} />
                    </div>
                    <p className="rp-note">{data.readiness_status}</p>
                  </>
                ) : (
                  <p className="u-muted">Take a test this month to see how ready you are.</p>
                )}
                <div className="rp-triple">
                  <div>
                    <strong>
                      {data.overall_percentile != null ? data.overall_percentile : '—'}
                    </strong>
                    <span>est. percentile</span>
                    {data.percentile_delta != null && (
                      <span>
                        {data.percentile_delta >= 0 ? 'up' : 'down'}{' '}
                        {Math.abs(data.percentile_delta)} from last month
                      </span>
                    )}
                  </div>
                  <div>
                    <strong>
                      {data.predicted_rank
                        ? `#${data.predicted_rank.toLocaleString('en-IN')}`
                        : '—'}
                    </strong>
                    <span>projected rank*</span>
                    {data.top_percentage != null && <span>top {data.top_percentage}%</span>}
                  </div>
                  <div>
                    <strong>{thisMonthTests}</strong>
                    <span>test{thisMonthTests === 1 ? '' : 's'} this month</span>
                  </div>
                </div>
                <p className="u-muted">
                  *Projected from UPSC cut-off trends. It is an estimate, not an official rank.
                </p>
              </section>

              {curve.some((p) => p.readiness_index != null) && (
                <section className="u-card">
                  <h3 className="rp-h">Readiness by month</h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={curve} margin={{ top: 10, right: 16, bottom: 0, left: 16 }}>
                      <XAxis
                        dataKey="month"
                        tick={{ fontSize: 11, fill: '#5B6E7B' }}
                        tickLine={false}
                        axisLine={{ stroke: '#DCE5EA' }}
                      />
                      <YAxis hide domain={[0, 100]} />
                      <Tooltip formatter={(v: unknown) => [`${v}%`, 'Readiness']} />
                      <Line
                        type="monotone"
                        dataKey="readiness_index"
                        stroke="#1F7F77"
                        strokeWidth={2.5}
                        dot={{ r: 4, fill: '#1F7F77' }}
                        connectNulls
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </section>
              )}
            </div>

            <div className="rp-col">
              <section className="u-card">
                <h3 className="rp-h">Hours by subject</h3>
                {subjectHours.length ? (
                  subjectHours.map(([subject, h]) => (
                    <ScoreBar
                      key={subject}
                      name={formatEnum(subject)}
                      value={`${Math.round(h * 10) / 10} h`}
                      pct={(h / mostHours) * 100}
                      plain
                    />
                  ))
                ) : (
                  <p className="u-muted">No study time logged this month yet.</p>
                )}
              </section>
              {data.subject_benchmark.length > 0 && (
                <section className="u-card">
                  <h3 className="rp-h">Accuracy by subject</h3>
                  {data.subject_benchmark.map((s) => (
                    <div key={s.subject}>
                      <ScoreBar
                        name={formatEnum(s.subject)}
                        value={`${Math.round(s.user_accuracy)}%`}
                        pct={s.user_accuracy}
                      />
                      <p className="u-muted rp-avg">
                        {s.national_avg_accuracy != null
                          ? `Uttirna average ${Math.round(s.national_avg_accuracy)}%`
                          : 'Not enough data for an average yet'}
                      </p>
                    </div>
                  ))}
                </section>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </StudentLayout>
  );
}
