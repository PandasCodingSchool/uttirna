import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '@clerk/react';
import { Check, FileText, Flame, Plus } from 'lucide-react';
import { StudentLayout } from '../components/student/StudentLayout';
import { LogStudyModal } from '../components/student/LogStudyModal';
import { fetchCurrentUser, syncGuestSessionsOnAuth } from '../services/authService';
import { getExamAttemptStatus, listCandidateAttempts } from '../services/examService';
import { completeStudyTask, fetchWeeklySchedule, type StudyTaskItem } from '../services/studyPlannerService';
import { fetchLeaderboard, type LeaderboardResponse } from '../services/leaderboardService';
import { useRefreshUserOnFocus } from '../hooks/useRefreshUserOnFocus';
import { guardedFetch } from '../utils/apiGuard';
import { SUPERADMIN_APP_URL, isSuperAdmin } from '../utils/superAdminApp';
import './home.css';

interface RecentAttempt {
  id: string;
  examName: string;
  topicName?: string;
  accuracy: number;
  score: number;
  totalMarksPossible: number;
  createdAt: string;
}

interface Stats {
  totalExams: number;
  totalQuestionsAttempted: number;
  overallAccuracy: number;
  recentAttempts: RecentAttempt[];
}

interface Unfinished {
  examId: string;
  name: string;
  question: number;
  total: number;
  secondsLeft: number;
}

async function getJson<T>(url: string): Promise<T | null> {
  const token = localStorage.getItem('access_token');
  const res = await guardedFetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  return res.ok ? res.json() : null;
}

async function loadUnfinished(): Promise<Unfinished | null> {
  const [attempt] = await listCandidateAttempts({ status: 'IN_PROGRESS', limit: 1 });
  if (!attempt) return null;
  const status = await getExamAttemptStatus(attempt.attempt_id);
  return {
    examId: String(attempt.exam_id),
    name: attempt.exam_name,
    question: (status.current_question_index || 0) + 1,
    total: status.total_questions,
    secondsLeft: status.remaining_seconds,
  };
}

/** The student's state board; falls back to the national one until they set a state. */
async function loadLeaderboard(): Promise<LeaderboardResponse> {
  const state = await fetchLeaderboard({ scope: 'state', pageSize: 2 });
  return state.profile_incomplete.state || !state.me ? fetchLeaderboard({ scope: 'national', pageSize: 2 }) : state;
}

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};

const duration = (minutes: number) => (minutes >= 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes} min`);

export function DashboardPage() {
  const navigate = useNavigate();
  const { user: clerkUser } = useUser();
  const [user, setUser] = useState<any>(() => JSON.parse(localStorage.getItem('user') || '{}'));

  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [badgeCount, setBadgeCount] = useState<number | null>(null);
  const [board, setBoard] = useState<LeaderboardResponse | null>(null);
  const [unfinished, setUnfinished] = useState<Unfinished | null>(null);
  const [openIds, setOpenIds] = useState<string[]>([]);
  const [tasks, setTasks] = useState<StudyTaskItem[] | null>(null);
  const [revisionDue, setRevisionDue] = useState<number | null>(null);
  const [showLogModal, setShowLogModal] = useState(false);
  const [taskError, setTaskError] = useState<string | null>(null);

  useEffect(() => {
    if (isSuperAdmin(user)) {
      if (SUPERADMIN_APP_URL) window.location.replace(SUPERADMIN_APP_URL);
    } else if (user?.role === 'ADMIN') {
      navigate('/admin', { replace: true });
    } else if (user?.role === 'TEACHER') {
      navigate('/teacher', { replace: true });
    }
  }, [user, navigate]);

  const loadStats = useCallback(
    () =>
      getJson<Stats>('/api/v1/attempts/student-dashboard-stats')
        .then((s) => s?.totalExams !== undefined && setStats(s))
        .catch(() => undefined),
    [],
  );

  const loadTasks = useCallback(
    () =>
      fetchWeeklySchedule()
        .then((w) => setTasks(w.days.find((d) => d.is_today)?.tasks ?? []))
        .catch(() => setTasks([])),
    [],
  );

  // Each widget loads on its own, so one failing endpoint never blanks the page.
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      syncGuestSessionsOnAuth(token).catch(() => undefined);
      sessionStorage.removeItem('latest_synced_attempt_id');
    }
    fetchCurrentUser(token || undefined).then((u) => u && setUser(u)).catch(() => undefined);
    loadStats().finally(() => setLoading(false));
    loadTasks();
    loadUnfinished().then(setUnfinished).catch(() => setUnfinished(null));
    listCandidateAttempts({ status: 'IN_PROGRESS', limit: 50 })
      .then((list) => setOpenIds(list.map((a: any) => String(a.attempt_id ?? a.id))))
      .catch(() => undefined);
    loadLeaderboard().then(setBoard).catch(() => setBoard(null));
    getJson<{ unlocked?: unknown[] }>('/api/v1/study-plan/badges')
      .then((b) => b?.unlocked && setBadgeCount(b.unlocked.length))
      .catch(() => undefined);
    getJson<{ due_today: number }>('/api/v1/users/me/revision')
      .then((r) => r && setRevisionDue(r.due_today))
      .catch(() => undefined);
  }, [loadStats, loadTasks]);

  useRefreshUserOnFocus((fresh) => setUser((prev: any) => ({ ...prev, ...fresh })));

  const completeTask = async (task: StudyTaskItem) => {
    if (task.is_completed) return;
    setTaskError(null);
    try {
      await completeStudyTask(task.id);
      await loadTasks();
    } catch {
      setTaskError('Could not mark that task done. Try again.');
    }
  };

  const firstName = clerkUser?.firstName || user.full_name?.split(' ')[0] || 'Aspirant';
  const target = [user.target_exam, user.target_year].filter(Boolean).join(' · ');
  const isNew = !!stats && stats.totalExams === 0 && stats.totalQuestionsAttempted === 0;
  const done = tasks?.filter((t) => t.is_completed).length ?? 0;
  const minutes = tasks?.reduce((sum, t) => sum + (t.allocated_time_minutes || 0), 0) ?? 0;
  const nextTaskId = tasks?.find((t) => !t.is_completed)?.id;
  // Oldest first, so the line reads left to right
  // The stats feed also lists tests still in progress; those have no result yet
  const recent = (stats?.recentAttempts ?? []).filter((a) => !openIds.includes(String(a.id))).slice(0, 8);
  const trend = [...recent].reverse();

  return (
    <StudentLayout pageTitle="Home">
      <section className="home-hero">
        <div className="home-hero-text">
          <h1>{isNew ? `Welcome, ${firstName}` : `${greeting()}, ${firstName}`}</h1>
          <p>{target || 'Set your target exam in Settings'}</p>
          {isNew ? (
            <div className="home-row">
              <Link className="u-btn u-btn-primary" to="/study-planner">Open your planner</Link>
              <Link className="u-btn" to="/practice-exam">Try a warm-up</Link>
            </div>
          ) : (
            <div className="home-row">
              {user.current_streak > 0 && (
                <span className="home-pill amber"><Flame size={14} fill="currentColor" /> {user.current_streak}-day streak</span>
              )}
              <span className="home-pill">{(user.total_xp ?? 0).toLocaleString('en-IN')} XP · level {user.level ?? 1}</span>
              {board?.me && (
                <Link className="home-pill" to="/leaderboard">
                  {board.scope === 'state' ? 'State' : 'National'} #{board.me.rank.toLocaleString('en-IN')}
                </Link>
              )}
              {badgeCount !== null && <span className="home-pill">{badgeCount} badge{badgeCount === 1 ? '' : 's'}</span>}
            </div>
          )}
        </div>
        {!isNew && (
          <div className="home-stats">
            {[
              [stats?.totalQuestionsAttempted.toLocaleString('en-IN'), 'questions solved'],
              [stats ? `${Math.round(stats.overallAccuracy)}%` : undefined, 'accuracy'],
              [stats?.totalExams, 'tests completed'],
            ].map(([value, label]) => (
              <div key={label as string} className="home-stat">
                {loading ? <div className="u-skel" style={{ width: 60, height: 30 }} /> : <strong>{value ?? '—'}</strong>}
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="home-grid">
        <div className="home-col">
          {unfinished && (
            <section className="u-card home-resume">
              <span className="home-tile"><FileText size={20} /></span>
              <div style={{ flex: '1 1 220px', minWidth: 0 }}>
                <div className="u-muted" style={{ fontWeight: 700 }}>Unfinished test</div>
                <h2>{unfinished.name}</h2>
                <div className="u-muted">
                  Question {unfinished.question} of {unfinished.total}
                  {unfinished.secondsLeft > 0 && ` · ${Math.ceil(unfinished.secondsLeft / 60)} min left`}
                </div>
              </div>
              <Link className="u-btn u-btn-primary" to={`/exam/${unfinished.examId}`}>Resume test</Link>
            </section>
          )}

          <section className="u-card">
            <div className="home-head">
              <h2>Today’s plan</h2>
              {!!tasks?.length && <span className="u-muted">{done} of {tasks.length} done{minutes > 0 && ` · ${duration(minutes)}`}</span>}
            </div>
            {!!tasks?.length && (
              <div className="u-bar" style={{ margin: '12px 0 6px' }}><span style={{ width: `${(done / tasks.length) * 100}%` }} /></div>
            )}
            {taskError && <div className="u-error" role="alert">{taskError}</div>}
            {tasks === null && (
              <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
                <div className="u-skel" style={{ height: 40 }} />
                <div className="u-skel" style={{ height: 40 }} />
              </div>
            )}
            {tasks?.length === 0 && <div className="u-empty">Nothing planned for today. Add a task or generate a plan in the planner.</div>}
            {tasks?.map((t) => (
              <div key={t.id} className={`home-task${t.is_completed ? ' done' : ''}`}>
                <button
                  type="button"
                  className="home-check"
                  role="checkbox"
                  aria-checked={t.is_completed}
                  aria-label={`Mark "${t.title}" done`}
                  onClick={() => completeTask(t)}
                >
                  {t.is_completed && <Check size={14} strokeWidth={3} />}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="home-task-meta">
                    {[t.subject, t.allocated_time_minutes && `${t.allocated_time_minutes} min`].filter(Boolean).join(' · ')}
                  </div>
                  <div className="home-task-title">{t.title}</div>
                </div>
                {!t.is_completed && t.subject && (
                  <Link
                    className={`u-btn${t.id === nextTaskId ? ' u-btn-primary' : ''}`}
                    to={`/practice-exam?subject=${encodeURIComponent(t.subject)}`}
                  >
                    Practise
                  </Link>
                )}
              </div>
            ))}
            <div style={{ marginTop: 14 }}><Link className="u-link" to="/study-planner">Open planner</Link></div>
          </section>

          {recent.length > 0 && (
            <section className="u-card">
              <div className="home-head">
                <h2>Recent tests</h2>
                <Link className="u-link" to="/analytics">All results</Link>
              </div>
              {recent.slice(0, 4).map((a) => (
                <Link key={a.id} className="home-recent" to={`/analytics?attemptId=${a.id}`}>
                  <div style={{ minWidth: 0 }}>
                    <div className="home-task-title">{a.examName}</div>
                    <div className="home-task-meta">
                      {new Date(a.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · {Math.round(a.accuracy)}% accuracy
                    </div>
                  </div>
                  <strong>{Number(a.score).toFixed(2)} / {a.totalMarksPossible}</strong>
                </Link>
              ))}
            </section>
          )}
        </div>

        <div className="home-col">
          {!!revisionDue && (
            <section className="u-card" data-testid="revision-due">
              <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 34, fontWeight: 800, color: 'var(--primary-red)' }}>{revisionDue}</span>
                <div>
                  <h2 style={{ fontSize: 15 }}>Due for revision</h2>
                  <div className="u-muted">From your earlier mistakes</div>
                </div>
              </div>
              <Link className="u-btn u-btn-block" to="/practice-exam?source=revision">Start revision</Link>
            </section>
          )}

          <section className="u-card">
            <div className="home-head">
              <h2 style={{ fontSize: 15 }}>{trend.length > 1 ? `Last ${trend.length} tests` : 'Your accuracy'}</h2>
              {trend.length > 1 && <span className="u-muted">accuracy</span>}
            </div>
            {trend.length > 1 ? (
              <AccuracyTrend values={trend.map((a) => a.accuracy)} />
            ) : (
              <div className="u-empty">Finish two tests to see your trend.</div>
            )}
            <Link className="u-link" to="/analytics">All analytics →</Link>
          </section>

          <section className="u-card">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
              <span className="home-tile amber"><Plus size={20} /></span>
              <div>
                <h2 style={{ fontSize: 15 }}>Studied offline?</h2>
                <div className="u-muted">Log it so hours and streak stay right</div>
              </div>
            </div>
            <button type="button" className="u-btn u-btn-amber u-btn-block" onClick={() => setShowLogModal(true)}>
              Log study session
            </button>
          </section>

          {board && board.rows.length > 0 && (
            <section className="u-card">
              <div className="home-head" style={{ marginBottom: 8 }}>
                <h2 style={{ fontSize: 15 }}>{board.scope === 'state' && board.state ? board.state : 'National'} ranking</h2>
                <Link className="u-link" to="/leaderboard">Leaderboard</Link>
              </div>
              {[...board.rows.slice(0, 2), ...(board.me && board.me.rank > 2 ? [board.me] : [])].map((r) => (
                <div key={`${r.rank}-${r.name}`} className={`home-rank${r.is_me ? ' me' : ''}`}>
                  <span>#{r.rank.toLocaleString('en-IN')} · {r.is_me ? 'you' : r.name}</span>
                  <strong>
                    {r.xp.toLocaleString('en-IN')} XP
                    {r.is_me && !!r.rank_change && ` ${r.rank_change > 0 ? '↑' : '↓'}${Math.abs(r.rank_change)}`}
                  </strong>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>

      <LogStudyModal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        onSuccess={async () => {
          await Promise.allSettled([loadStats(), loadTasks(), fetchCurrentUser().then((u) => u && setUser(u))]);
        }}
      />
    </StudentLayout>
  );
}

/** Small line chart of test accuracy (0–100), oldest to newest. */
function AccuracyTrend({ values }: { values: number[] }) {
  const lo = Math.max(0, Math.floor((Math.min(...values) - 5) / 10) * 10);
  const hi = Math.min(100, Math.ceil((Math.max(...values) + 5) / 10) * 10);
  const x = (i: number) => 36 + (i * 270) / (values.length - 1);
  const y = (v: number) => 100 - ((v - lo) / (hi - lo || 1)) * 84;
  const last = values.length - 1;
  return (
    <svg viewBox="0 0 330 112" style={{ width: '100%', margin: '8px 0' }} role="img" aria-label={`Accuracy over your last ${values.length} tests, latest ${Math.round(values[last])}%`}>
      {[hi, Math.round((hi + lo) / 2), lo].map((v) => (
        <g key={v}>
          <line x1="30" x2="322" y1={y(v)} y2={y(v)} stroke="var(--border-color)" />
          <text x="0" y={y(v) + 3} fontSize="9" fill="var(--text-muted)">{v}%</text>
        </g>
      ))}
      <polyline points={values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke="var(--primary-red)" strokeWidth="2.5" />
      {values.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={i === last ? 4.5 : 3} fill={i === last ? 'var(--primary-red)' : 'var(--bg-card)'} stroke="var(--primary-red)" strokeWidth="2" />
      ))}
      <text x={x(last)} y={y(values[last]) - 10} fontSize="11" fontWeight="800" textAnchor="end" fill="var(--ink-black)">
        {Math.round(values[last])}%
      </text>
    </svg>
  );
}
