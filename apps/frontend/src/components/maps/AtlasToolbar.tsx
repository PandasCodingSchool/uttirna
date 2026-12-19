import { useEffect, useState } from 'react';
import { Compass, Eye, HelpCircle, Languages, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { ATLAS_TEXT, type AtlasLang } from '../../types/atlas';

interface AtlasToolbarProps {
  lang: AtlasLang;
  quizEnabled: boolean;
  quizActive: boolean;
  bordersVisible: boolean;
  webglAvailable?: boolean;
  onToggleQuiz: () => void;
  onToggleBorders: () => void;
  onTopView: () => void;
  onResetView: () => void;
  onToggleLang: () => void;
}

export function AtlasToolbar({
  lang,
  quizEnabled,
  quizActive,
  bordersVisible,
  webglAvailable = true,
  onToggleQuiz,
  onToggleBorders,
  onTopView,
  onResetView,
  onToggleLang,
}: AtlasToolbarProps) {
  const t = ATLAS_TEXT[lang];
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const handleToggleFullscreen = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!document.fullscreenElement) {
      const target = e.currentTarget.closest('.atlas-shell') || document.documentElement;
      await target.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  return (
    <div className="atlas-toolbar" role="toolbar" aria-label="Map controls">
      {webglAvailable && quizEnabled && (
        <button
          type="button"
          className={`atlas-tool-btn${quizActive ? ' is-active' : ''}`}
          aria-pressed={quizActive}
          onClick={onToggleQuiz}
        >
          <HelpCircle size={15} aria-hidden="true" />
          <span className={lang === 'hi' ? 'is-deva' : undefined}>{t.quizMe}</span>
        </button>
      )}

      {webglAvailable && (
        <>
          <button
            type="button"
            className={`atlas-tool-btn${bordersVisible ? ' is-active' : ''}`}
            aria-pressed={bordersVisible}
            onClick={onToggleBorders}
          >
            <Eye size={15} aria-hidden="true" />
            <span className={lang === 'hi' ? 'is-deva' : undefined}>{t.stateBorders}</span>
          </button>

          <button type="button" className="atlas-tool-btn" onClick={onTopView}>
            <Compass size={15} aria-hidden="true" />
            <span className={lang === 'hi' ? 'is-deva' : undefined}>{t.topView}</span>
          </button>

          <button type="button" className="atlas-tool-btn" onClick={onResetView}>
            <RotateCcw size={15} aria-hidden="true" />
            <span className={lang === 'hi' ? 'is-deva' : undefined}>{t.reset}</span>
          </button>

          <button
            type="button"
            className={`atlas-tool-btn${isFullscreen ? ' is-active' : ''}`}
            onClick={handleToggleFullscreen}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? 'Exit full screen' : 'View map in full screen'}
          >
            {isFullscreen ? <Minimize2 size={15} aria-hidden="true" /> : <Maximize2 size={15} aria-hidden="true" />}
            <span>{isFullscreen ? (lang === 'hi' ? 'छोटा करें' : 'Exit') : lang === 'hi' ? 'फुल स्क्रीन' : 'Full screen'}</span>
          </button>
        </>
      )}

      <button
        type="button"
        className="atlas-tool-btn atlas-lang-toggle"
        onClick={onToggleLang}
        aria-label={lang === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
      >
        <Languages size={15} aria-hidden="true" />
        <span className={lang === 'en' ? 'is-deva' : undefined}>{t.langToggle}</span>
      </button>
    </div>
  );
}
