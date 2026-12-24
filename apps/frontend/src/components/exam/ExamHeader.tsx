import React from 'react';
import { Clock, ChevronRight, Focus, Minimize2, SlidersHorizontal, Lightbulb, Globe } from 'lucide-react';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { getLanguageOption, SUPPORTED_LANGUAGES } from '../../constants/languages';
import { useExamText } from '../../i18n/examText';

interface ExamHeaderProps {
  examTitle: string;
  paperSubtitle: string;
  timeLeft: number;
  language: string;
  isSubmitting?: boolean;
  showSubmitButton?: boolean;
  showTimer?: boolean;
  topicName?: string;
  subtopicName?: string;
  parentBreadcrumb?: string;
  onBack?: () => void;
  onSubmitClick?: () => void;
  focusMode?: boolean;
  onToggleFocusMode?: () => void;
  onFilterClick?: () => void;
  onRecsClick?: () => void;
  recsCount?: number;
  /** The profile's secondary language; with onLanguageChange the badge switches English ⇄ it. */
  secondaryLanguage?: string | null;
  onLanguageChange?: (language: string) => void;
}

export function ExamHeader({
  examTitle,
  paperSubtitle,
  timeLeft,
  language,
  isSubmitting = false,
  showSubmitButton = true,
  showTimer = true,
  topicName,
  subtopicName,
  parentBreadcrumb,
  onBack,
  onSubmitClick,
  focusMode = false,
  onToggleFocusMode,
  onFilterClick,
  onRecsClick,
  recsCount,
  secondaryLanguage,
  onLanguageChange,
}: ExamHeaderProps) {
  const isAuth = !!(localStorage.getItem('access_token') && localStorage.getItem('user'));
  const rootBreadcrumb = parentBreadcrumb || (isAuth ? 'Dashboard' : 'Home');
  const { isMobile, isTabletOrBelow } = useBreakpoint();
  const { t } = useExamText();

  // One height for every header control so the select, icon buttons and Submit line up
  // (the touch-target class would otherwise stretch only the buttons to 44px).
  const controlSize = isTabletOrBelow ? 36 : 34;
  const controlBox = { height: controlSize, minHeight: controlSize, boxSizing: 'border-box' as const };

  const isCriticalTime = timeLeft < 120; // < 2 mins

  const timerColor = isCriticalTime ? 'var(--danger)' : '#7A4F00';
  const timerBg = isCriticalTime ? '#FBEAE9' : '#FDF1D8';

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <header
      className="exam-top-header"
      style={{
        height: 60,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border-color)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 clamp(12px, 3vw, 24px)',
        boxSizing: 'border-box',
        fontFamily: "'Manrope', 'Mukta', -apple-system, system-ui, sans-serif",
      }}
    >
      {/* Left: Brand Logo & Paper Metadata */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(6px, 1.5vw, 12px)',
          minWidth: 0,
          flex: isMobile ? '0 0 auto' : 1,
        }}
      >
        <img
          src="/logo.svg"
          alt="Uttirna"
          style={{
            width: 32,
            height: 32,
            objectFit: 'contain',
            flexShrink: 0,
          }}
        />

        {!isTabletOrBelow && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            {/* Breadcrumb Trail */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 'clamp(12px, 2.5vw, 14px)',
                color: 'var(--text-muted)',
                fontWeight: 500,
                fontFamily: "'Manrope', 'Mukta', sans-serif",
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              <button
                type="button"
                onClick={onBack}
                className="touch-target"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--ink-black)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: 'inherit',
                  fontFamily: "'Manrope', 'Mukta', sans-serif",
                  textDecoration: 'none',
                  transition: 'opacity 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.7';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
                title={`Return to ${rootBreadcrumb}`}
              >
                {rootBreadcrumb}
              </button>

              {topicName && (
                <>
                  <ChevronRight size={13} color="#9FB0BC" />
                  <span style={{ color: 'var(--ink-black)', fontWeight: 600 }}>
                    {topicName}
                  </span>
                </>
              )}

              {subtopicName && subtopicName !== 'Choose Subtopic' && subtopicName !== topicName && (
                <>
                  <ChevronRight size={13} color="#9FB0BC" />
                  <span style={{ color: 'var(--primary-red)', fontWeight: 600 }}>{subtopicName}</span>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Center: Precision Clock Module */}
      {showTimer && (
        <div
          className="exam-timer-center"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            borderRadius: 'var(--radius)',
            backgroundColor: timerBg,
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            padding: '4px 14px',
            // Phones: the timer is in normal flow; auto margins centre it between logo and controls
            ...(isTabletOrBelow && { margin: '0 auto', flexShrink: 0 }),
          }}
        >
          <Clock size={14} color={timerColor} />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {!isTabletOrBelow && (
              <span
                style={{
                  fontSize: 8,
                  color: timerColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {t('timeRemaining')}
              </span>
            )}
            <span
              style={{
                fontSize: 'clamp(13px, 2.5vw, 15.5px)',
                fontWeight: 800,
                color: timerColor,
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: '0.04em',
              }}
            >
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      )}

      {/* Right: Controls & Language Selector & Submit CTA */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(6px, 1.2vw, 10px)',
          flex: isTabletOrBelow ? '0 0 auto' : 1,
          justifyContent: 'flex-end',
          minWidth: 0,
        }}
      >
        {/* The session's language: English (primary), switchable to the profile's secondary language */}
        {secondaryLanguage && secondaryLanguage !== 'en' && onLanguageChange ? (
          <div
            data-testid="exam-language"
            role="radiogroup"
            aria-label="Question language"
            style={{
              display: 'flex',
              alignItems: 'stretch',
              padding: 2,
              gap: 2,
              backgroundColor: 'var(--bg-card)',
              border: '1px solid #C5D2DA',
              borderRadius: 'var(--radius)',
              ...controlBox,
              flexShrink: 0,
            }}
          >
            {['en', secondaryLanguage].map((code) => {
              const option = getLanguageOption(code);
              const active = language === code;
              return (
                <button
                  key={code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  data-testid={`exam-language-${code}`}
                  onClick={() => !active && onLanguageChange(code)}
                  title={`Show questions in ${option.name}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '0 8px',
                    border: 'none',
                    borderRadius: 'calc(var(--radius) - 1px)',
                    backgroundColor: active ? '#E1F1EF' : 'transparent',
                    color: active ? '#155C56' : 'var(--text-secondary)',
                    fontSize: 'clamp(11px, 2vw, 12.5px)',
                    fontWeight: 700,
                    fontFamily: "'Manrope', 'Mukta', sans-serif",
                    cursor: active ? 'default' : 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {code === 'en' && !isMobile && <Globe size={13} style={{ flexShrink: 0 }} />}
                  {/* Phones only have room for a short label */}
                  <span>{code === 'en' ? (isMobile ? 'EN' : option.name) : option.nativeName}</span>
                </button>
              );
            })}
          </div>
        ) : onLanguageChange ? (
          <label
            data-testid="exam-language"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              backgroundColor: 'var(--bg-card)',
              border: '1px solid #C5D2DA',
              borderRadius: 'var(--radius)',
              padding: '0 8px',
              ...controlBox,
              color: 'var(--ink-black)',
              flexShrink: 0,
              fontSize: 'clamp(11px, 2vw, 12.5px)',
              fontWeight: 600,
              fontFamily: "'Manrope', 'Mukta', sans-serif",
              cursor: 'pointer',
            }}
            title="Switch question language"
          >
            {!isMobile && <Globe size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />}
            <select
              data-testid="exam-language-select"
              aria-label="Question language"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--ink-black)',
                fontSize: 'clamp(11px, 2vw, 12.5px)',
                fontWeight: 600,
                fontFamily: "'Manrope', 'Mukta', sans-serif",
                cursor: 'pointer',
                outline: 'none',
                paddingRight: 2,
              }}
            >
              {SUPPORTED_LANGUAGES.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {isMobile ? opt.nativeName : `${opt.nativeName} (${opt.name})`}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <div
            data-testid="exam-language"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              backgroundColor: 'var(--bg-card)',
              border: '1px solid #C5D2DA',
              borderRadius: 'var(--radius)',
              padding: '0 8px',
              ...controlBox,
              color: 'var(--ink-black)',
              flexShrink: 0,
              fontSize: 'clamp(11px, 2vw, 12.5px)',
              fontWeight: 600,
              fontFamily: "'Manrope', 'Mukta', sans-serif",
            }}
            title="Language for this session."
          >
            {!isMobile && <Globe size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />}
            {/* Phones only have room for the short native name */}
            <span>{isMobile ? getLanguageOption(language).nativeName : `${getLanguageOption(language).nativeName} (${getLanguageOption(language).name})`}</span>
          </div>
        )}
        {isTabletOrBelow && onFilterClick && (
          <button
            type="button"
            onClick={onFilterClick}
            className="touch-target"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: controlSize,
              minWidth: controlSize,
              ...controlBox,
              borderRadius: 'var(--radius)',
              border: '1px solid #C5D2DA',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--ink-black)',
              cursor: 'pointer',
              flexShrink: 0,
              transition: 'all 0.15s ease',
            }}
            title="Filters"
            aria-label="Show filters"
          >
            <SlidersHorizontal size={15} />
          </button>
        )}
        {isTabletOrBelow && onRecsClick && (
          <button
            type="button"
            onClick={onRecsClick}
            className="touch-target"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              width: recsCount ? 'auto' : controlSize,
              minWidth: controlSize,
              ...controlBox,
              padding: recsCount ? '0 8px' : 0,
              borderRadius: 'var(--radius)',
              border: '1px solid #C5D2DA',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--ink-black)',
              cursor: 'pointer',
              flexShrink: 0,
              fontSize: 11.5,
              fontWeight: 700,
              transition: 'all 0.15s ease',
            }}
            title="Recommended Questions"
            aria-label="Show recommended questions"
          >
            <Lightbulb size={15} />
            {!!recsCount && <span>{recsCount}</span>}
          </button>
        )}
        {onToggleFocusMode && (
          <button
            type="button"
            onClick={onToggleFocusMode}
            className="touch-target"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              padding: '0 10px',
              minWidth: controlSize,
              ...controlBox,
              borderRadius: 'var(--radius)',
              border: `1px solid ${focusMode ? 'var(--primary-red)' : '#C5D2DA'}`,
              backgroundColor: focusMode ? '#E1F1EF' : 'var(--bg-card)',
              color: 'var(--ink-black)',
              fontSize: 'clamp(11.5px, 2.5vw, 12.5px)',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
            }}
            title={focusMode ? t('exitFullScreen') : t('enterFullScreen')}
          >
            {focusMode ? <Minimize2 size={13} /> : <Focus size={13} />}
            {!isTabletOrBelow && <span>{focusMode ? t('exitFocus') : t('fullScreen')}</span>}
          </button>
        )}
        {showSubmitButton && onSubmitClick && (
          <button
            type="button"
            onClick={onSubmitClick}
            disabled={isSubmitting}
            className="touch-target"
            style={{
              padding: isMobile ? '0 12px' : '0 14px',
              ...controlBox,
              flexShrink: 0,
              borderRadius: 'var(--radius)',
              border: '1px solid #C5D2DA',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--ink-black)',
              fontSize: 'clamp(11.5px, 2.5vw, 12.5px)',
              fontWeight: 600,
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.6 : 1,
              transition: 'all 0.15s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting)
                e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
            }}
            onMouseLeave={(e) => {
              if (!isSubmitting)
                e.currentTarget.style.backgroundColor = 'var(--bg-card)';
            }}
          >
            {isSubmitting ? t('submitting') : isMobile ? t('submit') : t('submitTest')}
          </button>
        )}
      </div>
    </header>
  );
}
