import { Link } from 'react-router-dom';

const day = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

/** Online payment isn't live, so there is no payment method, receipt or cancellation to show yet. */
export function BillingSettings({ user }: { user: any }) {
  const isPro = user.subscription_tier === 'PREMIUM';
  return (
    <>
      <section className="u-card st-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 180 }}>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{isPro ? user.subscription_plan_name || 'Uttirna Pro' : 'Free plan'}</div>
            <div className="st-hint">
              {!isPro ? '20 questions a day' : user.subscription_ends_at ? `Pro until ${day(user.subscription_ends_at)}` : 'No daily question limit'}
            </div>
          </div>
          <span className="u-badge ok">Active</span>
        </div>
        <div>
          <Link to="/billing" className={`u-btn${isPro ? '' : ' u-btn-primary'}`}>{isPro ? 'View plans' : 'See Pro plans'}</Link>
        </div>
      </section>

      <section className="u-card st-card">
        <h2 className="st-h2">Receipts</h2>
        <div className="u-empty">No receipts yet. Online payment isn't available, so nothing has been charged.</div>
        <p className="st-hint" style={{ margin: 0 }}>
          Questions about your plan? Write to <a href="mailto:support@uttirna.app" className="u-link">support@uttirna.app</a>.
        </p>
      </section>
    </>
  );
}
