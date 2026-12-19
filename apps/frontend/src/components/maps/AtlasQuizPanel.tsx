import {
  ATLAS_TEXT,
  getItemName,
  type AtlasFeatureItem,
  type AtlasLang,
} from '../../types/atlas';
import type { QuizState } from './useAtlasQuiz';

interface AtlasQuizPanelProps {
  quiz: QuizState;
  items: AtlasFeatureItem[];
  lang: AtlasLang;
  onExitQuiz: () => void;
}

export function AtlasQuizPanel({ quiz, items, lang, onExitQuiz }: AtlasQuizPanelProps) {
  if (!quiz.active || quiz.targetIndex === null) return null;
  const t = ATLAS_TEXT[lang];
  const target = items[quiz.targetIndex];
  const targetName = target ? getItemName(target, lang) : '';

  return (
    <div className="atlas-quiz-panel">
      <div className="atlas-quiz-score-row">
        <span className="u-badge amber">
          {t.scorePrefix}
          {quiz.score}/{quiz.attempts}
        </span>
        <button type="button" className="u-link atlas-quiz-exit" onClick={onExitQuiz}>
          {t.exitQuiz}
        </button>
      </div>
      <div className={`atlas-quiz-target${lang === 'hi' ? ' is-deva' : ''}`}>
        <span className="atlas-quiz-find">{t.findPrefix}</span>
        <strong>{targetName}</strong>
      </div>
      <p className={`atlas-quiz-hint${lang === 'hi' ? ' is-deva' : ''}`}>
        {t.quizPromptBanner}
      </p>
    </div>
  );
}
