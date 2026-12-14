import {
  ATLAS_CATEGORIES,
  getCategoryLabel,
  type AtlasCategoryId,
  type AtlasLang,
} from '../../types/atlas';

interface AtlasTopicSelectorProps {
  activeCategory: AtlasCategoryId;
  counts: Partial<Record<AtlasCategoryId, number>>;
  lang: AtlasLang;
  onSelectCategory: (cat: AtlasCategoryId) => void;
}

export function AtlasTopicSelector({
  activeCategory,
  counts,
  lang,
  onSelectCategory,
}: AtlasTopicSelectorProps) {
  return (
    <div
      className="atlas-topics"
      role="tablist"
      aria-label={lang === 'hi' ? 'भूगोल श्रेणियाँ' : 'Geography categories'}
    >
      {ATLAS_CATEGORIES.map((cat) => {
        const isActive = cat.id === activeCategory;
        const count = counts[cat.id];
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            data-category={cat.id}
            className={`atlas-topic-btn${isActive ? ' is-active' : ''}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            <span
              className="atlas-topic-dot"
              style={{ backgroundColor: cat.colorHex }}
              aria-hidden="true"
            />
            <span className={`atlas-topic-label${lang === 'hi' ? ' is-deva' : ''}`}>
              {getCategoryLabel(cat, lang)}
            </span>
            {typeof count === 'number' && <span className="atlas-topic-count">{count}</span>}
          </button>
        );
      })}
    </div>
  );
}
