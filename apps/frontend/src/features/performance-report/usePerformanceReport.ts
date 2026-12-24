import { useMemo } from 'react';
import type { PsychometricReport } from '../../types/exam';
import type {
  DimensionInsight,
  DimensionStatus,
  MasteryItem,
  PerformanceReportData,
  StudyPlanTask,
} from './types';

function num(val: unknown, fallback = 0): number {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function str(val: unknown, fallback = ''): string {
  return typeof val === 'string' && val.trim() ? val.trim() : fallback;
}

function inferStatus(text: string, accuracyPct?: number): DimensionStatus {
  const lower = text.toLowerCase();
  if (
    lower.includes('strong') ||
    lower.includes('cleared') ||
    lower.includes('disciplined') ||
    lower.includes('excellent') ||
    (accuracyPct !== undefined && accuracyPct >= 70)
  ) {
    return 'strong';
  }
  if (
    lower.includes('critical') ||
    lower.includes('penalty') ||
    lower.includes('risk') ||
    lower.includes('below') ||
    lower.includes('fatigue') ||
    (accuracyPct !== undefined && accuracyPct < 45)
  ) {
    return 'critical';
  }
  return 'caution';
}

export function adaptPsychometricReport(
  report: PsychometricReport | null | undefined,
  mode: 'single' | 'cumulative'
): PerformanceReportData | null {
  if (!report) return null;

  const r = report as any;
  const metaAttempt = r.metadata?.exam_attempt || {};
  const macro = r.part_2_exam_macro_scorecard || {};
  const part3 = r.part_3_aggregated_user_report || {};
  const insight =
    r.llm_insight ||
    r.ai_cognitive_insights ||
    macro.mentorship_insight ||
    part3.mentorship_insight ||
    {};

  const summary = r.scoring || macro.score_summary || macro.scorecard_summary || macro.summary || r.summary || metaAttempt || {};
  const correct_count = num(summary.correct_count ?? macro.correct_count ?? metaAttempt.total_correct ?? r.total_correct, 0);
  const wrong_count = num(summary.incorrect_count ?? summary.wrong_count ?? macro.wrong_count ?? metaAttempt.total_incorrect ?? r.total_incorrect, 0);
  const unattempted_count = num(summary.unattempted_count ?? macro.unattempted_count ?? metaAttempt.total_unattempted ?? r.total_unattempted, 0);
  const positive_marks = num(summary.positive_marks ?? macro.positive_marks, correct_count * 2);
  const negative_marks = Math.abs(num(summary.negative_marks ?? macro.negative_marks, wrong_count * 0.66));
  const net_score = num(summary.net_score ?? macro.net_score ?? metaAttempt.total_score ?? r.total_score ?? positive_marks - negative_marks, 0);
  const total_marks = num(summary.max_score ?? summary.total_marks ?? macro.total_marks ?? metaAttempt.max_possible_score ?? r.max_possible_score, 200);
  const cutoff_marks = num(summary.cutoff_marks ?? macro.cutoff_marks, 92);

  const total_questions = Math.max(1, correct_count + wrong_count + unattempted_count);
  const attempted = correct_count + wrong_count;

  const accuracy_pct =
    summary.accuracy_percentage !== undefined
      ? num(summary.accuracy_percentage)
      : summary.accuracy_pct !== undefined
      ? num(summary.accuracy_pct)
      : attempted > 0
      ? Math.round((correct_count / attempted) * 1000) / 10
      : 0;

  const attempt_rate_pct =
    summary.attempt_rate_pct !== undefined
      ? num(summary.attempt_rate_pct)
      : Math.round((attempted / total_questions) * 1000) / 10;

  const rawTimeSpent = num(
    summary.time_spent_seconds ?? macro.time_spent_seconds ?? metaAttempt.time_spent_seconds ?? r.time_spent_seconds,
    0
  );
  const computedAvgTime = attempted > 0 && rawTimeSpent > 0 ? Math.round(rawTimeSpent / attempted) : 0;
  const avg_time_per_question_sec = num(
    summary.avg_time_per_question_sec ?? macro.avg_time_per_question_sec,
    computedAvgTime
  );
  const expected_time_seconds = num(summary.expected_time_seconds, 60);

  const rawDiff = macro.difficulty_breakdown || r.difficulty_breakdown || [];
  const difficulty_mastery: MasteryItem[] = Array.isArray(rawDiff)
    ? rawDiff.map((d: any) => ({
        label: str(d.difficulty || d.label, 'Moderate'),
        accuracy_pct: num(d.accuracy_pct ?? d.accuracy, 0),
        correct: num(d.correct, 0),
        total: num(d.total, 0),
      }))
    : [];

  const rawSubj = macro.subject_breakdown || r.subject_breakdown || [];
  const subject_mastery: MasteryItem[] = Array.isArray(rawSubj)
    ? rawSubj.slice(0, 6).map((s: any) => ({
        label: str(s.subject || s.name || s.label, 'General'),
        accuracy_pct: num(s.accuracy_pct ?? s.accuracy, 0),
        correct: num(s.correct, 0),
        total: num(s.total, 0),
      }))
    : [];

  const makeDim = (key: string, title: string, rawText: unknown, badge?: string): DimensionInsight => {
    const text = str(rawText, 'Not enough data yet for this dimension.');
    return {
      key,
      title,
      insight: text,
      status: inferStatus(text, accuracy_pct),
      metricBadge: badge,
    };
  };

  const tasksRaw = insight.study_plan_tasks || macro.actionable_tasks || [];
  const study_plan_tasks: StudyPlanTask[] = Array.isArray(tasksRaw)
    ? tasksRaw.slice(0, 4).map((t: any, idx: number) => ({
        id: str(t.id, `task-${idx + 1}`),
        title: str(t.title, `Study Task ${idx + 1}`),
        duration_minutes: num(t.duration_minutes, 45),
        activity_type: t.activity_type || 'CONCEPT_REVISION',
        priority: t.priority || 'MEDIUM',
        due_timeframe: str(t.due_timeframe, 'This week'),
        checklist: Array.isArray(t.checklist) ? t.checklist.slice(0, 3) : [],
      }))
    : [];

  return {
    exam_title: str(
      metaAttempt.exam_name || r.exam_name || r.exam_title || macro.exam_title,
      mode === 'cumulative' ? 'Cumulative Performance Overview' : 'Prelims Mock / PYQ Report'
    ),
    exam_date: str(r.submitted_at || r.exam_date, new Date().toLocaleDateString('en-IN')),
    attempt_label: mode === 'cumulative' ? 'Cumulative' : 'Single Attempt',
    net_score,
    total_marks,
    positive_marks,
    negative_marks,
    cutoff_marks,
    benchmark_verdict: str(
      insight.benchmark_verdict,
      net_score >= cutoff_marks
        ? `Qualifying Cutoff Cleared (+${(net_score - cutoff_marks).toFixed(1)} Marks)`
        : `Below Cutoff (${(net_score - cutoff_marks).toFixed(1)} Marks)`
    ),
    accuracy_pct,
    attempt_rate_pct,
    correct_count,
    wrong_count,
    unattempted_count,
    total_questions,
    avg_time_per_question_sec,
    expected_time_seconds,
    executive_summary: str(
      insight.executive_summary,
      'Your deterministic performance summary is ready. Review your accuracy, pacing, and subject breakdown below.'
    ),
    closing_mentorship_advice: str(
      insight.closing_mentorship_advice,
      'Focus on high-yield revision and disciplined elimination to convert 50:50 questions into net positive marks.'
    ),
    tactical_strengths: Array.isArray(insight.tactical_strengths) ? insight.tactical_strengths : [],
    critical_vulnerabilities: Array.isArray(insight.critical_vulnerabilities)
      ? insight.critical_vulnerabilities
      : [],
    difficulty_mastery,
    subject_mastery,
    pacing_stats: {
      strategic_skips: num(macro.strategic_skips, 0),
      hesitated_overtime: num(macro.hesitated_overtime, 0),
      time_starved: num(macro.time_starved, 0),
    },
    trap_stats: {
      fifty_fifty_accuracy_pct:
        macro.fifty_fifty_accuracy_pct !== undefined ? num(macro.fifty_fifty_accuracy_pct) : null,
      answer_switches_positive: num(macro.answer_switches_positive, 0),
      answer_switches_negative: num(macro.answer_switches_negative, 0),
    },
    pacing_and_unattempted_diagnosis: str(
      insight.pacing_and_unattempted_diagnosis,
      'Pacing and unattempted question distribution is balanced.'
    ),
    distractor_trap_critique: str(
      insight.distractor_trap_critique,
      'Review close distractors and avoid last-minute second-guessing on well-reasoned choices.'
    ),
    dimensions: {
      core_mastery: [
        makeDim('score', 'Score & Accuracy', insight.score_and_accuracy_insight, `${accuracy_pct}%`),
        makeDim('depth', 'Knowledge Depth', insight.knowledge_depth_insight),
        makeDim('thinking', 'Thinking & Conceptual Levels', insight.thinking_levels_insight),
        makeDim('readiness', 'Exam Readiness', insight.exam_readiness_insight),
      ],
      temperament_speed: [
        makeDim('pacing', 'Pacing & Time', insight.pacing_and_time_insight, `${avg_time_per_question_sec}s`),
        makeDim('stamina', 'Stamina & Consistency', insight.stamina_and_consistency_insight),
        makeDim('guessing', 'Guessing & Confidence', insight.guessing_and_confidence_insight),
        makeDim('decision', 'Decision Confidence', insight.decision_confidence_insight),
      ],
      precision_retention: [
        makeDim('elimination', 'Elimination Skill', insight.elimination_skill_insight),
        makeDim('traps', 'Trap Resistance', insight.trap_resistance_insight),
        makeDim('memory', 'Memory Retention', insight.memory_retention_insight),
      ],
    },
    study_plan_tasks,
  };
}

export function usePerformanceReport(
  report: PsychometricReport | null | undefined,
  mode: 'single' | 'cumulative'
): PerformanceReportData | null {
  return useMemo(() => adaptPsychometricReport(report, mode), [report, mode]);
}
