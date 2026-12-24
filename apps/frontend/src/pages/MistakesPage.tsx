import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Crown, RotateCcw, XCircle } from 'lucide-react';
import { RevisionTabs } from '../components/student/RevisionTabs';
import { StudentLayout } from '../components/student/StudentLayout';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { guardedFetch } from '../utils/apiGuard';
import { fetchDailyUsage } from '../services/freePlanService';
import { type QuestionSolutionData, QuestionSolutionMarkdownCard } from '../components/exam/QuestionSolutionMarkdownCard';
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
  const [lastTestOnly, setLastTestOnly] = useState(false);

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
      const usage = await fetchDailyUsage();
      if (usage?.limited) {
        setLocked(true);
        return;
      }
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

  useEffect(() => {
    if (!isMobile && !solvingId && items.length > 0) setSolvingId(items[0].question_id);
  }, [isMobile, items, solvingId]);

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

  const shown = lastTestOnly ? items.filter((m) => m.last_wrong_at && Date.now() - new Date(m.last_wrong_at).getTime() < 3 * 86400000) : items;
  const selected = shown.find((m) => m.question_id === solvingId) || null;
  const daysAgo = (iso: string | null) => {
    if (!iso) return '';
    const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    return d <= 0 ? 'today' : d === 1 ? '1 day ago' : `${d} days ago`;
  };
  const total = data ? data.counts.open : 0;

  const panel = (m: MistakeItem) => (
    <div className="u-card" data-testid="mistake-panel" style={{ padding: isMobile ? 16 : 22 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, flexWrap: 'wrap' }}>
        <span className="u-badge teal">{m.fixed ? 'Fixed' : 'Solving again'}</span>
        <span className="u-muted" style={{ fontSize: 13 }}>
          {[m.subject, m.exam_name, m.source_year].filter(Boolean).join(' · ')}
        </span>
      </div>
      <MistakeSolver key={m.question_id} questionId={m.question_id} onAnswered={(o) => handleAnswered(m.question_id, o)} />
    </div>
  );

  return (
    <StudentLayout pageTitle="Revision">
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
          <div>
            <div className="u-muted" style={{ fontSize: 13, marginBottom: 4 }}>Revision</div>
            <h1 className="u-page-title" style={{ margin: 0 }}>Mistake notebook</h1>
            <p className="u-page-sub" style={{ margin: '4px 0 0' }}>
              {data ? `${total} ${total === 1 ? 'question' : 'questions'} to revisit` : 'Every question you got wrong, in one place'}
            </p>
          </div>
          {!locked && openCount > 0 && (
            <button type="button" className="u-btn u-btn-primary" onClick={() => navigate(practiseUrl)} style={{ width: isMobile ? '100%' : undefined }}>
              Practise {view === 'frequent' ? `missed ${minWrong}+` : 'all'} ({openCount})
            </button>
          )}
        </div>

        <RevisionTabs active="mistakes" />

        {locked ? (
          <div data-testid="mistakes-locked" style={{ position: 'relative', minHeight: 420 }}>
            <div aria-hidden="true" style={{ display: 'grid', gap: 14 }}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="u-card" style={{ padding: 18 }}>
                  <div className="u-skel" style={{ height: 12, width: '30%', marginBottom: 12 }} />
                  <div className="u-skel" style={{ height: 12, width: '100%', marginBottom: 8 }} />
                  <div className="u-skel" style={{ height: 12, width: '70%' }} />
                </div>
              ))}
            </div>
            <div className="u-card" style={{ position: 'absolute', top: 40, left: '50%', transform: 'translateX(-50%)', width: 'min(480px, 92%)', padding: 24, boxShadow: '0 12px 32px rgba(16, 34, 44, 0.12)' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 12 }}>
                <span style={{ width: 52, height: 52, borderRadius: 14, background: '#FDF1D8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Crown size={22} color="#B07A12" />
                </span>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>Your mistakes are saved for you</div>
                  <div className="u-muted" style={{ fontSize: 14 }}>Every wrong answer, grouped by subject and how often you miss it.</div>
                </div>
              </div>
              <ul className="u-muted" style={{ margin: '0 0 16px', paddingLeft: 20, fontSize: 14, lineHeight: 1.8 }}>
                <li>Filter by subject or "missed 2+ times"</li>
                <li>Solve again right in the list</li>
                <li>Practise them all as one test</li>
              </ul>
              <Link to="/billing" className="u-btn u-btn-primary u-btn-block">Unlock with Pro</Link>
              <p className="u-muted" style={{ textAlign: 'center', fontSize: 13, margin: '10px 0 0' }}>Your mistakes stay saved either way.</p>
            </div>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 16 }}>
              <button type="button" className="u-chip" aria-pressed={view === 'all' && !lastTestOnly} onClick={() => { setView('all'); setLastTestOnly(false); }}>
                All{data ? ` ${data.counts.open}` : ''}
              </button>
              <button type="button" className="u-chip" aria-pressed={view === 'frequent'} onClick={() => setView('frequent')}>
                Missed {minWrong}+{data ? ` · ${data.counts.frequent}` : ''}
              </button>
              <button type="button" className="u-chip" aria-pressed={lastTestOnly} onClick={() => setLastTestOnly((v) => !v)}>
                Recent
              </button>
              <select aria-label="Filter by subject" className="u-select" value={subject} onChange={(e) => setSubject(e.target.value)} style={{ width: "auto", minWidth: 150, minHeight: 36, height: 36, padding: "0 12px", fontSize: 13 }}>
                <option value="">All subjects</option>
                {(data?.subjects || []).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer', minHeight: 36, marginLeft: isMobile ? 0 : 'auto' }}>
                <input type="checkbox" checked={includeFixed} onChange={(e) => setIncludeFixed(e.target.checked)} />
                Show fixed ones
              </label>
            </div>

            {error && (
              <div role="alert" className="u-error" style={{ marginBottom: 16 }}>
                <AlertCircle size={16} /> {error}
              </div>
            )}

            {loading ? (
              <div className="u-muted" style={{ padding: 40, textAlign: 'center' }}>Loading your mistakes…</div>
            ) : shown.length === 0 ? (
              <div className="u-empty">
                <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 6px' }}>
                  {view === 'frequent' ? `No question missed ${minWrong}+ times` : 'No mistakes here'}
                </h2>
                <p className="u-muted" style={{ margin: 0 }}>
                  {subject ? 'Try another subject, or ' : ''}take a test or practise: questions you get wrong will appear here.
                </p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'minmax(0,5fr) minmax(0,7fr)', gap: 20, alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {shown.map((m) => {
                    const sel = solvingId === m.question_id;
                    return (
                      <div key={m.question_id}>
                        <article
                          data-testid="mistake-item"
                          style={{ padding: 14, borderRadius: 14, background: sel ? 'var(--primary-red-bg)' : 'var(--bg-card)', border: `1px solid ${sel ? 'var(--primary-red)' : 'var(--border-color)'}` }}
                        >
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6, flexWrap: 'wrap' }}>
                            <span className="u-muted" style={{ fontSize: 12.5 }}>
                              {[m.subject, m.source_year].filter(Boolean).join(' · ')}
                              {m.last_wrong_at ? ` · last ${daysAgo(m.last_wrong_at)}` : ''}
                            </span>
                            <span className={`u-badge ${m.fixed ? 'ok' : 'amber'}`} style={{ marginLeft: 'auto' }}>
                              {m.fixed ? 'Fixed' : `Missed ${m.wrong_count}×`}
                            </span>
                          </div>
                          <p style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--text-primary)', margin: '0 0 10px', whiteSpace: 'pre-line', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', wordBreak: 'break-word' }}>
                            {m.question_text}
                          </p>
                          <button
                            type="button"
                            data-testid="mistake-solve-toggle"
                            aria-expanded={sel}
                            className="u-link"
                            onClick={() => setSolvingId((cur) => (cur === m.question_id && isMobile ? null : m.question_id))}
                            style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', fontWeight: 700 }}
                          >
                            {sel && isMobile ? 'Close' : m.fixed ? 'Solve again' : 'Solve now'}
                          </button>
                        </article>
                        {isMobile && sel && <div style={{ marginTop: 8 }}>{panel(m)}</div>}
                      </div>
                    );
                  })}
                  {data && items.length < data.total && (
                    <button type="button" className="u-btn" onClick={loadMore} disabled={loadingMore} style={{ alignSelf: 'center' }}>
                      <RotateCcw size={14} /> {loadingMore ? 'Loading…' : `Show more (${data.total - items.length} left)`}
                    </button>
                  )}
                </div>
                {!isMobile && (selected ? <div style={{ position: 'sticky', top: 16 }}>{panel(selected)}</div> : <div className="u-empty">Pick a question to solve it again.</div>)}
              </div>
            )}
          </>
        )}
      </div>
    </StudentLayout>
  );
}
