import { useState } from 'react';
import { BILINGUAL_KEY, LINE_SPACINGS, LINE_SPACING_KEY, TEXT_SIZES, TEXT_SIZE_KEY, readLineSpacing, readShowBoth } from './readingPrefs';
import { getLanguageOption } from '../../../constants/languages';

export function AppearanceSettings() {
  const [size, setSize] = useState(() => {
    const saved = Number(localStorage.getItem(TEXT_SIZE_KEY));
    return TEXT_SIZES.includes(saved) ? saved : 100;
  });
  const [spacing, setSpacing] = useState(readLineSpacing);
  const [both, setBoth] = useState(readShowBoth);
  const secondary = localStorage.getItem('preferred_language') || 'en';
  const secondaryName = secondary === 'en' ? null : getLanguageOption(secondary)?.nativeName;

  return (
    <section className="u-card st-card">
      <h2 className="st-h2">Reading</h2>
      <div className="st-row">
        <label htmlFor="q-size" className="st-row-main">Question text size</label>
        <span style={{ fontSize: 13 }} aria-hidden="true">A</span>
        <input id="q-size" type="range" min={0} max={TEXT_SIZES.length - 1} step={1} value={TEXT_SIZES.indexOf(size)}
          onChange={(e) => { const next = TEXT_SIZES[Number(e.target.value)]; setSize(next); localStorage.setItem(TEXT_SIZE_KEY, String(next)); }}
          style={{ flex: '1 1 160px', maxWidth: 260, accentColor: '#1F7F77' }} />
        <span style={{ fontSize: 22 }} aria-hidden="true">A</span>
        <strong style={{ minWidth: 48 }}>{size}%</strong>
      </div>
      <div className="st-row">
        <span className="st-row-main">Line spacing</span>
        <div className="u-seg" role="group" aria-label="Line spacing" style={{ flex: '1 1 260px', maxWidth: 340 }}>
          {LINE_SPACINGS.map((s) => (
            <button key={s.id} type="button" aria-pressed={spacing.id === s.id} onClick={() => { setSpacing(s); localStorage.setItem(LINE_SPACING_KEY, s.id); }}>{s.label}</button>
          ))}
        </div>
      </div>
      <div className="st-row">
        <span className="st-row-main" style={{ flexBasis: 0 }}>
          Show both languages
          <small>{secondaryName ? `English with ${secondaryName} below each question` : 'Choose a second language on your profile first'}</small>
        </span>
        <input type="checkbox" role="switch" className="u-switch" aria-label="Show both languages" disabled={!secondaryName} checked={both && !!secondaryName}
          onChange={(e) => { setBoth(e.target.checked); localStorage.setItem(BILINGUAL_KEY, e.target.checked ? '1' : '0'); }} />
      </div>
      <div style={{ background: 'var(--bg-secondary)', borderRadius: 16, padding: '14px 16px' }}>
        <div className="st-hint" style={{ fontWeight: 800, marginBottom: 6 }}>Preview</div>
        <p style={{ margin: 0, fontSize: (16 * size) / 100, lineHeight: spacing.value }}>
          With reference to the Finance Commission of India, consider the following statements:
        </p>
      </div>
      <span className="st-hint">Saved on this device. It applies to questions in practice.</span>
    </section>
  );
}
