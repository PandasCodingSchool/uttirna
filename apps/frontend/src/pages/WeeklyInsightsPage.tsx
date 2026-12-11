import { useEffect, useState, useCallback, Suspense, lazy } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Target } from 'lucide-react';
import { StudentLayout } from '../components/student/StudentLayout';
import {
  fetchWeeklyInsights,
  fetchWeeklySchedule,
  type WeeklyInsightsResponse,
  type WeeklyDayData,
} from '../services/studyPlannerService';
import { Spinner } from '../components/common/Spinner';
import { Breadcrumb } from '../components/report/bits';
import './report.css';

// Code-split auxiliary testimonial component so it doesn't block weekly insights bundle/rendering
const StudentTestimonialForm = lazy(() =>
  import('../components/student/StudentTestimonialForm').then((m) => ({
    default: m.StudentTestimonialForm,
  }))
);

const hours = (minutes: number) => {
  const m = Math.round(minutes);
  return m < 60 ? `${m} m` : `${Math.floor(m / 60)} h ${m % 60} m`;
};

function weekTitle(start: string, end: string): string {
  const a = new Date(`${start}T00:00:00`);
  const b = new Date(`${end}T00:00:00`);
  const month = (d: Date) => d.toLocaleDateString('en-IN', { month: 'short' });
  return a.getMonth() === b.getMonth()
    ? `Week of ${a.getDate()}–${b.getDate()} ${month(b)}`
    : `Week of ${a.getDate()} ${month(a)} – ${b.getDate()} ${month(b)}`;
}

function weekBefore(start: string): string {
  const d = new Date(`${start}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 7);
  return d.toISOString().slice(0, 10);
}

export function WeeklyInsightsPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<WeeklyInsightsResponse | null>(null);
  const [days, setDays] = useState<WeeklyDayData[]>([]);
  const [lastAccuracy, setLastAccuracy] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadInsights = useCallback(async (signal?: AbortSignal, forceRefresh = false) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetchWeeklyInsights(undefined, { signal, forceRefresh });
      if (signal?.aborted) return;
      setData(res);
      // The daily chart and last week's comparison are extras: the report still shows without them
      fetchWeeklySchedule(res.start_date)
        .then((s) => !signal?.aborted && setDays(s.days))
        .catch(() => {});
      fetchWeeklyInsights(weekBefore(res.start_date), { signal })
        .then((p) => !signal?.aborted && setLastAccuracy(p.avg_accuracy))
        .catch(() => {});
    } catch (err: any) {
      if (err?.name === 'AbortError' || signal?.aborted) return;
      console.warn('Failed to load weekly insights:', err);
      if (err?.status === 401 || err?.status === 403) {
        setError('Your session has expired. Please refresh or sign in again.');
      } else if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setError('No internet connection. Please check your network and retry.');
      } else {
        setError('Unable to load weekly performance report. Please try again.');
      }
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadInsights(controller.signal);
    return () => controller.abort();
  }, [loadInsights]);

  const planned = days.reduce((s, d) => s + d.allocated_minutes, 0);
  const longest = Math.max(60, ...days.map((d) => d.logged_minutes));
  const delta = data?.avg_accuracy != null && lastAccuracy != null ? data.avg_accuracy - lastAccuracy : null;

  return (
    <StudentLayout pageTitle="Progress">
      <div className="rp">
        <header>
          <Breadcrumb items={[{ label: 'Progress', onClick: () => navigate('/analytics') }, { label: 'Reports' }]} />
          <h2 className="u-page-title">{data ? weekTitle(data.start_date, data.end_date) : 'This week'}</h2>
          <p className="u-page-sub">Weekly report</p>
        </header>

        {isLoading ? (
          <Spinner size={32} label="Preparing your weekly report…" />
        ) : error ? (
          <div className="u-error" role="alert">
            {error}{' '}
            <button type="button" className="u-link" onClick={() => loadInsights(undefined, true)}>Try again</button>
          </div>
        ) : data ? (
          <>
            <div className="rp-grid">
              <div className="rp-col">
                <div className="rp-stats">
                  <div className="u-card">
                    <strong>{hours(data.total_logged_hours * 60)}</strong>
                    <span>{planned > 0 ? `studied of ${hours(planned)} planned` : 'studied'}</span>
                  </div>
                  <div className="u-card">
                    <strong>{data.total_questions_solved}</strong>
                    <span>questions answered</span>
                  </div>
                  <div className="u-card">
                    <strong>{data.avg_accuracy != null ? `${data.avg_accuracy}%` : '—'}</strong>
                    <span>
                      accuracy
                      {delta !== null && delta !== 0 && (
                        <em className={delta > 0 ? 'ok' : 'bad'}> {delta > 0 ? '+' : '−'}{Math.abs(Math.round(delta))}</em>
                      )}
                    </span>
                  </div>
                </div>

                <section className="u-card">
                  <h3 className="rp-h">Highlights</h3>
                  <ul className="rp-bullets">
                    {data.highlights.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="rp-note">
                    {[
                      `Active on ${data.active_days_count} of 7 days`,
                      data.total_tasks > 0 && `${data.completed_tasks} of ${data.total_tasks} tasks done (${data.completion_rate}%)`,
                      data.top_subject && `Most time on ${data.top_subject}`,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </section>

                {days.length > 0 && (
                  <section className="u-card">
                    <h3 className="rp-h">Hours per day</h3>
                    <div className="rp-hist week">
                      {days.map((d) => (
                        <div key={d.date}>
                          <span className="n">{d.logged_minutes ? hours(d.logged_minutes) : ''}</span>
                          <span className="bar" style={{ height: `${(d.logged_minutes / longest) * 90}px` }} />
                          <small>{d.day_name.slice(0, 3)}</small>
                        </div>
                      ))}
                    </div>
                    {data.total_logged_hours === 0 && <p className="rp-note">No study time logged this week yet.</p>}
                  </section>
                )}
              </div>

              <div className="rp-col">
                <section className="u-card">
                  <h3 className="rp-h">Focus next week</h3>
                  {data.focus_next_week.map((item) => (
                    <div key={item} className="rp-row static">
                      <span className="rp-tile amber"><Target size={17} /></span>
                      <span className="rp-grow">{item}</span>
                    </div>
                  ))}
                  <Link to="/study-planner" className="u-btn u-btn-block">Open my plan</Link>
                </section>
              </div>
            </div>

            <Suspense fallback={null}>
              <StudentTestimonialForm />
            </Suspense>
          </>
        ) : null}
      </div>
    </StudentLayout>
  );
}
