import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bell, CreditCard, LogOut, MessageSquare, Shield, Sun, User } from 'lucide-react';
import { StudentLayout } from '../StudentLayout';
import { NotificationSettings } from '../NotificationSettings';
import { fetchCurrentUser, logoutUser } from '../../../services/authService';
import { useRefreshUserOnFocus } from '../../../hooks/useRefreshUserOnFocus';
import { ProfileSettings } from './ProfileSettings';
import { AppearanceSettings } from './AppearanceSettings';
import { SecuritySettings } from './SecuritySettings';
import { BillingSettings } from './BillingSettings';
import { FeedbackSettings } from './FeedbackSettings';
import './settings.css';

const TABS = [
  { id: 'personal', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Sun },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'billing', label: 'Plan and billing', icon: CreditCard },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
];

async function signOut() {
  logoutUser();
  try { await (window as any).Clerk?.signOut?.(); } catch { /* signed out locally */ }
  window.location.href = '/signin';
}

export function StudentSettings() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('tab') || 'personal';
  // "exam" is the older link for the exam targets, which now sit on the profile screen.
  const tab = TABS.some((t) => t.id === requested) ? requested : 'personal';
  const [user, setUser] = useState<any>(() => JSON.parse(localStorage.getItem('user') || '{}'));

  const merge = (fresh: any) =>
    setUser((prev: any) => {
      const merged = { ...prev, ...fresh };
      localStorage.setItem('user', JSON.stringify(merged));
      return merged;
    });
  useEffect(() => {
    fetchCurrentUser().then(merge).catch((err) => console.error('Failed to load the profile:', err));
  }, []);
  useRefreshUserOnFocus(merge);

  return (
    <StudentLayout pageTitle="Settings">
      <div className="st-layout">
        <nav className="u-card st-nav" aria-label="Settings">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-current={tab === id ? 'page' : undefined} onClick={() => setParams(id === 'personal' ? {} : { tab: id }, { replace: true })}>
              <Icon size={17} aria-hidden="true" /> {label}
            </button>
          ))}
          <button type="button" className="st-out" onClick={signOut}><LogOut size={17} aria-hidden="true" /> Sign out</button>
        </nav>
        <div className="st-main">
          {tab === 'personal' && <ProfileSettings user={user} onSaved={(u) => { merge(u); window.dispatchEvent(new Event('user_profile_updated')); }} />}
          {tab === 'notifications' && <section className="u-card"><NotificationSettings /></section>}
          {tab === 'appearance' && <AppearanceSettings />}
          {tab === 'security' && <SecuritySettings user={user} />}
          {tab === 'billing' && <BillingSettings user={user} />}
          {tab === 'feedback' && <FeedbackSettings />}
        </div>
      </div>
    </StudentLayout>
  );
}
