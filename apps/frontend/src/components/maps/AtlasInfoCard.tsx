import type { AtlasLang } from '../../types/atlas';

interface AtlasInfoCardProps {
  title: string;
  body: string;
  stateBadge?: string;
  accentColor: string;
  lang: AtlasLang;
  tone?: 'default' | 'correct' | 'wrong';
}

export function AtlasInfoCard({
  title,
  body,
  stateBadge,
  accentColor,
  lang,
  tone = 'default',
}: AtlasInfoCardProps) {
  const borderTopColor =
    tone === 'correct' ? '#1E7A4C' : tone === 'wrong' ? '#B3261E' : accentColor;

  return (
    <aside
      className={`atlas-info-card is-${tone}`}
      style={{ borderTopColor }}
      aria-live="polite"
    >
      <div className="atlas-info-head">
        <h2 className={`atlas-info-title${lang === 'hi' ? ' is-deva' : ''}`}>{title}</h2>
        {stateBadge && <span className="u-badge teal atlas-info-badge">{stateBadge}</span>}
      </div>
      <p className={`atlas-info-body${lang === 'hi' ? ' is-deva' : ''}`}>{body}</p>
    </aside>
  );
}
