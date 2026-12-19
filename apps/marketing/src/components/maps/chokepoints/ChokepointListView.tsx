import React from 'react';
import type { MaritimeChokepoint } from '../../../data/maps/maritime-chokepoints';

interface ChokepointListViewProps {
  items: MaritimeChokepoint[];
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
}

export const ChokepointListView: React.FC<ChokepointListViewProps> = ({
  items,
  selectedSlug,
  onSelect,
}) => {
  if (items.length === 0) {
    return (
      <div
        style={{
          background: '#FFFFFF',
          border: '1px solid #DCE5EA',
          borderRadius: 12,
          padding: 24,
          textAlign: 'center',
          color: '#5B6E7B',
          fontSize: 13,
        }}
      >
        No maritime chokepoints match your current search or filter.
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {items.map((item) => {
        const isSelected = item.slug === selectedSlug;
        return (
          <button
            key={item.slug}
            type="button"
            onClick={() => onSelect(item.slug)}
            aria-pressed={isSelected}
            style={{
              textAlign: 'left',
              background: isSelected ? '#E6F3F2' : '#FFFFFF',
              border: `1px solid ${isSelected ? '#1F7F77' : '#DCE5EA'}`,
              borderRadius: 12,
              padding: '14px 16px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#10222C' }}>{item.name}</span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#1F7F77',
                  background: '#FFFFFF',
                  border: '1px solid #DCE5EA',
                  borderRadius: 9999,
                  padding: '2px 8px',
                }}
              >
                {item.regionLabel}
              </span>
            </div>
            <div style={{ fontSize: 12, color: '#5B6E7B' }}>
              {item.connects[0]} ↔ {item.connects[1]}
            </div>
          </button>
        );
      })}
    </div>
  );
};
