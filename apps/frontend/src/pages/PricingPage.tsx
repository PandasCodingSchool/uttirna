import { useState, useEffect } from 'react';
import { StudentLayout } from '../components/student/StudentLayout';
import { Check, Minus } from 'lucide-react';

/** The signed-in student's plan, from the stored profile (refreshed from /auth/me when the app loads). */
function currentPlan(): { isPro: boolean; endsAt: string | null } {
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    return { isPro: u.subscription_tier === 'PREMIUM', endsAt: u.subscription_ends_at || null };
  } catch {
    return { isPro: false, endsAt: null };
  }
}

const ROWS: { label: string; free: string | boolean; pro: string | boolean }[] = [
  { label: 'Questions a day', free: '20', pro: 'Unlimited' },
  { label: 'Test score and solutions', free: true, pro: true },
  { label: 'Full test analysis', free: false, pro: true },
  { label: 'Mistake notebook', free: false, pro: true },
  { label: 'AI summary after every test', free: false, pro: true },
  { label: 'Projected rank and percentile', free: false, pro: true },
  { label: 'Plans longer than 7 days', free: false, pro: true },
  { label: 'Weak topics first', free: false, pro: true },
  { label: 'PDF, calendar and share plan', free: false, pro: true },
  { label: '7-day revision plan', free: false, pro: true },
  { label: 'Challenges', free: 'Up to 5', pro: 'Unlimited' },
];

const isAnnual = (pl: any) => ['ANNUAL', 'YEARLY'].includes(String(pl.billing_interval).toUpperCase());
const isMonthly = (pl: any) => String(pl.billing_interval).toUpperCase() === 'MONTHLY';
const rupees = (pl: any) => `${pl.currency === 'INR' ? '₹' : pl.currency}${(pl.price_cents / 100).toLocaleString('en-IN')}`;

function Cell({ v }: { v: string | boolean }) {
  if (typeof v === 'string') return <strong>{v}</strong>;
  return v ? <Check size={16} color="#155C56" aria-label="Included" /> : <Minus size={16} color="#5B6E7B" aria-label="Not included" />;
}

export function PricingPage() {
  const { isPro, endsAt } = currentPlan();
  const endsLabel = endsAt ? new Date(endsAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : null;
  const [plans, setPlans] = useState<any[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(true);
  useEffect(() => {
    import('../services/premiumService').then((m) => {
      m.fetchPublicPlans()
        .then(setPlans)
        .catch((err) => console.error(err))
        .finally(() => setLoadingPlans(false));
    });
  }, []);

  const monthly = plans.find(isMonthly);
  const annual = plans.find(isAnnual);
  const savePct = monthly && annual ? Math.round((1 - annual.price_cents / (monthly.price_cents * 12)) * 100) : 0;

  // Online payment isn't live yet: no checkout until it is
  const action = (_pl: any, primary: boolean) =>
    isPro ? (
      <div data-testid={primary ? 'pro-active' : undefined} className="u-btn u-btn-block" style={{ cursor: 'default', background: '#E4F3EA', color: '#1E7A4C', borderColor: '#E4F3EA' }}>
        You're on Pro{endsLabel ? ` until ${endsLabel}` : ''}
      </div>
    ) : (
      <button type="button" disabled className={`u-btn u-btn-block${primary ? ' u-btn-primary' : ''}`} aria-describedby="pro-availability">
        Online payment coming soon
      </button>
    );

  const card = (children: React.ReactNode, featured = false) => (
    <div className="u-card" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 4, ...(featured ? { background: '#E1F1EF', border: '2px solid #1F7F77' } : {}) }}>
      {children}
    </div>
  );

  return (
    <StudentLayout pageTitle="Plans">
      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%', paddingBottom: 48 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h1 style={{ fontSize: 'clamp(30px, 5vw, 42px)', fontWeight: 800, margin: '0 0 6px' }}>Go further with Pro</h1>
          <p className="u-muted" style={{ fontSize: 17, margin: 0 }}>Same questions. More help using them.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 28 }}>
          {card(
            <>
              <div className="u-label">Free</div>
              <div style={{ fontSize: 36, fontWeight: 800 }}>₹0</div>
              <div className="u-muted" style={{ fontSize: 13.5, marginBottom: 14 }}>20 questions a day, 7-day plans</div>
              <div className="u-btn u-btn-block" style={{ cursor: 'default', background: '#EEF3F5', borderColor: '#EEF3F5', color: '#5B6E7B' }}>{isPro ? 'Free plan' : 'Your current plan'}</div>
            </>,
          )}
          {loadingPlans ? (
            <div className="u-muted" style={{ padding: 32, textAlign: 'center' }}>Loading plans…</div>
          ) : (
            <>
              {monthly && card(
                <>
                  <div className="u-label">{monthly.name}</div>
                  <div style={{ fontSize: 36, fontWeight: 800 }}>{rupees(monthly)}</div>
                  <div className="u-muted" style={{ fontSize: 13.5, marginBottom: 14 }}>per month · cancel any time</div>
                  {action(monthly, false)}
                </>,
              )}
              {annual && card(
                <>
                  <span className="u-badge amber" style={{ position: 'absolute', top: -12, right: 16 }}>Best value</span>
                  <div className="u-label" style={{ color: '#155C56' }}>{annual.name}</div>
                  <div style={{ fontSize: 36, fontWeight: 800 }}>{rupees(annual)}</div>
                  <div className="u-muted" style={{ fontSize: 13.5, marginBottom: 14 }}>
                    {rupees({ ...annual, price_cents: Math.round(annual.price_cents / 12) })} a month{savePct > 0 ? ` · save ${savePct}%` : ''}
                  </div>
                  {action(annual, true)}
                </>,
                true,
              )}
            </>
          )}
        </div>

        <div className="u-card" style={{ maxWidth: 780, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 90px 110px', gap: 8, padding: '0 0 10px' }} className="u-label">
            <span>Compare</span><span style={{ textAlign: 'center' }}>Free</span><span style={{ textAlign: 'center' }}>Pro</span>
          </div>
          {ROWS.map((r) => (
            <div key={r.label} style={{ display: 'grid', gridTemplateColumns: '1fr 90px 110px', gap: 8, padding: '14px 0', borderTop: '1px solid var(--border-color)', alignItems: 'center', fontSize: 14.5 }}>
              <span>{r.label}</span>
              <span style={{ textAlign: 'center', display: 'flex', justifyContent: 'center' }}><Cell v={r.free} /></span>
              <span style={{ textAlign: 'center', display: 'flex', justifyContent: 'center' }}><Cell v={r.pro} /></span>
            </div>
          ))}
        </div>

        {!isPro && (
          <p id="pro-availability" className="u-muted" style={{ textAlign: 'center', fontSize: 13.5, margin: '18px 0 0', lineHeight: 1.5 }}>
            Want Pro now? Write to{' '}
            <a href="mailto:support@uttirna.app" className="u-link">support@uttirna.app</a> and we'll activate it for you.
          </p>
        )}
      </div>
    </StudentLayout>
  );
}
