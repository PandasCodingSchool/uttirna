import { useState } from 'react';
import { createPortal } from 'react-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Bookmark, Flag, Loader2 } from 'lucide-react';
import { getOptionText, getPassageText, getQuestionText, isQuestionShownInEnglish } from '../exam/ExamQuestionCard';
import { ConfidenceSelector } from '../exam/ConfidenceSelector';
import { ReportQuestionModal } from '../exam/ReportQuestionModal';
import { QuestionAssetImages } from '../common/QuestionAssetImages';
import { getLanguageOption } from '../../constants/languages';
import { useExamText } from '../../i18n/examText';
import { extractCanonicalExamName, formatEnum } from '../../utils/formatEnum';
import { TEXT_SIZES as SIZES, TEXT_SIZE_KEY as SIZE_KEY, readLineSpacing, readShowBoth } from '../student/settings/readingPrefs';
import type { ConfidenceLevel, RevealAnswerResponse } from '../../types/exam';


const optionLetter = (raw: unknown, index: number) =>
  String(raw ?? '').replace(/[().\s]/g, '').toUpperCase() || String.fromCharCode(65 + index);

interface Props {
  question: any;
  index: number;
  total: number;
  language: string;
  secondaryLanguage?: string | null;
  onLanguageChange: (code: string) => void;
  selectedOptionId: number | string | null;
  selectedOptionLabel: string | null;
  revealResult: RevealAnswerResponse | null;
  isRevealing: boolean;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onSelectOption: (optionId: number | string, optionLabel: string) => void;
  confidence: ConfidenceLevel | null;
  onConfidenceChange: (value: ConfidenceLevel | null) => void;
  onCheckAnswer: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSimilar: () => void;
}

export function PracticeQuestionCard(p: Props) {
  const { t } = useExamText();
  const { question: q, language, revealResult } = p;
  const [reporting, setReporting] = useState(false);
  const [size, setSize] = useState(() => Number(localStorage.getItem(SIZE_KEY)) || 100);

  const resize = (step: number) => {
    const next = SIZES[Math.min(SIZES.length - 1, Math.max(0, SIZES.indexOf(size) + step))] ?? 100;
    setSize(next);
    localStorage.setItem(SIZE_KEY, String(next));
  };

  const passage = getPassageText(q, language);
  const text = getQuestionText(q, language);
  // "Show both languages": the second language under the English text, when the question has it.
  const second = language === 'en' && p.secondaryLanguage && p.secondaryLanguage !== 'en' && readShowBoth() && !isQuestionShownInEnglish(q, p.secondaryLanguage)
    ? getQuestionText(q, p.secondaryLanguage)
    : '';
  const lineHeight = readLineSpacing().value;
  const shownInEnglish = !!text.trim() && isQuestionShownInEnglish(q, language);
  const difficulty = String(q.difficulty || 'MEDIUM').toUpperCase();
  const exam = q.exam_name ? extractCanonicalExamName(q.exam_name) : '';
  const year = q.source_year || q.exam_year || q.year;
  const meta = [
    q.subject_name || q.subject,
    q.topic_name || q.topic,
    [exam, year].filter(Boolean).join(' '),
  ].filter(Boolean);
  const isLast = p.index >= p.total - 1;

  return (
    <section className="u-card pq-card">
      <div className="pq-top">
        <span className="pq-kind">Practice · untimed</span>
        <div className="pq-tools">
          {p.secondaryLanguage && p.secondaryLanguage !== 'en' && (
            <div className="pq-pill" role="radiogroup" aria-label="Question language" data-testid="exam-language">
              {['en', p.secondaryLanguage].map((code) => (
                <button
                  key={code}
                  type="button"
                  role="radio"
                  aria-checked={language === code}
                  data-testid={`exam-language-${code}`}
                  title={`Show questions in ${getLanguageOption(code).name}`}
                  onClick={() => language !== code && p.onLanguageChange(code)}
                >
                  {code === 'en' ? 'EN' : getLanguageOption(code).nativeName}
                </button>
              ))}
            </div>
          )}
          <div className="pq-pill">
            <button type="button" onClick={() => resize(-1)} disabled={size === SIZES[0]} aria-label="Smaller text">A−</button>
            <span>{size}%</span>
            <button type="button" onClick={() => resize(1)} disabled={size === SIZES[SIZES.length - 1]} aria-label="Larger text">A+</button>
          </div>
          <button
            type="button"
            className="pq-icon"
            onClick={p.onToggleBookmark}
            title={p.isBookmarked ? t('removeBookmark') : t('bookmarkQuestion')}
            aria-label={p.isBookmarked ? t('removeBookmark') : t('bookmarkQuestion')}
            aria-pressed={p.isBookmarked}
          >
            <Bookmark size={19} fill={p.isBookmarked ? 'currentColor' : 'none'} />
          </button>
          <button type="button" className="pq-icon" onClick={() => setReporting(true)} title={t('reportProblem')} aria-label={t('reportProblem')}>
            <Flag size={19} />
          </button>
        </div>
      </div>

      <div className="pq-meta">
        <span>{[...meta, `${p.index + 1} of ${p.total}`].join(' · ')}</span>
        <span className={`pq-level ${difficulty.toLowerCase()}`}>{formatEnum(difficulty)}</span>
        <span className="pq-level">+{q.marks ?? 2} / −{q.negative_marks ?? 0.66}</span>
      </div>

      <div style={{ fontSize: `${size}%`, '--pq-line': lineHeight } as React.CSSProperties}>
        {shownInEnglish && (
          <div role="note" data-testid="not-in-language" className="pq-notice">
            {t('notInLanguage', { language: getLanguageOption(language).name })}
          </div>
        )}
        {passage && (
          <div className="pq-passage pq-text"><ReactMarkdown remarkPlugins={[remarkGfm]}>{passage}</ReactMarkdown></div>
        )}
        <div className="pq-text"><ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown></div>
        {!!second.trim() && second !== text && (
          <div className="pq-text pq-second" lang={p.secondaryLanguage ?? undefined}><ReactMarkdown remarkPlugins={[remarkGfm]}>{second}</ReactMarkdown></div>
        )}
        <QuestionAssetImages assets={q.assets} />

        <div className="pq-options">
          {(q.options || []).map((opt: any, i: number) => {
            const letter = optionLetter(opt.option_label || opt.label, i);
            const id = opt.option_id || opt.id || letter;
            const selected = p.selectedOptionId === id || p.selectedOptionLabel === letter;
            const correct = !!revealResult && (revealResult.correct_option_id === id || revealResult.correct_option_label === letter);
            const state = correct ? 'correct' : revealResult && selected ? 'wrong' : selected ? 'selected' : '';
            return (
              <button
                key={id}
                type="button"
                className={`pq-option ${state}`}
                aria-pressed={selected}
                disabled={!!revealResult}
                onClick={() => p.onSelectOption(id, letter)}
              >
                <span className="pq-letter">({letter.toLowerCase()})</span>
                <span className="pq-option-text">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ p: ({ children }) => <span>{children}</span> }}>
                    {getOptionText(opt, language, i, q)}
                  </ReactMarkdown>
                </span>
                {correct && <span className="pq-verdict">✓ {selected ? 'Correct · your answer' : 'Correct'}</span>}
                {state === 'wrong' && <span className="pq-verdict">✕ Your answer</span>}
              </button>
            );
          })}
        </div>
      </div>

      {!revealResult && (
        <div className="pq-confidence">
          <ConfidenceSelector value={p.confidence} onChange={p.onConfidenceChange} disabled={!p.selectedOptionId} />
        </div>
      )}

      <div className="pq-foot">
        <button type="button" className="u-btn" onClick={p.onPrev} disabled={p.index === 0}>Previous</button>
        <span style={{ flex: 1 }} />
        <button type="button" className="u-btn" onClick={p.onSimilar}>Similar questions</button>
        {!revealResult && (
          <button type="button" className="u-btn u-btn-primary" onClick={p.onCheckAnswer} disabled={!p.selectedOptionId || p.isRevealing}>
            {p.isRevealing && <Loader2 size={15} className="spin-loader" />}
            {t('submitAndShowSolution')}
          </button>
        )}
        <button type="button" className={`u-btn${revealResult ? ' u-btn-primary' : ''}`} onClick={p.onNext} disabled={isLast}>
          Next question
        </button>
      </div>

      {reporting &&
        createPortal(<ReportQuestionModal questionId={q.question_id ?? q.id} onClose={() => setReporting(false)} />, document.body)}
    </section>
  );
}
