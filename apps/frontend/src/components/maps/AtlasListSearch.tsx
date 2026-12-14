import React, { useEffect, useMemo, useRef } from 'react';
import { Search } from 'lucide-react';
import {
  ATLAS_TEXT,
  getItemName,
  type AtlasFeatureItem,
  type AtlasLang,
} from '../../types/atlas';
import { cleanVerifiedFact } from '../../utils/atlasUtils';

interface AtlasListSearchProps {
  items: AtlasFeatureItem[];
  selectedIndex: number | null;
  searchQuery: string;
  lang: AtlasLang;
  loading?: boolean;
  plainFallback?: boolean;
  onSearchChange: (q: string) => void;
  onSelectItem: (index: number) => void;
}

export function AtlasListSearch({
  items,
  selectedIndex,
  searchQuery,
  lang,
  loading = false,
  plainFallback = false,
  onSearchChange,
  onSelectItem,
}: AtlasListSearchProps) {
  const t = ATLAS_TEXT[lang];
  const selectedRef = useRef<HTMLButtonElement | null>(null);

  const stateTotals = useMemo(() => {
    const counts = new Map<string, number>();
    for (const it of items) {
      if (it.nopin && it.st) {
        counts.set(it.st, (counts.get(it.st) ?? 0) + 1);
      }
    }
    return counts;
  }, [items]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const out: { item: AtlasFeatureItem; index: number }[] = [];
    items.forEach((item, index) => {
      if (q) {
        const hay = `${item.name} ${item.hn ?? ''} ${item.st ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return;
      }
      out.push({ item, index });
    });
    return out;
  }, [items, searchQuery]);

  useEffect(() => {
    if (selectedIndex !== null && selectedRef.current) {
      selectedRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  let currentGroup = '';

  return (
    <div className={`atlas-list-wrap${plainFallback ? ' is-fallback' : ''}`}>
      <div className="atlas-search-box">
        <Search size={15} className="atlas-search-icon" aria-hidden="true" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchPlaceholder}
          className={`atlas-search-input${lang === 'hi' ? ' is-deva' : ''}`}
        />
      </div>

      <div className="atlas-list" role="listbox" aria-label={t.title}>
        {loading ? (
          <div className="atlas-list-empty">{t.loadingCategory}</div>
        ) : filteredEntries.length === 0 ? (
          <div className="atlas-list-empty">{t.noResults}</div>
        ) : (
          filteredEntries.map(({ item, index }) => {
            const isSelected = index === selectedIndex;
            let groupHeader: React.ReactNode = null;
            if (item.nopin && item.st && item.st !== currentGroup) {
              currentGroup = item.st;
              groupHeader = (
                <h3 className="atlas-group-heading">
                  {currentGroup} ({stateTotals.get(currentGroup) ?? 0})
                </h3>
              );
            }

            return (
              <React.Fragment key={`${item.name}-${index}`}>
                {groupHeader}
                <button
                  ref={isSelected ? selectedRef : null}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`atlas-list-item${isSelected ? ' is-selected' : ''}${plainFallback ? ' is-fallback-card' : ''}`}
                  onClick={() => onSelectItem(index)}
                >
                  <div className="atlas-item-top">
                    <span className={`atlas-item-name${lang === 'hi' ? ' is-deva' : ''}`}>
                      {getItemName(item, lang)}
                    </span>
                    {!item.nopin && item.st && (
                      <span className="atlas-item-state">{item.st}</span>
                    )}
                  </div>
                  {plainFallback && cleanVerifiedFact(item, lang) && (
                    <p className={`atlas-item-fact${lang === 'hi' ? ' is-deva' : ''}`}>
                      {cleanVerifiedFact(item, lang)}
                    </p>
                  )}
                </button>
              </React.Fragment>
            );
          })
        )}
      </div>
    </div>
  );
}
