export type DimensionStatus = 'strong' | 'caution' | 'critical';

export interface DimensionInsight {
  key: string;
  title: string;
  insight: string;
  status: DimensionStatus;
  metricBadge?: string;
}

export type ActivityType =
  | 'CONCEPT_REVISION'
  | 'TARGETED_MCQ_PRACTICE'
  | 'ERROR_LOG_AUDIT'
  | 'FLASHCARD_SPACED_REVIEW'
  | 'PACING_DRILL';

export type TaskPriority = 'HIGH' | 'MEDIUM' | 'LOW';

export interface StudyPlanTask {
  id: string;
  title: string;
  duration_minutes: number;
  activity_type: ActivityType;
  priority: TaskPriority;
  due_timeframe: string;
  checklist: string[];
}

export interface MasteryItem {
  label: string;
  accuracy_pct: number;
  correct: number;
  total: number;
}

export interface PerformanceReportData {
  exam_title: string;
  exam_date: string;
  attempt_label: string;
  net_score: number;
  total_marks: number;
  positive_marks: number;
  negative_marks: number;
  cutoff_marks: number;
  benchmark_verdict: string;
  accuracy_pct: number;
  attempt_rate_pct: number;
  correct_count: number;
  wrong_count: number;
  unattempted_count: number;
  total_questions: number;
  avg_time_per_question_sec: number;
  expected_time_seconds: number;
  executive_summary: string;
  closing_mentorship_advice: string;
  tactical_strengths: string[];
  critical_vulnerabilities: string[];
  difficulty_mastery: MasteryItem[];
  subject_mastery: MasteryItem[];
  pacing_stats: {
    strategic_skips: number;
    hesitated_overtime: number;
    time_starved: number;
  };
  trap_stats: {
    fifty_fifty_accuracy_pct: number | null;
    answer_switches_positive: number;
    answer_switches_negative: number;
  };
  pacing_and_unattempted_diagnosis: string;
  distractor_trap_critique: string;
  dimensions: {
    core_mastery: DimensionInsight[];
    temperament_speed: DimensionInsight[];
    precision_retention: DimensionInsight[];
  };
  study_plan_tasks: StudyPlanTask[];
}
