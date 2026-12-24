import { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { ReportPreparingLoader } from '../components/common/ReportPreparingLoader';
import { StudentLayout } from '../components/student/StudentLayout';
import { TestReport } from '../components/report/TestReport';
import { ProgressOverview } from '../components/report/ProgressOverview';
import { PerformanceReportDashboard } from '../features/performance-report/PerformanceReportDashboard';
import { adaptPsychometricReport } from '../features/performance-report/usePerformanceReport';
import {
  getPsychometricReportJson,
  listCandidateAttempts,
  getAttemptEvaluationStatus,
  pollAttemptReportUntilReady,
  retryAttemptEvaluation,
  getUserCumulativeAggregateReport,
  type AttemptHistoryItem,
} from '../services/examService';
import { fetchDailyUsage } from '../services/freePlanService';
import type { PsychometricReport } from '../types/exam';
import { PerformanceAnalyticsSkeleton } from '../components/student/PerformanceAnalyticsSkeleton';
import './report.css';

export function AnalyticsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const attemptIdParam = searchParams.get('attemptId') || searchParams.get('attempt_id');

  // Single source of truth: selectedAttemptId derived directly from searchParams
  const selectedAttemptId = attemptIdParam || 'CUMULATIVE_ALL';

  const [attemptsHistory, setAttemptsHistory] = useState<AttemptHistoryItem[]>([]);
  const [report, setReport] = useState<PsychometricReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalProgress, setEvalProgress] = useState(25);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cumulativeLocked, setCumulativeLocked] = useState(false);
  const [reloadTrigger, setReloadTrigger] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);

  // ─── A. Memoized exam-attempt lookup map (O(1) instead of O(n) per lookup) ───
  const examAttemptsMap = useMemo(() => {
    const map = new Map<string, AttemptHistoryItem[]>();
    for (const att of attemptsHistory) {
      const key = String(att.exam_id);
      const existing = map.get(key);
      if (existing) {
        existing.push(att);
      } else {
        map.set(key, [att]);
      }
    }
    return map;
  }, [attemptsHistory]);

  // ─── C. Helper to verify if AI mentorship results have already been generated/fetched ───
  const checkHasAi = useCallback((rep: any): boolean => {
    if (!rep) return false;
    return Boolean(
      rep?.llm_insight?.executive_summary ||
      rep?.llm_insight?.study_plan_tasks?.length ||
      rep?.ai_cognitive_insights?.executive_summary ||
      rep?.ai_cognitive_insights?.study_plan_tasks?.length ||
      rep?.ai_cognitive_insights?.actionable_study_tasks?.length ||
      rep?.part_2_exam_macro_scorecard?.mentorship_insight?.executive_summary ||
      rep?.part_2_exam_macro_scorecard?.mentorship_insight?.study_plan_tasks?.length ||
      rep?.part_2_exam_macro_scorecard?.actionable_tasks?.length ||
      rep?.part_2_exam_macro_scorecard?.ai_cognitive_insights?.executive_summary ||
      rep?.part_3_aggregated_user_report?.mentorship_insight?.executive_summary ||
      rep?.part_3_aggregated_user_report?.mentorship_insight?.study_plan_tasks?.length ||
      rep?.part_3_aggregated_user_report?.actionable_tasks?.length ||
      rep?.part_3_aggregated_user_report?.ai_cognitive_insights?.executive_summary ||
      (rep?.llm_insight && typeof rep.llm_insight === 'object' && Object.keys(rep.llm_insight).length > 0)
    );
  }, []);

  // ─── C2. Memoized hasAi badge ───
  const hasAi = useMemo(() => checkHasAi(report), [report, checkHasAi]);

  // ─── D. Memoized attempt switcher data ───
  const attemptSwitcherData = useMemo(() => {
    if (selectedAttemptId === 'CUMULATIVE_ALL') return null;
    const currentAtt = attemptsHistory.find((a) => String(a.attempt_id) === String(selectedAttemptId));
    if (!currentAtt) return null;
    const sameExamAttempts = examAttemptsMap.get(String(currentAtt.exam_id)) || [];
    if (sameExamAttempts.length <= 1) return null;
    return { currentAtt, sameExamAttempts };
  }, [selectedAttemptId, attemptsHistory, examAttemptsMap]);

  // ─── E. Navigation & action callbacks ───
  const handleRetryEvaluation = useCallback(async () => {
    if (!selectedAttemptId || selectedAttemptId === 'CUMULATIVE_ALL') return;
    setIsRetrying(true);
    setError(null);
    try {
      await retryAttemptEvaluation(selectedAttemptId);
      setReloadTrigger((prev) => prev + 1);
    } catch (err: any) {
      setError(err.message || 'Failed to trigger evaluation retry.');
    } finally {
      setIsRetrying(false);
    }
  }, [selectedAttemptId]);

  const handleViewSingleExam = useCallback((attemptId: number | string) => {
    setSearchParams({ attemptId: String(attemptId) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setSearchParams]);

  // 1. Fetch user's attempt history on mount (using server-side status filter)
  useEffect(() => {
    async function loadAttemptHistory() {
      setIsHistoryLoading(true);
      try {
        const history = await listCandidateAttempts({ page: 1, limit: 100, status: 'SUBMITTED,EVALUATED' });
        const completed = history.filter(
          (a) => a.status === 'COMPLETED' || a.status === 'EVALUATED' || a.status === 'SUBMITTED' || a.status === 'AUTO_SUBMITTED' || a.status === 'FAILED'
        );
        setAttemptsHistory(completed);
      } catch (err) {
        console.warn('Failed to load candidate attempt history for analytics page:', err);
      } finally {
        setIsHistoryLoading(false);
      }
    }

    loadAttemptHistory();
  }, []);

  // 2. Fetch specific reports whenever selectedAttemptId changes
  useEffect(() => {
    const targetId = selectedAttemptId || 'CUMULATIVE_ALL';
    let isCancelled = false;
    let aiPollTimeoutId: ReturnType<typeof setTimeout> | null = null;

    async function fetchReportWithPolling() {
      setIsLoading(true);
      setError(null);

      // Handle All Exams Cumulative Profile
      if (targetId === 'CUMULATIVE_ALL') {
        try {
          const usage = await fetchDailyUsage();
          if (isCancelled) return;
          if (usage?.limited) {
            setCumulativeLocked(true);
            setReport(null);
            return;
          }
          const cumRep = await getUserCumulativeAggregateReport();
          if (isCancelled) return;
          setCumulativeLocked(Boolean(cumRep?.analysis_locked));
          if (cumRep?.analysis_locked) {
            setReport(null);
          } else if (cumRep) {
            setReport(cumRep);
          } else {
            setError('Failed to synthesize cumulative report.');
          }
        } catch (err: any) {
          if (!isCancelled) setError(err.message || 'Failed to load cumulative report.');
        } finally {
          if (!isCancelled) {
            setIsLoading(false);
            setIsEvaluating(false);
          }
        }
        return;
      }

      // Validate numeric attempt ID
      let numId = parseInt(String(targetId), 10);
      
      // If the ID is a guest attempt, try to recover the synced numeric ID from sessionStorage
      if (isNaN(numId) && String(targetId).startsWith('guest-attempt-')) {
        const syncedId = sessionStorage.getItem('latest_synced_attempt_id');
        if (syncedId) {
          numId = parseInt(syncedId, 10);
          setSearchParams({ attemptId: syncedId }, { replace: true });
        } else {
          setError(`Guest attempt not synced. Please take a practice exam to generate a report.`);
          setIsLoading(false);
          setIsEvaluating(false);
          return;
        }
      }

      if (isNaN(numId)) {
        setError(`Invalid attempt ID '${targetId}'.`);
        setIsLoading(false);
        setIsEvaluating(false);
        return;
      }

      try {
        // Step 1: Check status via lightweight polling endpoint
        const initialStatus = await getAttemptEvaluationStatus(numId);

        if (initialStatus && (initialStatus.is_failed || initialStatus.status === 'FAILED')) {
          setError(initialStatus.message || 'Psychometric evaluation failed for this attempt. Please click Retry below to re-evaluate.');
          setIsEvaluating(false);
          setIsLoading(false);
          return;
        }

        if (initialStatus && !initialStatus.is_ready && initialStatus.status !== 'COMPLETED' && initialStatus.status !== 'EVALUATED') {
          setIsEvaluating(true);
          setEvalProgress(initialStatus.progress_percentage || 40);

          // Long-polling loop with delay strictly AFTER previous response completes
          const isReady = await pollAttemptReportUntilReady(
            numId,
            (statusUpdate) => {
              if (isCancelled) return;
              setEvalProgress(statusUpdate.progress_percentage || 60);
            },
            30,
            6000,
            () => isCancelled
          );

          if (isCancelled) return;
          setIsEvaluating(false);

          if (!isReady) {
            const checkLatest = await getAttemptEvaluationStatus(numId);
            if (checkLatest && (checkLatest.is_failed || checkLatest.status === 'FAILED')) {
              setError(checkLatest.message || 'Psychometric evaluation failed. Please click Retry below.');
            } else {
              setError('The psychometric evaluation is taking longer than expected. You can click Retry or refresh later.');
            }
            setIsLoading(false);
            return;
          }
        } else {
          setIsEvaluating(false);
        }

        // Step 2: Fetch structured JSON report
        const loadedReport = await getPsychometricReportJson(numId);

        if (isCancelled) return;

        if (loadedReport) {
          setReport(loadedReport);

          // Check if AI results are ALREADY present in the report
          const alreadyHasAi = checkHasAi(loadedReport);

          // If AI phase is still generating in background (no AI results yet), poll with a strict bounded retry count
          // (free-plan reports have no AI summary to wait for)
          if (targetId !== 'CUMULATIVE_ALL' && !alreadyHasAi && !loadedReport.analysis_locked) {
            let aiPollCount = 0;
            const maxAiPolls = 4; // Bounded: stops after max 4 checks, never loops infinitely
            const pollIntervalMs = 6000;

            const pollAiInsight = async () => {
              if (isCancelled || aiPollCount >= maxAiPolls) return;
              aiPollCount++;
              try {
                const refreshedReport = await getPsychometricReportJson(numId);
                if (refreshedReport && !isCancelled) {
                  if (checkHasAi(refreshedReport)) {
                    // AI Phase completed! Update report and STOP polling immediately.
                    setReport(refreshedReport);
                    return;
                  }
                }
              } catch {
                // Ignore transient errors
              }

              // Only continue if not cancelled and still under maxAiPolls
              if (!isCancelled && aiPollCount < maxAiPolls) {
                aiPollTimeoutId = setTimeout(pollAiInsight, pollIntervalMs);
              }
            };

            aiPollTimeoutId = setTimeout(pollAiInsight, pollIntervalMs);
          }
        } else {
          setError('Report is currently compiling in background. Please refresh in a moment.');
        }
      } catch (err: any) {
        if (!isCancelled) {
          setError(err.message || 'Failed to load psychometric report.');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
          setIsEvaluating(false);
        }
      }
    }

    fetchReportWithPolling();

    return () => {
      isCancelled = true;
      if (aiPollTimeoutId !== null) {
        clearTimeout(aiPollTimeoutId);
      }
    };
  }, [selectedAttemptId, reloadTrigger]);

  const isCumulative = selectedAttemptId === 'CUMULATIVE_ALL';
  // The previous report stays in state while the next one loads; don't draw it under the wrong view
  const shown = report && !isLoading && !isEvaluating ? report : null;
  const wrongKind = shown && Boolean(shown.is_cumulative) !== isCumulative;

  return (
    <StudentLayout pageTitle="Progress">
      {/* Free plan reports have no AI study plan, so don't promise one */}
      {!isCumulative && shown && !hasAi && !shown.analysis_locked && (
        <p className="u-muted" role="status" style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
          <Loader2 size={14} className="animate-spin" /> Preparing your personalised study plan…
        </p>
      )}

      {attemptSwitcherData && (
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 16, fontSize: 14 }}>
          <span>You took this exam {attemptSwitcherData.sameExamAttempts.length} times. Showing:</span>
          <select className="u-select" style={{ width: 'auto', maxWidth: '100%', height: 40, fontSize: 14 }} value={selectedAttemptId} onChange={(e) => handleViewSingleExam(e.target.value)}>
            {attemptSwitcherData.sameExamAttempts.map((att, idx) => (
              <option key={att.attempt_id} value={att.attempt_id}>
                Attempt {attemptSwitcherData.sameExamAttempts.length - idx} · {new Date(att.started_at).toLocaleDateString('en-IN')} · {att.total_score}/{att.max_possible_score}
              </option>
            ))}
          </select>
        </label>
      )}

      {isEvaluating && <ReportPreparingLoader progress={evalProgress} />}
      {isLoading && !isEvaluating && !isCumulative && <ReportPreparingLoader />}
      {isLoading && !isEvaluating && isCumulative && <PerformanceAnalyticsSkeleton />}

      {error && !isEvaluating && (
        <div className="u-error" role="alert" style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
          <AlertCircle size={20} />
          <span style={{ flex: 1, minWidth: 220 }}>{error}</span>
          {!isCumulative && (
            <button type="button" className="u-btn u-btn-primary" onClick={handleRetryEvaluation} disabled={isRetrying}>
              <RefreshCw size={16} className={isRetrying ? 'animate-spin' : ''} />
              {isRetrying ? 'Retrying…' : 'Retry'}
            </button>
          )}
        </div>
      )}

      {isCumulative && !isLoading && !isHistoryLoading &&
        (attemptsHistory.length === 0 ? (
          <div className="u-card u-empty">
            <h2 className="rp-h">No tests completed yet</h2>
            <p>Finish a test and your score, trends and weak areas will show up here.</p>
            <Link to="/practice" className="u-btn u-btn-primary">Take a test</Link>
          </div>
        ) : (
          <ProgressOverview
            attempts={attemptsHistory}
            report={wrongKind ? null : shown}
            locked={cumulativeLocked}
            onOpen={handleViewSingleExam}
          />
        ))}

      {!isCumulative && shown && !wrongKind && (() => {
        const adapted = adaptPsychometricReport(shown, 'single');
        return adapted ? (
          <PerformanceReportDashboard
            key={selectedAttemptId}
            data={adapted}
            mode="single"
            onModeChange={(m) => {
              if (m === 'cumulative') setSearchParams({});
            }}
          />
        ) : (
          <TestReport key={selectedAttemptId} report={shown} attemptId={selectedAttemptId} onBack={() => setSearchParams({})} />
        );
      })()}

      {!isCumulative && !shown && !isLoading && !isEvaluating && !error && (
        <div className="u-card u-empty">
          <p>There's no report for this test yet.</p>
          <button type="button" className="u-btn" onClick={() => window.location.reload()}>Refresh</button>
        </div>
      )}
    </StudentLayout>
  );
}
