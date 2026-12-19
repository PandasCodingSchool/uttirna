import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@clerk/react';
import { Navbar } from '../components/common/Navbar';
import { StudentLayout } from '../components/student/StudentLayout';
import { StudentLayoutContext } from '../components/student/PersistentStudentLayout';
import {
  AtlasCanvas,
  type AtlasCanvasHandle,
  type AtlasSelectionState,
} from '../components/maps/AtlasCanvas';
import { AtlasTopicSelector } from '../components/maps/AtlasTopicSelector';
import { AtlasListSearch } from '../components/maps/AtlasListSearch';
import { AtlasInfoCard } from '../components/maps/AtlasInfoCard';
import { AtlasToolbar } from '../components/maps/AtlasToolbar';
import { AtlasQuizPanel } from '../components/maps/AtlasQuizPanel';
import { useAtlasQuiz } from '../components/maps/useAtlasQuiz';
import { loadAtlasCategory, loadAtlasMeta } from '../services/atlasDataService';
import {
  ATLAS_CATEGORY_MAP,
  ATLAS_TEXT,
  getCategoryLabel,
  getItemName,
  type AtlasCategoryId,
  type AtlasFeatureItem,
  type AtlasLang,
} from '../types/atlas';
import { cleanVerifiedFact } from '../utils/atlasUtils';
import '../components/maps/maps.css';

function detectInitialAtlasLang(): AtlasLang {
  try {
    const pref = localStorage.getItem('preferred_language')?.trim().toLowerCase();
    if (pref === 'hi') return 'hi';
    const userPref = JSON.parse(localStorage.getItem('user') || '{}')?.preferred_language
      ?.trim()
      ?.toLowerCase();
    if (userPref === 'hi') return 'hi';
  } catch {
    /* localStorage unavailable */
  }
  return 'en';
}

export function MapsPage() {
  const navigate = useNavigate();
  const persistentShell = useContext(StudentLayoutContext);
  const { isLoaded: clerkLoaded, isSignedIn: clerkSignedIn } = useAuth();

  const isAuthenticated = Boolean(
    persistentShell || localStorage.getItem('access_token') || (clerkLoaded && clerkSignedIn),
  );

  const canvasRef = useRef<AtlasCanvasHandle | null>(null);

  const [lang, setLang] = useState<AtlasLang>(detectInitialAtlasLang);
  const [category, setCategory] = useState<AtlasCategoryId>('rivers');
  const [counts, setCounts] = useState<Partial<Record<AtlasCategoryId, number>>>({});
  const [items, setItems] = useState<AtlasFeatureItem[]>([]);
  const [loadingItems, setLoadingItems] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bordersVisible, setBordersVisible] = useState<boolean>(true);
  const [webglAvailable, setWebglAvailable] = useState<boolean>(true);
  const [selection, setSelection] = useState<AtlasSelectionState>({
    index: null,
    fly: false,
    seq: 0,
  });

  const handleNewQuizQuestion = useCallback(() => {
    setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
    canvasRef.current?.resetView(false);
  }, []);

  const { quiz, startQuiz, stopQuiz, answerQuiz } = useAtlasQuiz(items, handleNewQuizQuestion);

  // Load category counts once
  useEffect(() => {
    let active = true;
    loadAtlasMeta()
      .then((meta) => {
        if (active) setCounts(meta.counts);
      })
      .catch((err) => console.error('Failed to load atlas metadata:', err));
    return () => {
      active = false;
    };
  }, []);

  // Load active category items
  useEffect(() => {
    let active = true;
    loadAtlasCategory(category)
      .then((data) => {
        if (!active) return;
        setItems(data);
        setCounts((prev) => ({ ...prev, [category]: data.length }));
        setLoadingItems(false);
      })
      .catch((err) => {
        console.error(`Failed to load category ${category}:`, err);
        if (active) {
          setItems([]);
          setLoadingItems(false);
        }
      });
    return () => {
      active = false;
    };
  }, [category]);

  const handleSelectCategory = useCallback(
    (nextCat: AtlasCategoryId) => {
      stopQuiz();
      setSearchQuery('');
      setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
      if (nextCat !== category) {
        setLoadingItems(true);
        setCategory(nextCat);
      }
      canvasRef.current?.resetView(false);
    },
    [category, stopQuiz],
  );

  const handlePickItem = useCallback(
    (index: number) => {
      if (quiz.active) {
        const targetIdx = answerQuiz(index);
        if (targetIdx !== null) {
          setSelection((prev) => ({ index: targetIdx, fly: false, seq: prev.seq + 1 }));
        }
        return;
      }
      setSelection((prev) => ({ index, fly: true, seq: prev.seq + 1 }));
    },
    [answerQuiz, quiz.active],
  );

  const handleToggleQuiz = useCallback(() => {
    if (quiz.active) {
      stopQuiz();
      setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
      canvasRef.current?.resetView(false);
    } else {
      setSearchQuery('');
      setSelection((prev) => ({ index: null, fly: false, seq: prev.seq + 1 }));
      startQuiz();
      canvasRef.current?.resetView(false);
    }
  }, [quiz.active, startQuiz, stopQuiz]);

  const handleToggleBorders = useCallback(() => {
    setBordersVisible((prev) => !prev);
  }, []);

  const handleTopView = useCallback(() => {
    canvasRef.current?.resetView(true);
  }, []);

  const [activeView, setActiveView] = useState<'hub' | 'india'>('hub');

  const handleResetView = useCallback(() => {
    canvasRef.current?.resetView(false);
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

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

  if (activeView === 'hub') {
    const worldHref =
      typeof window !== 'undefined' && window.location.port === '3000'
        ? 'http://localhost:4321/maps/maritime-chokepoints'
        : '/maps/maritime-chokepoints';
    return (
      <StudentLayout pageTitle="Maps">
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '24px 16px' }}>
          <h1 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 800, color: '#10222C' }}>
            Interactive UPSC Maps
          </h1>
          <p style={{ margin: '0 0 24px', fontSize: 14, color: '#5B6E7B' }}>
            Choose an interactive map module to study geography, rivers, parks, and strategic maritime chokepoints.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            <button
              type="button"
              onClick={() => setActiveView('india')}
              style={{
                textAlign: 'left',
                background: '#FFFFFF',
                border: '1px solid #DCE5EA',
                borderRadius: 12,
                padding: 24,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                boxShadow: '0 1px 2px rgba(16,34,44,0.04)',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: '#1F7F77', textTransform: 'uppercase' }}>
                3D Interactive Atlas
              </span>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#10222C' }}>India 3D Atlas</span>
              <span style={{ fontSize: 13, color: '#5B6E7B', lineHeight: 1.5 }}>
                Rivers, lakes, national parks, wildlife sanctuaries, mountain passes, peaks, dams, Ramsar sites, and tiger reserves.
              </span>
              <span style={{ marginTop: 4, fontSize: 13, fontWeight: 700, color: '#1F7F77' }}>
                Open India 3D Atlas →
              </span>
            </button>

            <a
              href={worldHref}
              style={{
                textAlign: 'left',
                background: '#FFFFFF',
                border: '1px solid #DCE5EA',
                borderRadius: 12,
                padding: 24,
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                boxShadow: '0 1px 2px rgba(16,34,44,0.04)',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: '#1F7F77', textTransform: 'uppercase' }}>
                World Geography • UPSC Prelims
              </span>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#10222C' }}>
                Maritime Chokepoints, Straits &amp; Canals
              </span>
              <span style={{ fontSize: 13, color: '#5B6E7B', lineHeight: 1.5 }}>
                Strait of Hormuz, Malacca, Bab-el-Mandeb, Bosporus, Gibraltar, Suez Canal, Panama Canal, and Bering Strait.
              </span>
              <span style={{ marginTop: 4, fontSize: 13, fontWeight: 700, color: '#1F7F77' }}>
                Open World Chokepoints →
              </span>
            </a>
          </div>
        </div>
      </StudentLayout>
    );
  }

  const content = webglAvailable ? (
    <div className="atlas-shell">
      <AtlasCanvas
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

      <section className="atlas-side-panel" aria-label={t.title}>
        <div className="atlas-side-head">
          <h1 className={`atlas-side-title${lang === 'hi' ? ' is-deva' : ''}`}>{t.title}</h1>
          <a
            href={
              typeof window !== 'undefined' && window.location.port === '3000'
                ? 'http://localhost:4321/maps/maritime-chokepoints'
                : '/maps/maritime-chokepoints'
            }
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              marginTop: 6,
              fontSize: 12,
              fontWeight: 700,
              color: '#1F7F77',
              textDecoration: 'none',
            }}
          >
            World: Maritime Chokepoints →
          </a>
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
      </section>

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
  ) : (
    <div className="atlas-fallback-shell">
      <div className="atlas-fallback-inner">
        <div className="u-card atlas-fallback-banner">
          <div>
            <h1 className={`atlas-side-title${lang === 'hi' ? ' is-deva' : ''}`}>
              {t.webglUnavailableTitle}
            </h1>
            <p className={`atlas-side-sub${lang === 'hi' ? ' is-deva' : ''}`}>
              {t.webglUnavailableSub}
            </p>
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

        <div className="u-card atlas-fallback-card">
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
            onSelectItem={(idx) =>
              setSelection((prev) => ({ index: idx, fly: false, seq: prev.seq + 1 }))
            }
          />
        </div>
      </div>
    </div>
  );

  if (isAuthenticated) {
    return <StudentLayout pageTitle="Maps">{content}</StudentLayout>;
  }

  return (
    <div className="atlas-guest-root">
      <Navbar onLogin={() => navigate('/signin')} onSignup={() => navigate('/signup')} />
      {content}
    </div>
  );
}
