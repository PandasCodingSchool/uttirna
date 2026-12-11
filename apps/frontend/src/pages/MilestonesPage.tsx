import { useEffect, useState } from 'react';
import { Check, Flame } from 'lucide-react';
import { StudentLayout } from '../components/student/StudentLayout';
import { fetchCurrentUser } from '../services/authService';
import { guardedFetch } from '../utils/apiGuard';
import { useBreakpoint } from '../hooks/useBreakpoint';

type Milestone = { criteria_label: string; threshold: number | null; progress: number; xp_reward?: number | null };
type Badge = { id: string; name: string; description?: string | null; required_xp?: number | null; milestone?: Milestone; unlocked_at?: string };
type Badges = { unlocked: Badge[]; locked: Badge[] };


function Medal({ earned }: { earned: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 52, height: 52, borderRadius: '50%', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: earned ? '#F2B84B' : 'transparent', border: earned ? 'none' : '2px dashed #C5D2DA', color: earned ? '#7A4F00' : '#C5D2DA',
      }}
    >
      {earned ? <Check size={24} strokeWidth={3} /> : <span style={{ fontSize: 20, fontWeight: 800 }}>?</span>}
    </span>
  );
}

export function MilestonesPage() {
  const { isMobile } = useBreakpoint();
  const [badges, setBadges] = useState<Badges | null>(null);
  const [user, setUser] = useState<any>(() => {
    try { return JSON.parse(localStorage.getItem('user') || '{}'); } catch { return {}; }
  });
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchCurrentUser().then((u) => u && setUser(u)).catch(() => {});
    const token = localStorage.getItem('access_token');
    guardedFetch('/api/v1/study-plan/badges', { headers: token ? { Authorization: `Bearer ${token}` } : {} })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setBadges)
      .catch(() => setError(true));
  }, []);

  const xp: number = user?.total_xp ?? 0;
  const level: number = user?.level ?? 1;
  const streak: number = user?.current_streak ?? 0;
  const earned = badges?.unlocked.length ?? 0;
  const total = earned + (badges?.locked.length ?? 0);
  const all: { b: Badge; done: boolean }[] = badges
    ? [...badges.unlocked.map((b) => ({ b, done: true })), ...badges.locked.map((b) => ({ b, done: false }))]
    : [];

  const stat = (label: string, big: string, sub: string, icon?: React.ReactNode) => (
    <div className="u-card" style={{ padding: 20 }}>
      <div className="u-label">{label}</div>
      <div style={{ fontSize: 32, fontWeight: 800, margin: '6px 0 2px', display: 'flex', alignItems: 'center', gap: 8 }}>{icon}{big}</div>
      <div className="u-muted" style={{ fontSize: 13 }}>{sub}</div>
    </div>
  );

  return (
    <StudentLayout pageTitle="Milestones">
      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', paddingBottom: 48 }}>
        <div style={{ marginBottom: 20 }}>
          <div className="u-muted" style={{ fontSize: 13, marginBottom: 4 }}>Compete</div>
          <h1 className="u-page-title" style={{ margin: 0 }}>Milestones</h1>
          <p className="u-page-sub" style={{ margin: '4px 0 0' }}>Streaks, XP and badges you have earned</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: 14, marginBottom: 14 }}>
          {stat('Day streak', String(streak), streak > 0 ? 'Keep it going today' : 'Practise today to start one', <Flame size={26} color="#F2B84B" fill="#F2B84B" />)}
          {stat('XP', xp.toLocaleString('en-IN'), `Level ${level}`)}
          {stat('Badges', badges ? `${earned} of ${total}` : '…', 'earned so far')}
        </div>
        <p className="u-muted" style={{ fontSize: 13.5, margin: '0 0 22px' }}>
          Rest days and missed days never take away XP. A missed day ends a streak, nothing more.
        </p>

        {error ? (
          <div className="u-error">Could not load your badges. Please try again.</div>
        ) : !badges ? (
          <div className="u-muted">Loading…</div>
        ) : all.length === 0 ? (
          <div className="u-empty">No badges are set up yet.</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
            {all.map(({ b, done }) => {
              const m = b.milestone;
              const pct = m && m.threshold ? Math.round((m.progress / m.threshold) * 100) : 0;
              return (
                <div key={b.id} className="u-card" data-testid="badge-card" style={{ display: 'flex', gap: 14, padding: 18 }}>
                  <Medal earned={done} />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 15 }}>{b.name}</div>
                    {b.description && <div className="u-muted" style={{ fontSize: 13, margin: '2px 0 8px' }}>{b.description}</div>}
                    {done ? (
                      <span className="u-badge ok">
                        ✓ Earned{b.unlocked_at ? ` · ${new Date(b.unlocked_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}` : ''}
                      </span>
                    ) : m && m.threshold ? (
                      <>
                        <div className="u-bar" style={{ marginBottom: 4 }}><span style={{ width: `${pct}%` }} /></div>
                        <div className="u-muted" style={{ fontSize: 12.5 }}>{m.progress} of {m.threshold} {m.criteria_label}</div>
                      </>
                    ) : b.required_xp ? (
                      <div className="u-muted" style={{ fontSize: 12.5 }}>Reach {b.required_xp.toLocaleString('en-IN')} XP</div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
