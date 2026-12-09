import React from 'react';
import { C } from '../../constants/theme';

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <img
        src="/logo.svg"
        alt="Uttirna Logo"
        style={{
          width: 40,
          height: 40,
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />
      <div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0',
            lineHeight: 1.1,
          }}
        >
          <span style={{ color: inverted ? '#FFFFFF' : 'var(--ink-black)' }}>uttirna</span>
        </div>
      </div>
    </div>
  );
}
