import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AtlasCanvasHandle, AtlasSelectionState } from '@app/components/maps/AtlasCanvas';
import { AtlasTopicSelector } from '@app/components/maps/AtlasTopicSelector';
import { AtlasListSearch } from '@app/components/maps/AtlasListSearch';
import { AtlasInfoCard } from '@app/components/maps/AtlasInfoCard';
import { AtlasToolbar } from '@app/components/maps/AtlasToolbar';
import { AtlasQuizPanel } from '@app/components/maps/AtlasQuizPanel';
import { useAtlasQuiz } from '@app/components/maps/useAtlasQuiz';
import { Spinner } from '@app/components/common/Spinner';
import { loadAtlasCategory } from '@app/services/atlasDataService';
import {
  ATLAS_CATEGORY_MAP,
  ATLAS_TEXT,
  getCategoryLabel,
  getItemName,
  type AtlasCategoryId,
  type AtlasFeatureItem,
  type AtlasLang,
} from '@app/types/atlas';
import {
  ATLAS_SEO_BY_SLUG,
  buildAtlasPath,
  cleanVerifiedFact,
  computeItemSlugs,
  findItemIndexBySlug,
} from '@app/utils/atlasUtils';
import '@app/components/maps/maps.css';

const LazyAtlasCanvas = lazy(() =>
  import('@app/components/maps/AtlasCanvas').then((m) => ({ default: m.AtlasCanvas })),
);

export interface AtlasSeoIslandProps {
  initialLang: AtlasLang;
  initialCategory: AtlasCategoryId;
  initialItemSlug?: string | null;
  initialCounts: Partial<Record<AtlasCategoryId, number>>;
}

function parseAtlasUrl(pathname: string): {
  lang: AtlasLang;
  category: AtlasCategoryId | null;
  itemSlug: string | null;
} {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const isHi = clean === '/hi/maps' || clean.startsWith('/hi/maps/');
  const rest = isHi ? clean.slice('/hi/maps'.length) : clean.slice('/maps'.length);
  const parts = rest.split('/').filter(Boolean);
  const catMeta = parts[0] ? ATLAS_SEO_BY_SLUG[parts[0]] : undefined;
  return {
    lang: isHi ? 'hi' : 'en',
    category: catMeta ? catMeta.id : null,
    itemSlug: parts[1] ? decodeURIComponent(parts[1]) : null,
  };
}

export default function AtlasSeoIsland({
  initialLang,
  initialCategory,
  initialItemSlug = null,
  initialCounts,
}: AtlasSeoIslandProps) {
  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<AtlasCanvasHandle | null>(null);
  const pendingSlugRef = useRef<string | null>(initialItemSlug);

  const [lang, setLang] = useState<AtlasLang>(initialLang);
  const [category, setCategory] = useState<AtlasCategoryId>(initialCategory);
  const [counts, setCounts] = useState<Partial<Record<AtlasCategoryId, number>>>(initialCounts);
  const [items, setItems] = useState<AtlasFeatureItem[]>([]);
  const [loadingItems, setLoadingItems] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bordersVisible, setBordersVisible] = useState<boolean>(true);
  const [webglAvailable, setWebglAvailable] = useState<boolean>(true);
  const [activate3D, setActivate3D] = useState<boolean>(false);
  const [selection, setSelection] = useState<AtlasSelectionState>({
    index: null,
    fly: false,
    seq: 0,
  });

  const itemSlugs = useMemo(() => computeItemSlugs(items), [items]);

  // Progressive 3D activation: immediate on item deep-links, idle on desktop, tap-to-load on mobile
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (initialItemSlug) {
      const id = window.setTimeout(() => setActivate3D(true), 0);
      return () => window.clearTimeout(id);
    }
    if (window.innerWidth > 768) {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (ric) {
        const id = ric(() => setActivate3D(true), { timeout: 1200 });
        return () => cic?.(id);
      }
      const t = window.setTimeout(() => setActivate3D(true), 250);
      return () => window.clearTimeout(t);
    }
  }, [initialItemSlug]);

  const handleNewQuizQuestion = useCallback(() => {
    setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
    canvasRef.current?.resetView(false);
  }, []);

  const { quiz, startQuiz, stopQuiz, answerQuiz } = useAtlasQuiz(items, handleNewQuizQuestion);

  // Load active category JSON items on the client
  useEffect(() => {
    let active = true;
    loadAtlasCategory(category)
      .then((data) => {
        if (!active) return;
        setItems(data);
        setCounts((prev) => ({ ...prev, [category]: data.length }));
        setLoadingItems(false);

        const targetSlug = pendingSlugRef.current;
        if (targetSlug) {
          const idx = findItemIndexBySlug(data, targetSlug);
          if (idx !== -1) {
            setSelection((prev) => ({ index: idx, fly: true, seq: prev.seq + 1 }));
          }
          pendingSlugRef.current = null;
        }
      })
      .catch((err) => {
        console.error(`Failed to load atlas category ${category}:`, err);
        if (active) {
          setItems([]);
          setLoadingItems(false);
        }
      });
    return () => {
      active = false;
    };
  }, [category]);

  const pushUrl = useCallback(
    (nextLang: AtlasLang, nextCat: AtlasCategoryId, nextItemSlug: string | null) => {
      if (typeof window === 'undefined') return;
      const targetPath = buildAtlasPath(nextLang, nextCat, nextItemSlug);
      if (window.location.pathname !== targetPath) {
        window.history.pushState(
          { lang: nextLang, category: nextCat, itemSlug: nextItemSlug },
          '',
          targetPath,
        );
      }
    },
    [],
  );

  // Intercept clicks on static HTML item anchors (`[data-atlas-item-slug]`) so clicking an item below selects & flies on the 3D map
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onDocClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[data-atlas-item-slug]',
      );
      if (!anchor || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const slug = anchor.dataset.atlasItemSlug;
      const catAttr = anchor.dataset.atlasCategory as AtlasCategoryId | undefined;
      if (!slug) return;

      e.preventDefault();
      setActivate3D(true);
      stopQuiz();

      if (catAttr && catAttr !== category) {
        pendingSlugRef.current = slug;
        setLoadingItems(true);
        setCategory(catAttr);
        pushUrl(lang, catAttr, slug);
      } else {
        const idx = findItemIndexBySlug(items, slug);
        if (idx !== -1) {
          setSelection((prev) => ({ index: idx, fly: true, seq: prev.seq + 1 }));
          pushUrl(lang, category, itemSlugs[idx] ?? slug);
        }
      }
      stageWrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [category, itemSlugs, items, lang, pushUrl, stopQuiz]);

  // Browser Back / Forward URL sync
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const parsed = parseAtlasUrl(window.location.pathname);
      stopQuiz();
      setLang(parsed.lang);
      const nextCat = parsed.category ?? 'rivers';
      if (nextCat !== category) {
        pendingSlugRef.current = parsed.itemSlug;
        setLoadingItems(true);
        setCategory(nextCat);
      } else if (parsed.itemSlug) {
        const idx = findItemIndexBySlug(items, parsed.itemSlug);
        setSelection((prev) => ({
          index: idx !== -1 ? idx : null,
          fly: idx !== -1,
          seq: prev.seq + 1,
        }));
      } else {
        setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
        canvasRef.current?.resetView(false);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [category, items, stopQuiz]);

  const handleSelectCategory = useCallback(
    (nextCat: AtlasCategoryId) => {
      stopQuiz();
      setSearchQuery('');
      pendingSlugRef.current = null;
      setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
      if (nextCat !== category) {
        setLoadingItems(true);
        setCategory(nextCat);
      }
      canvasRef.current?.resetView(false);
      pushUrl(lang, nextCat, null);
    },
    [category, lang, pushUrl, stopQuiz],
  );

  const handlePickItem = useCallback(
    (index: number) => {
      setActivate3D(true);
      if (quiz.active) {
        const targetIdx = answerQuiz(index);
        if (targetIdx !== null) {
          setSelection((prev) => ({ index: targetIdx, fly: false, seq: prev.seq + 1 }));
        }
        return;
      }
      setSelection((prev) => ({ index, fly: true, seq: prev.seq + 1 }));
      const slug = itemSlugs[index];
      if (slug) {
        pushUrl(lang, category, slug);
      }
    },
    [answerQuiz, category, itemSlugs, lang, pushUrl, quiz.active],
  );

  const handleToggleQuiz = useCallback(() => {
    setActivate3D(true);
    if (quiz.active) {
      stopQuiz();
      setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
      canvasRef.current?.resetView(false);
    } else {
      setSearchQuery('');
      setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
      pushUrl(lang, category, null);
      startQuiz();
      canvasRef.current?.resetView(false);
    }
  }, [category, lang, pushUrl, quiz.active, startQuiz, stopQuiz]);

  const handleToggleBorders = useCallback(() => {
    setActivate3D(true);
    setBordersVisible((prev) => !prev);
  }, []);

  const handleTopView = useCallback(() => {
    setActivate3D(true);
    canvasRef.current?.resetView(true);
  }, []);

  const handleResetView = useCallback(() => {
    setActivate3D(true);
    canvasRef.current?.resetView(false);
  }, []);

  const handleToggleLang = useCallback(() => {
    const nextLang: AtlasLang = lang === 'en' ? 'hi' : 'en';
    setLang(nextLang);
    const currentSlug = selection.index !== null ? (itemSlugs[selection.index] ?? null) : null;
    pushUrl(nextLang, category, currentSlug);
  }, [category, itemSlugs, lang, pushUrl, selection.index]);

  const handleWebGLUnavailable = useCallback(() => {
    stopQuiz();
    setWebglAvailable(false);
  }, [stopQuiz]);

  const activeCatConfig = ATLAS_CATEGORY_MAP[category];
  const t = ATLAS_TEXT[lang];

  const infoContent = useMemo(() => {
    if (quiz.active) {
      if (quiz.feedback) {
        const picked = items[quiz.feedback.pickedIndex];
        const target = items[quiz.feedback.targetIndex];
        const pickedPart = quiz.feedback.ok
          ? ''
          : `${t.youPickedPrefix}${picked ? getItemName(picked, lang) : ''}. `;
        const targetPart = `${t.highlightedPrefix}${target ? getItemName(target, lang) : ''}. `;
        const scorePart = `${t.scorePrefix}${quiz.score}/${quiz.attempts}`;
        return {
          title: quiz.feedback.ok ? t.correctTitle : t.wrongTitle,
          body: `${pickedPart}${targetPart}${scorePart}`,
          stateBadge: undefined,
          tone: quiz.feedback.ok ? ('correct' as const) : ('wrong' as const),
        };
      }
      const target = quiz.targetIndex !== null ? items[quiz.targetIndex] : undefined;
      return {
        title: `${t.findPrefix}${target ? getItemName(target, lang) : ''}`,
        body: `${t.tapOnMapScore}${quiz.score}/${quiz.attempts}`,
        stateBadge: undefined,
        tone: 'default' as const,
      };
    }

    if (selection.index !== null && items[selection.index]) {
      const sel = items[selection.index];
      return {
        title: getItemName(sel, lang),
        body: cleanVerifiedFact(sel, lang),
        stateBadge: sel.st,
        tone: 'default' as const,
      };
    }

    return {
      title: getCategoryLabel(activeCatConfig, lang),
      body: t.defaultPrompt,
      stateBadge: undefined,
      tone: 'default' as const,
    };
  }, [activeCatConfig, items, lang, quiz, selection.index, t]);

  if (!webglAvailable) {
    return (
      <div ref={stageWrapRef} className="u-card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
          <div>
            <strong className={lang === 'hi' ? 'is-deva' : undefined}>{t.webglUnavailableTitle}</strong>
            <div className={`u-muted${lang === 'hi' ? ' is-deva' : ''}`}>{t.webglUnavailableSub}</div>
          </div>
          <AtlasToolbar
            lang={lang}
            quizEnabled={false}
            quizActive={false}
            bordersVisible={false}
            webglAvailable={false}
            onToggleQuiz={handleToggleQuiz}
            onToggleBorders={handleToggleBorders}
            onTopView={handleTopView}
            onResetView={handleResetView}
            onToggleLang={handleToggleLang}
          />
        </div>
        <AtlasTopicSelector
          activeCategory={category}
          counts={counts}
          lang={lang}
          onSelectCategory={handleSelectCategory}
        />
        <AtlasListSearch
          items={items}
          selectedIndex={selection.index}
          searchQuery={searchQuery}
          lang={lang}
          loading={loadingItems}
          plainFallback
          onSearchChange={setSearchQuery}
          onSelectItem={handlePickItem}
        />
      </div>
    );
  }

  return (
    <div ref={stageWrapRef} className="atlas-shell atlas-seo-stage">
      {activate3D ? (
        <Suspense
          fallback={
            <div className="atlas-static-preview">
              <img
                src="/images/india-atlas-preview.svg"
                alt={lang === 'hi' ? 'भारत का मानचित्र' : 'Map of India'}
                width={640}
                height={707}
                className="atlas-static-img"
              />
              <div className="atlas-loading-overlay" role="status">
                <Spinner size={36} />
                <span className={`atlas-loading-text${lang === 'hi' ? ' is-deva' : ''}`}>
                  {t.loadingMap}
                </span>
              </div>
            </div>
          }
        >
          <LazyAtlasCanvas
            ref={canvasRef}
            category={category}
            items={items}
            selection={selection}
            lang={lang}
            bordersVisible={bordersVisible}
            quizActive={quiz.active}
            quizLocked={quiz.locked}
            onPickFromMap={handlePickItem}
            onWebGLUnavailable={handleWebGLUnavailable}
          />
        </Suspense>
      ) : (
        <div className="atlas-static-preview">
          <img
            src="/images/india-atlas-preview.svg"
            alt={lang === 'hi' ? 'भारत का मानचित्र — राज्य सीमाओं सहित' : 'Map of India with state boundaries'}
            width={640}
            height={707}
            fetchPriority="high"
            decoding="async"
            className="atlas-static-img"
          />
          <button
            type="button"
            className="u-btn u-btn-primary atlas-activate-btn"
            onClick={() => setActivate3D(true)}
          >
            {lang === 'hi' ? '3D इंटरैक्टिव मानचित्र खोलें' : 'Explore interactive 3D map'}
          </button>
        </div>
      )}

      <div className="atlas-side-panel" role="region" aria-label={t.title}>
        <div className="atlas-side-head">
          <div className={`atlas-side-title${lang === 'hi' ? ' is-deva' : ''}`}>{t.title}</div>
          <p className={`atlas-side-sub${lang === 'hi' ? ' is-deva' : ''}`}>{t.subtitle}</p>
        </div>

        <AtlasTopicSelector
          activeCategory={category}
          counts={counts}
          lang={lang}
          onSelectCategory={handleSelectCategory}
        />

        {quiz.active ? (
          <AtlasQuizPanel
            quiz={quiz}
            items={items}
            lang={lang}
            onExitQuiz={handleToggleQuiz}
          />
        ) : (
          <AtlasListSearch
            items={items}
            selectedIndex={selection.index}
            searchQuery={searchQuery}
            lang={lang}
            loading={loadingItems}
            onSearchChange={setSearchQuery}
            onSelectItem={handlePickItem}
          />
        )}
      </div>

      <AtlasToolbar
        lang={lang}
        quizEnabled={activeCatConfig.quizEnabled}
        quizActive={quiz.active}
        bordersVisible={bordersVisible}
        onToggleQuiz={handleToggleQuiz}
        onToggleBorders={handleToggleBorders}
        onTopView={handleTopView}
        onResetView={handleResetView}
        onToggleLang={handleToggleLang}
      />

      <AtlasInfoCard
        title={infoContent.title}
        body={infoContent.body}
        stateBadge={infoContent.stateBadge}
        accentColor={activeCatConfig.colorHex}
        lang={lang}
        tone={infoContent.tone}
      />
    </div>
  );
}
