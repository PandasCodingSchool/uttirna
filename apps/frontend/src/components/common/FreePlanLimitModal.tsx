import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  open: boolean;
  onClose: () => void;
  /** Daily allowance on the free plan, shown in the message. */
  limit?: number | null;
}

/** Shown when a free-plan student has used today's questions. */
export function FreePlanLimitModal({ open, onClose, limit }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="free-limit-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        backgroundColor: 'rgba(16, 34, 44, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div className="u-card" style={{ width: '100%', maxWidth: 480, padding: '32px 28px', textAlign: 'center', boxShadow: '0 20px 48px rgba(16, 34, 44, 0.25)' }}>
        <svg width="84" height="56" viewBox="0 0 84 56" aria-hidden="true" style={{ marginBottom: 8 }}>
          <path d="M4 52h16V40h16V28h16V16h16V8" fill="none" stroke="#1F7F77" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="76" cy="8" r="6" fill="#F2B84B" />
        </svg>
        <h2 id="free-limit-title" style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px', color: 'var(--text-primary)' }}>
          That's {limit ?? 20} of {limit ?? 20} for today
        </h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--text-secondary)', margin: '0 0 20px' }}>
          Free questions reset at midnight. You can still submit this test to see your score and answers. With Pro you can keep going now.
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="u-btn" onClick={onClose}>Done for today</button>
          <Link to="/billing" className="u-btn u-btn-primary">See Pro plans</Link>
        </div>
      </div>
    </div>
  );
}
