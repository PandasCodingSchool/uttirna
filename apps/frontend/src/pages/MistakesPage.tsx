import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronUp, Crown, NotebookPen, PenLine, PlayCircle, RefreshCw, RotateCcw, XCircle } from 'lucide-react';
import { StudentLayout } from '../components/student/StudentLayout';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { guardedFetch } from '../utils/apiGuard';
import { QuestionSolutionData, QuestionSolutionMarkdownCard } from '../components/exam/QuestionSolutionMarkdownCard';
import { QuestionAssetImages } from '../components/common/QuestionAssetImages';
import { getOptionText, getQuestionText } from '../components/exam/ExamQuestionCard';

interface MistakeItem {
  question_id: string;
  question_text: string;
  subject: string | null;
  difficulty: string;
  exam_name: string | null;
  source_year: number | null;
  wrong_count: number;
  answer_count: number;
  last_wrong_at: string | null;
  fixed: boolean;
}

interface MistakesResponse {
  items: MistakeItem[];
  total: number;
  counts: { open: number; frequent: number };
  subjects: string[];
  frequent_min_wrong: number;
}

type View = 'all' | 'frequent';
const PAGE_SIZE = 20;

function formatDate(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

const DIFFICULTY_STYLE: Record<string, React.CSSProperties> = {
  EASY: { color: '#059669', background: '#ECFDF5', border: '1px solid #A7F3D0' },
  HARD: { color: '#DC2626', background: '#FEF2F2', border: '1px solid #FECACA' },
  MEDIUM: { color: '#D97706', background: '#FFFBEB', border: '1px solid #FDE68A' },
};

const pillStyle: React.CSSProperties = {
  fontSize: 11.5, fontWeight: 700, padding: '2px 8px', borderRadius: 999, whiteSpace: 'nowrap',
};

interface SolveOption {
  option_id: number | string;
  option_label: string;
  option_text: string;
  is_correct?: boolean;
  [key: string]: any;
}

interface SolveQuestion {
  question_id: number | string;
  passage_text?: string | null;
  options: SolveOption[];
  assets?: Record<string, any>[];
  [key: string]: any;
}

/** Outcome of answering a mistake from the notebook. `counted` is false when the answer wasn't recorded (already practised today). */
export interface SolveOutcome {
  correct: boolean;
  counted: boolean;
}

function authHeaders(): Record<string, string> {
  const token = localStorage.getItem('access_token');
  return token ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' };
}

const cleanLabel = (label: unknown) => String(label ?? '').replace(/[().\s]/g, '').toUpperCase();

/**
 * Answer one mistake in place: the full question and its options, then the right answer and the explanation.
 * The answer is recorded like a practice-page answer, so a right one marks the mistake fixed.
 */
function MistakeSolver({ questionId, onAnswered }: { questionId: string; onAnswered: (outcome: SolveOutcome) => void }) {
  const [question, setQuestion] = useState<SolveQuestion | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | string | null>(null);
  const [solution, setSolution] = useState<QuestionSolutionData | null>(null);
  const [checking, setChecking] = useState(false);
  const [counted, setCounted] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await guardedFetch(`/api/v1/questions/${questionId}?language=en`, { headers: authHeaders() });
        if (!res.ok) throw new Error(`Could not load this question (${res.status})`);
        const body = await res.json();
        if (!cancelled) {
          if (!body || !Array.isArray(body.options) || body.options.length === 0) throw new Error('This question has no options to answer.');
          setQuestion(body);
        }
      } catch (err: any) {
        if (!cancelled) setLoadError(err?.message || 'Could not load this question.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [questionId]);

  const answer = async (opt: SolveOption) => {
    if (selectedId != null || checking) return;
    setSelectedId(opt.option_id);
    setChecking(true);
    let sol: QuestionSolutionData | null = null;
    let wasCounted = false;
    try {
      const [recordRes, solRes] = await Promise.all([
        guardedFetch('/api/v1/practice/answers', {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({ question_id: Number(questionId), selected_option_id: Number(opt.option_id) }),
        }),
        guardedFetch(`/api/v1/questions/${questionId}/solution?language=en`, { headers: authHeaders() }),
      ]);
      if (recordRes.ok) wasCounted = !!(await recordRes.json().catch(() => null))?.counted;
      if (solRes.ok) sol = await solRes.json();
    } catch {
      // Fall back to the answer key on the question itself
    }
    const keyFromOptions = question?.options.find((o) => o.is_correct);
    const resolved: QuestionSolutionData = sol ?? {};
    if (resolved.correct_option_id == null && !resolved.correct_option_label && keyFromOptions) {
      resolved.correct_option_id = keyFromOptions.option_id;
      resolved.correct_option_label = keyFromOptions.option_label;
    }
    setSolution(resolved);
    setCounted(wasCounted);
    setChecking(false);
    const correct = isCorrectOption(opt, resolved);
    onAnswered({ correct, counted: wasCounted });
  };

  const isCorrectOption = (opt: SolveOption, sol: QuestionSolutionData | null): boolean => {
    if (!sol) return false;
    if (sol.correct_option_id != null) return String(opt.option_id) === String(sol.correct_option_id);
    if (sol.correct_option_label) return cleanLabel(opt.option_label) === cleanLabel(sol.correct_option_label);
    return !!opt.is_correct;
  };

  if (loadError) {
    return (
      <div role="alert" style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 'var(--radius)', backgroundColor: '#FEF2F2', border: '1px solid #FECACA', color: '#B91C1C', fontSize: 13 }}>
        <AlertCircle size={16} /> {loadError}
      </div>
    );
  }
  if (!question) {
    return <div style={{ marginTop: 12, padding: 16, color: 'var(--text-muted)', fontSize: 13 }}>Loading question…</div>;
  }

  const answered = selectedId != null;
  const revealed = answered && !checking && !!solution;
  const selectedOpt = question.options.find((o) => String(o.option_id) === String(selectedId));
  const userCorrect = revealed && selectedOpt ? isCorrectOption(selectedOpt, solution) : undefined;

  return (
    <div data-testid="mistake-solver" style={{ marginTop: 14, borderTop: '1px solid var(--border-default)', paddingTop: 14 }}>
      {question.passage_text && (
        <div style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)', background: 'var(--bg-subtle)', border: '1px solid var(--border-default)', borderRadius: 8, padding: 12, marginBottom: 12, whiteSpace: 'pre-line' }}>
          {question.passage_text}
        </div>
      )}
      <p style={{ fontSize: 14.5, lineHeight: 1.55, color: 'var(--text-primary)', margin: '0 0 10px', whiteSpace: 'pre-line', wordBreak: 'break-word' }}>
        {getQuestionText(question, 'en')}
      </p>
      <QuestionAssetImages assets={question.assets} />
      <div role="radiogroup" aria-label="Options" style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
        {question.options.map((opt, idx) => {
          const isSelected = String(opt.option_id) === String(selectedId);
          const isRight = revealed && isCorrectOption(opt, solution);
          const isWrongPick = revealed && isSelected && !isRight;
          let border = isSelected ? '1px solid #94A3B8' : '1px solid var(--border-default)';
          let bg = 'var(--bg-card)';
          if (isRight) {
            border = '1px solid #10B981';
            bg = 'rgba(16,185,129,0.08)';
          } else if (isWrongPick) {
            border = '1px solid #EF4444';
            bg = 'rgba(239,68,68,0.08)';
          }
          return (
            <button
              key={opt.option_id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              data-testid="mistake-option"
              disabled={answered}
              onClick={() => answer(opt)}
              style={{ display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%', textAlign: 'left', padding: '10px 12px', borderRadius: 8, border, background: bg, color: 'var(--text-primary)', fontSize: 14, lineHeight: 1.45, cursor: answered ? 'default' : 'pointer', minHeight: 44 }}
            >
              <span style={{ fontWeight: 800, color: isRight ? '#059669' : isWrongPick ? '#DC2626' : 'var(--text-secondary)', flexShrink: 0 }}>
                {opt.option_label || String.fromCharCode(65 + idx)}.
              </span>
              <span style={{ flex: 1, wordBreak: 'break-word' }}>{getOptionText(opt, 'en', idx, question)}</span>
              {isRight && <CheckCircle2 size={18} color="#10B981" style={{ flexShrink: 0 }} />}
              {isWrongPick && <XCircle size={18} color="#EF4444" style={{ flexShrink: 0 }} />}
            </button>
          );
        })}
      </div>
      {!answered && <p style={{ fontSize: 12.5, color: 'var(--text-muted)', margin: '10px 0 0' }}>Pick an answer to check it and see the explanation.</p>}
      {checking && <p style={{ fontSize: 12.5, color: 'var(--text-muted)', margin: '10px 0 0' }}>Checking your answer…</p>}
      {revealed && (
        <>
          <div
            data-testid="mistake-result"
            style={{ marginTop: 12, padding: '10px 14px', borderRadius: 8, fontSize: 13.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, color: userCorrect ? '#047857' : '#B91C1C', background: userCorrect ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', border: `1px solid ${userCorrect ? '#A7F3D0' : '#FECACA'}` }}
          >
            {userCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
            {userCorrect
              ? counted ? 'Correct! This mistake is now marked fixed.' : 'Correct!'
              : 'Not quite. It stays in your notebook — read the explanation and try it again later.'}
          </div>
          {!counted && (
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', margin: '8px 0 0' }}>
              You already practised this question today, so this attempt isn't added to your notebook. Try it again tomorrow to update it.
            </p>
          )}
          <QuestionSolutionMarkdownCard
            solution={solution ?? {}}
            isUserCorrect={userCorrect}
            selectedOptionLabel={selectedOpt?.option_label}
            options={question.options}
          />
        </>
      )}
    </div>
  );
}

export function MistakesPage() {
  const navigate = useNavigate();
  const { isMobile } = useBreakpoint();
  const [view, setView] = useState<View>('all');
  const [subject, setSubject] = useState('');
  const [includeFixed, setIncludeFixed] = useState(false);
  const [data, setData] = useState<MistakesResponse | null>(null);
  const [items, setItems] = useState<MistakeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [solvingId, setSolvingId] = useState<string | null>(null);

  const fetchPage = useCallback(
    async (skip: number): Promise<MistakesResponse | null> => {
      const token = localStorage.getItem('access_token');
      const params = new URLSearchParams({ view, skip: String(skip), limit: String(PAGE_SIZE) });
      if (subject) params.set('subject', subject);
      if (includeFixed) params.set('include_fixed', 'true');
      const res = await guardedFetch(`/api/v1/users/me/mistakes?${params.toString()}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.status === 403) {
        setLocked(true);
        return null;
      }
      if (!res.ok) throw new Error(`Could not load your mistakes (${res.status})`);
      return res.json();
    },
    [view, subject, includeFixed],
  );

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const page = await fetchPage(0);
      if (page) {
        setData(page);
        setItems(page.items);
        setSolvingId(null);
      }
    } catch (err: any) {
      setError(err?.message || 'Could not load your mistakes.');
    } finally {
      setLoading(false);
    }
  }, [fetchPage]);

  useEffect(() => {
    reload();
  }, [reload]);

  const loadMore = async () => {
    setLoadingMore(true);
    try {
      const page = await fetchPage(items.length);
      if (page) setItems((prev) => [...prev, ...page.items]);
    } catch (err: any) {
      setError(err?.message || 'Could not load more.');
    } finally {
      setLoadingMore(false);
    }
  };

  // Update the card in place; the list itself is re-sorted on the next refresh
  const handleAnswered = (questionId: string, { correct, counted }: SolveOutcome) => {
    if (!counted) return;
    setItems((prev) =>
      prev.map((m) =>
        m.question_id !== questionId
          ? m
          : correct
            ? { ...m, fixed: true, answer_count: m.answer_count + 1 }
            : { ...m, wrong_count: m.wrong_count + 1, answer_count: m.answer_count + 1, last_wrong_at: new Date().toISOString() },
      ),
    );
    if (correct) {
      const item = items.find((m) => m.question_id === questionId);
      setData((prev) =>
        prev && item && !item.fixed
          ? {
              ...prev,
              counts: {
                open: Math.max(0, prev.counts.open - 1),
                frequent: Math.max(0, prev.counts.frequent - (item.wrong_count >= prev.frequent_min_wrong ? 1 : 0)),
              },
            }
          : prev,
      );
    }
  };

  const practiseUrl = `/practice-exam?source=mistakes${view === 'frequent' ? '&view=frequent' : ''}`;
  const openCount = view === 'frequent' ? data?.counts.frequent ?? 0 : data?.counts.open ?? 0;
  const minWrong = data?.frequent_min_wrong ?? 2;

  const tabStyle = (active: boolean): React.CSSProperties => ({
    padding: '8px 14px', borderRadius: 'var(--radius)', fontSize: 13, fontWeight: 700, cursor: 'pointer',
    border: `1px solid ${active ? 'var(--primary-red)' : 'var(--border-default)'}`,
    backgroundColor: active ? 'var(--primary-red-bg)' : 'var(--bg-card)',
    color: active ? 'var(--primary-red)' : 'var(--text-secondary)', minHeight: 40,
  });

  return (
    <StudentLayout pageTitle="Mistake Notebook">
      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        <section
          style={{
            marginBottom: 24, padding: isMobile ? 20 : 28, borderRadius: 'var(--radius)',
            backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-color-base)',
            backgroundImage: 'linear-gradient(135deg, rgba(31, 127, 119,0.07) 0%, rgba(242, 184, 75,0.07) 100%)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16,
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', backgroundColor: 'var(--primary-red-bg)', borderRadius: 'var(--radius)', marginBottom: 10, border: '1px solid var(--primary-red-border)' }}>
              <NotebookPen size={14} color="var(--primary-red)" />
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary-red)', textTransform: 'uppercase' }}>Revision</span>
            </div>
            <h1 style={{ fontSize: isMobile ? 22 : 28, fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 6px 0' }}>Mistake Notebook</h1>
            <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0, maxWidth: 560 }}>
              Every question you answered wrong in tests and practice. Solve any of them right here — get one right and it leaves the list.
            </p>
          </div>
          {!locked && (
            <div style={{ display: 'flex', gap: 8, flexDirection: isMobile ? 'column' : 'row', width: isMobile ? '100%' : undefined }}>
              {openCount > 0 && (
                <button
                  type="button"
                  onClick={() => navigate(practiseUrl)}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '10px 16px', borderRadius: 'var(--radius)', background: 'var(--primary-red)', border: 'none', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer', minHeight: 40 }}
                >
                  <PlayCircle size={15} />
                  Practise {openCount} {view === 'frequent' ? 'frequently missed' : ''} {openCount === 1 ? 'question' : 'questions'}
                </button>
              )}
              <button
                type="button"
                onClick={reload}
                disabled={loading}
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '10px 16px', borderRadius: 'var(--radius)', background: 'var(--bg-card)', border: '1px solid var(--border-default)', color: 'var(--text-secondary)', fontWeight: 600, fontSize: 13, cursor: 'pointer', minHeight: 40 }}
              >
                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                Refresh
              </button>
            </div>
          )}
        </section>

        {locked ? (
          <div
            data-testid="mistakes-locked"
            style={{ padding: isMobile ? 24 : 40, borderRadius: 'var(--radius)', backgroundColor: 'var(--bg-card)', border: '1px solid #F2B84B', textAlign: 'center', boxShadow: 'var(--shadow-color-base)' }}
          >
            <Crown size={32} color="#F2B84B" />
            <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', margin: '12px 0 8px' }}>The mistake notebook is part of Pro</h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '0 auto 20px', maxWidth: 440, lineHeight: 1.5 }}>
              See every question you've got wrong, the ones you keep missing, and practise just those until they stick.
            </p>
            <Link to="/billing" style={{ display: 'inline-block', padding: '12px 24px', backgroundColor: 'var(--accent-primary)', color: '#fff', borderRadius: 'var(--radius)', fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
              Upgrade to Pro
            </Link>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 16 }}>
              <button type="button" onClick={() => setView('all')} style={tabStyle(view === 'all')}>
                All mistakes{data ? ` (${data.counts.open})` : ''}
              </button>
              <button type="button" onClick={() => setView('frequent')} style={tabStyle(view === 'frequent')}>
                Missed {minWrong}+ times{data ? ` (${data.counts.frequent})` : ''}
              </button>
              <select
                aria-label="Filter by subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                style={{ height: 40, padding: '0 10px', borderRadius: 'var(--radius)', border: '1px solid var(--border-default)', backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13, fontWeight: 600, marginLeft: isMobile ? 0 : 'auto', flex: isMobile ? '1 1 100%' : undefined }}
              >
                <option value="">All subjects</option>
                {(data?.subjects || []).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer', minHeight: 40 }}>
                <input type="checkbox" checked={includeFixed} onChange={(e) => setIncludeFixed(e.target.checked)} />
                Show fixed ones
              </label>
            </div>

            {error && (
              <div role="alert" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 'var(--radius)', backgroundColor: '#FEF2F2', border: '1px solid #FECACA', color: '#B91C1C', fontSize: 13, marginBottom: 16 }}>
                <AlertCircle size={16} /> {error}
              </div>
            )}

            {loading ? (
              <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>Loading your mistakes…</div>
            ) : items.length === 0 ? (
              <div style={{ padding: isMobile ? 24 : 40, textAlign: 'center', borderRadius: 'var(--radius)', backgroundColor: 'var(--bg-card)', border: '1px dashed var(--border-default)' }}>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 6px' }}>
                  {view === 'frequent' ? `No question missed ${minWrong}+ times` : 'No mistakes here'}
                </h2>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>
                  {subject ? 'Try another subject, or ' : ''}take a test or practise: questions you get wrong will appear here.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {items.map((m) => (
                  <article
                    key={m.question_id}
                    data-testid="mistake-item"
                    style={{ padding: isMobile ? 14 : 18, borderRadius: 12, backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-default)', borderLeft: `3px solid ${m.fixed ? '#10B981' : 'var(--primary-red)'}`, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
                  >
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginBottom: 8 }}>
                      <span style={{ ...pillStyle, color: '#fff', background: m.fixed ? '#10B981' : 'var(--primary-red)' }}>
                        {m.fixed ? 'Fixed' : `Missed ${m.wrong_count}×`}
                      </span>
                      {(m.exam_name || m.source_year) && (
                        <span style={{ ...pillStyle, color: '#7E22CE', background: '#F3E8FF', border: '1px solid #E9D5FF' }}>
                          {[m.exam_name, m.source_year].filter(Boolean).join(' ')}
                        </span>
                      )}
                      {m.subject && <span style={{ ...pillStyle, color: 'var(--text-secondary)', background: 'var(--bg-subtle)', border: '1px solid var(--border-default)' }}>{m.subject}</span>}
                      <span style={{ ...pillStyle, ...(DIFFICULTY_STYLE[m.difficulty] || DIFFICULTY_STYLE.MEDIUM) }}>{m.difficulty}</span>
                    </div>
                    {solvingId !== m.question_id && (
                      <p style={{ fontSize: 14.5, lineHeight: 1.5, color: 'var(--text-primary)', margin: '0 0 10px', whiteSpace: 'pre-line', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden', wordBreak: 'break-word' }}>
                        {m.question_text}
                      </p>
                    )}
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', fontSize: 12.5, color: 'var(--text-muted)' }}>
                      <span>Wrong {m.wrong_count} of {m.answer_count} {m.answer_count === 1 ? 'attempt' : 'attempts'}</span>
                      {m.last_wrong_at && <span>Last wrong {formatDate(m.last_wrong_at)}</span>}
                      <button
                        type="button"
                        data-testid="mistake-solve-toggle"
                        aria-expanded={solvingId === m.question_id}
                        onClick={() => setSolvingId((cur) => (cur === m.question_id ? null : m.question_id))}
                        style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 'var(--radius)', fontSize: 13, fontWeight: 700, cursor: 'pointer', minHeight: 36, border: '1px solid var(--primary-red)', background: solvingId === m.question_id ? 'var(--bg-card)' : 'var(--primary-red)', color: solvingId === m.question_id ? 'var(--primary-red)' : '#fff' }}
                      >
                        {solvingId === m.question_id ? <><ChevronUp size={14} /> Close</> : <><PenLine size={14} /> {m.fixed ? 'Solve again' : 'Solve now'}</>}
                      </button>
                    </div>
                    {solvingId === m.question_id && (
                      <MistakeSolver key={m.question_id} questionId={m.question_id} onAnswered={(o) => handleAnswered(m.question_id, o)} />
                    )}
                  </article>
                ))}
                {data && items.length < data.total && (
                  <button
                    type="button"
                    onClick={loadMore}
                    disabled={loadingMore}
                    style={{ alignSelf: 'center', display: 'inline-flex', alignItems: 'center', gap: 6, padding: '10px 18px', borderRadius: 'var(--radius)', border: '1px solid var(--border-default)', backgroundColor: 'var(--bg-card)', color: 'var(--text-secondary)', fontWeight: 600, fontSize: 13, cursor: 'pointer', minHeight: 40 }}
                  >
                    <RotateCcw size={14} /> {loadingMore ? 'Loading…' : `Show more (${data.total - items.length} left)`}
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </StudentLayout>
  );
}
