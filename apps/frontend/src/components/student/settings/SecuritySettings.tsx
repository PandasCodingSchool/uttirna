import { useState } from 'react';
import { useUser } from '@clerk/react';
import { changePassword } from '../../../services/authService';
import './settings.css';

export function SecuritySettings({ user }: { user: any }) {
  const { user: clerkUser } = useUser();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const email = clerkUser?.primaryEmailAddress?.emailAddress || user.email || '';
  const google = !!clerkUser;
  const strength = !next ? '' : next.length < 8 ? 'Too short. Use at least 8 characters.' : /\d/.test(next) && /[a-z]/i.test(next) && next.length >= 10 ? 'Strong.' : 'Okay. Longer, with a number, is stronger.';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDone(false);
    if (next.length < 8) return setError('The new password needs at least 8 characters.');
    if (next !== confirm) return setError('The two new passwords do not match.');
    setBusy(true);
    setError(null);
    try {
      await changePassword(current, next);
      setCurrent(''); setNext(''); setConfirm('');
      setDone(true);
    } catch (err: any) {
      setError(err?.message || 'Could not change the password.');
    } finally {
      setBusy(false);
    }
  };

  const field = (id: string, label: string, value: string, onChange: (v: string) => void, autoComplete: string) => (
    <div className="st-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={show ? 'text' : 'password'} className="st-input" value={value} autoComplete={autoComplete} required onChange={(e) => onChange(e.target.value)} />
    </div>
  );

  return (
    <>
      <section className="u-card st-card">
        <h2 className="st-h2">Sign-in</h2>
        <div className="st-kv"><span>Email</span><strong>{email}</strong></div>
        <div className="st-kv"><span>Google account</span><strong>{google ? 'Connected' : 'Not connected'}</strong></div>
      </section>

      {google ? (
        <section className="u-card st-card">
          <h2 className="st-h2">Password</h2>
          <p className="st-hint" style={{ margin: 0 }}>You sign in with Google, so there is no Uttirna password to change. Manage your password in your Google account.</p>
        </section>
      ) : (
        <form className="u-card st-card" onSubmit={submit}>
          <h2 className="st-h2">Change password</h2>
          <div className="st-grid">
            {field('st-pw-current', 'Current password', current, setCurrent, 'current-password')}
            {field('st-pw-new', 'New password', next, setNext, 'new-password')}
            {field('st-pw-confirm', 'Confirm new password', confirm, setConfirm, 'new-password')}
          </div>
          {strength && <span className="st-hint">{strength}</span>}
          <label className="st-hint" style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}>
            <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show passwords
          </label>
          {error && <div role="alert" className="u-error">{error}</div>}
          {done && <div role="status" className="st-ok">Password updated. Other devices have been signed out.</div>}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="u-btn u-btn-primary" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</button>
          </div>
        </form>
      )}
    </>
  );
}
