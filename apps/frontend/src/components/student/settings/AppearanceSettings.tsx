import { useState } from 'react';

const SIZES = [100, 115, 130, 145];
const SIZE_KEY = 'practice_text_size'; // also read by the practice question card

export function AppearanceSettings() {
  const [size, setSize] = useState(() => {
    const saved = Number(localStorage.getItem(SIZE_KEY));
    return SIZES.includes(saved) ? saved : 100;
  });
  const idx = SIZES.indexOf(size);
  const change = (i: number) => {
    const next = SIZES[i];
    setSize(next);
    localStorage.setItem(SIZE_KEY, String(next));
  };

  return (
    <div className="u-card">
      <h2 style={{ fontSize: 19, fontWeight: 800, margin: '0 0 14px' }}>Reading</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', padding: '6px 0 14px' }}>
        <label htmlFor="q-size" style={{ fontWeight: 700, fontSize: 14, flex: '0 0 auto' }}>Question text size</label>
        <span style={{ fontSize: 12 }} aria-hidden="true">A</span>
        <input
          id="q-size"
          type="range"
          min={0}
          max={SIZES.length - 1}
          step={1}
          value={idx}
          onChange={(e) => change(Number(e.target.value))}
          style={{ flex: '1 1 160px', accentColor: '#1F7F77' }}
        />
        <span style={{ fontSize: 20 }} aria-hidden="true">A</span>
        <strong style={{ minWidth: 44, textAlign: 'right' }}>{size}%</strong>
      </div>
      <div style={{ background: '#EEF3F5', borderRadius: 14, padding: '14px 18px' }}>
        <div className="u-label" style={{ marginBottom: 6 }}>Preview</div>
        <div style={{ fontSize: `${(16 * size) / 100}px`, lineHeight: 1.5 }}>
          With reference to the Finance Commission of India, consider the following statements:
        </div>
      </div>
      <p className="u-muted" style={{ fontSize: 13, margin: '12px 0 0' }}>Saved on this device. It applies to questions in practice.</p>
    </div>
  );
}
