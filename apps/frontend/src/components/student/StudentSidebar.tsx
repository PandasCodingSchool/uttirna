import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, List, Calendar, TrendingUp, Repeat, Trophy, Newspaper, Map as MapIcon, Settings, Star, X } from 'lucide-react';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { prefetchRoute } from '../../utils/routePrefetch';
import { useDailyUsage } from '../../hooks/useDailyUsage';

interface Section {
  icon: typeof Home;
  label: string;
  to: string;
  also?: string[];
  children?: { label: string; to: string }[];
}

const SECTIONS: Section[] = [
  { icon: Home, label: 'Home', to: '/dashboard' },
  { icon: List, label: 'Practice', to: '/practice', also: ['/pyq', '/mocks'] },
  { icon: MapIcon, label: 'Maps', to: '/maps' },
  { icon: Calendar, label: 'Planner', to: '/study-planner' },
  {
    icon: TrendingUp, label: 'Progress', to: '/analytics',
    children: [
      { label: 'Analytics', to: '/analytics' },
      { label: 'Weekly insights', to: '/reports/weekly' },
      { label: 'Performance rank', to: '/reports/monthly' },
    ],
  },
  {
    icon: Repeat, label: 'Revision', to: '/mistakes',
    children: [
      { label: 'Mistake notebook', to: '/mistakes' },
      { label: 'Bookmarks', to: '/bookmarks' },
      { label: 'Revision session', to: '/revision' },
    ],
  },
  {
    icon: Trophy, label: 'Compete', to: '/challenges',
    children: [
      { label: 'Challenges', to: '/challenges' },
      { label: 'Leaderboard', to: '/leaderboard' },
      { label: 'Milestones', to: '/milestones' },
    ],
  },
  {
    icon: Newspaper, label: 'Updates', to: '/learn/current-affairs',
    children: [
      { label: 'Current affairs', to: '/learn/current-affairs' },
      { label: 'Announcements', to: '/notifications' },
    ],
  },
];

interface StudentSidebarProps {
  user?: any;
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

export function StudentSidebar({
  user,
  mobileOpen,
  onCloseMobile,
}: StudentSidebarProps) {
  const location = useLocation();
  const currentPath = location.pathname;
  const { isTabletOrBelow: isMobile } = useBreakpoint();

  // Close sidebar on Escape key
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseMobile();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  // Lock body scroll when mobile sidebar is open
  useEffect(() => {
    if (isMobile && mobileOpen) {
      document.body.classList.add('scroll-lock');
    } else {
      document.body.classList.remove('scroll-lock');
    }
    return () => {
      document.body.classList.remove('scroll-lock');
    };
  }, [isMobile, mobileOpen]);

  const usage = useDailyUsage(user);
  const isFree = user?.subscription_tier !== 'PREMIUM';

  const sidebarClass = ['app-sidebar', isMobile && mobileOpen ? 'mobile-open' : ''].filter(Boolean).join(' ');

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobile && mobileOpen && (
        <div className="sidebar-backdrop" onClick={onCloseMobile} aria-hidden="true" />
      )}

      <aside
        className={sidebarClass}
        role="navigation"
        aria-label="Main navigation"
        aria-hidden={isMobile && !mobileOpen ? 'true' : undefined}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/dashboard" className="u-brand" onClick={onCloseMobile}>
            <img src="/logo.svg" alt="" />
            uttirna
          </Link>
          {isMobile && (
            <button type="button" onClick={onCloseMobile} className="u-icon-btn" aria-label="Close navigation">
              <X size={20} />
            </button>
          )}
        </div>

        <nav className="u-nav">
          {SECTIONS.map(({ icon: Icon, label, to, also = [], children }) => {
            const paths = [to, ...also, ...(children?.map((c) => c.to) ?? [])];
            const active = paths.some((p) => currentPath === p || currentPath.startsWith(`${p}/`));
            return (
              <React.Fragment key={to}>
                <Link
                  to={to}
                  className={active ? 'active' : undefined}
                  aria-current={currentPath === to ? 'page' : undefined}
                  onClick={onCloseMobile}
                  onMouseEnter={() => prefetchRoute(to)}
                  onTouchStart={() => prefetchRoute(to)}
                >
                  <Icon size={18} style={{ flexShrink: 0 }} />
                  {label}
                </Link>
                {/* Pages inside a section show once you are in it */}
                {active && children && (
                  <div className="u-subnav">
                    {children.map((c) => (
                      <Link key={c.to} to={c.to} aria-current={currentPath.startsWith(c.to) ? 'page' : undefined} onClick={onCloseMobile}>
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {isFree && (
          <div className="u-plan-card">
            <strong><Star size={16} /> Free plan</strong>
            {usage?.limit != null && (
              <>
                <p>{Math.max(usage.limit - usage.used, 0)} of {usage.limit} questions left today</p>
                <div className="u-plan-bar"><span style={{ width: `${Math.min((usage.used / usage.limit) * 100, 100)}%` }} /></div>
              </>
            )}
            <Link to="/billing" onClick={onCloseMobile}>See Pro →</Link>
          </div>
        )}
        <nav className={`u-nav u-sidebar-foot${isFree ? '' : ' solo'}`}>
          <Link to="/profile" aria-current={currentPath === '/profile' ? 'page' : undefined} onClick={onCloseMobile}>
            <Settings size={18} /> Settings
          </Link>
        </nav>
      </aside>
    </>
  );
}
