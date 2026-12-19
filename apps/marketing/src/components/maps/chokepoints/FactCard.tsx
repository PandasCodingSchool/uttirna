import React from 'react';
import type { MaritimeChokepoint } from '../../../data/maps/maritime-chokepoints';

interface FactCardProps {
  item: MaritimeChokepoint | null;
  onClose?: () => void;
}

export const FactCard: React.FC<FactCardProps> = ({ item, onClose }) => {
  if (!item) {
    return (
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid #DCE5EA',
          borderRadius: 12,
          padding: 20,
          color: '#5B6E7B',
          fontSize: 13,
        }}
      >
        Select a pin on the map or an item from the list to view UPSC facts.
      </div>
    );
  }

  return (
    <article
      style={{
        background: '#FFFFFF',
        border: '1px solid #DCE5EA',
        borderRadius: 12,
        padding: 20,
        boxShadow: '0 1px 2px rgba(16, 34, 44, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
            <span
              style={{
                background: '#E6F3F2',
                color: '#1F7F77',
                borderRadius: 9999,
                padding: '3px 10px',
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              {item.type}
            </span>
            <span
              style={{
                background: '#EEF3F5',
                color: '#5B6E7B',
                borderRadius: 9999,
                padding: '3px 10px',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {item.regionLabel}
            </span>
          </div>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: '#10222C' }}>{item.name}</h2>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fact card"
            style={{
              minWidth: 36,
              minHeight: 36,
              borderRadius: 8,
              border: '1px solid #DCE5EA',
              background: '#F6F9FA',
              color: '#10222C',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            ✕
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gap: 10, fontSize: 13 }}>
        <div style={{ background: '#F6F9FA', borderRadius: 8, padding: '10px 12px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#5B6E7B', textTransform: 'uppercase' }}>
            Connects
          </div>
          <div style={{ marginTop: 2, fontWeight: 600, color: '#10222C' }}>
            {item.connects[0]} ↔ {item.connects[1]}
          </div>
        </div>

        <div style={{ background: '#F6F9FA', borderRadius: 8, padding: '10px 12px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#5B6E7B', textTransform: 'uppercase' }}>
            Separates
          </div>
          <div style={{ marginTop: 2, fontWeight: 600, color: '#10222C' }}>
            {item.separates[0]} | {item.separates[1]}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#5B6E7B', textTransform: 'uppercase', marginBottom: 6 }}>
            Bordering Countries
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {item.borderingCountries.map((c) => (
              <span
                key={c}
                style={{
                  background: '#EEF3F5',
                  color: '#10222C',
                  borderRadius: 9999,
                  padding: '3px 10px',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#5B6E7B', textTransform: 'uppercase', marginBottom: 4 }}>
            Why It Matters (UPSC)
          </div>
          <p style={{ margin: 0, lineHeight: 1.55, color: '#10222C' }}>{item.whyItMatters}</p>
        </div>

        {item.mnemonic && (
          <div
            style={{
              background: '#FEF7E8',
              borderRadius: 8,
              padding: '8px 12px',
              fontSize: 12,
              color: '#9A6700',
              fontWeight: 600,
            }}
          >
            Mnemonic: {item.mnemonic}
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          paddingTop: 10,
          borderTop: '1px solid #DCE5EA',
        }}
      >
        {item.pyqIds && item.pyqIds.length > 0 ? (
          <a
            href={`http://localhost:3000/practice?q=${item.pyqIds.join(',')}`}
            style={{
              background: '#FEF7E8',
              color: '#9A6700',
              borderRadius: 9999,
              padding: '4px 10px',
              fontSize: 11,
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Asked in UPSC: {item.pyqIds.length}{' '}
            {item.pyqIds.length === 1 ? 'time' : 'times'}
            {item.pyqYears && item.pyqYears.length > 0
              ? ` (${[...new Set(item.pyqYears)].sort().join(', ')})`
              : ''}
          </a>
        ) : (
          <span />
        )}
        <a
          href={`/maps/maritime-chokepoints/${item.slug}`}
          style={{
            color: '#1F7F77',
            fontSize: 12,
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          Full UPSC Notes →
        </a>
      </div>
    </article>
  );
};
