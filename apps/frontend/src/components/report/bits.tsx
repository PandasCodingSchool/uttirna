import React from 'react';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

/** "Name … 6/10" with a bar under it; weak scores (under half) are amber unless the bar isn't a score. */
export function ScoreBar({ name, value, pct, plain }: { name: string; value: string; pct: number; plain?: boolean }) {
  return (
    <div className="rp-barrow">
      <div className="rp-barrow-head">
        <span>{name}</span>
        <strong>{value}</strong>
      </div>
      <div className="u-bar">
        <span style={{ width: `${Math.max(0, Math.min(100, pct))}%`, background: pct < 50 && !plain ? 'var(--u-amber, #F2B84B)' : undefined }} />
      </div>
    </div>
  );
}

export function LockedCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rp-locked">
      <span className="rp-tile amber">
        <Lock size={17} />
      </span>
      <span className="rp-grow">
        <strong>{title}</strong>
        <small>{text}</small>
      </span>
      <span className="u-badge amber">Pro</span>
    </div>
  );
}

export function UpgradeButton() {
  return (
    <Link to="/billing" className="u-btn u-btn-amber u-btn-block">
      See Pro plans
    </Link>
  );
}

export function Breadcrumb({ items }: { items: { label: string; onClick?: () => void }[] }) {
  return (
    <nav className="rp-crumbs" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <React.Fragment key={item.label}>
          {i > 0 && <span aria-hidden="true">/</span>}
          {item.onClick ? (
            <button type="button" className="u-link" onClick={item.onClick}>
              {item.label}
            </button>
          ) : (
            <span>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
