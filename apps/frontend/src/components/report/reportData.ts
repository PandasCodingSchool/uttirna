/** Reads the attempt report JSON into the few shapes the report tabs draw. */

export interface ReportQuestion {
  id: string;
  number: number;
  text: string;
  subject: string;
  topic: string;
  difficulty: string;
  confidence: 'SURE' | 'FIFTY_FIFTY' | 'GUESS' | null;
  seconds: number;
  switched: boolean;
  revisited: boolean;
  attempted: boolean;
  correct: boolean;
  marks: number;
  type: string;
  options: { label: string; text: string; correct: boolean; why?: string }[];
  selected: string | null;
  answer: string | null;
  solution: string;
  takeaways: string[];
  traps: string[];
}

export const CONFIDENCE_LABEL: Record<string, string> = { SURE: 'Sure', FIFTY_FIFTY: '50-50', GUESS: 'Guess' };

export function readQuestions(report: any): ReportQuestion[] {
  const raw: any[] = report?.part_1_per_question_analysis || report?.per_question_diagnostic_report || [];
  return raw
    .map((q, i): ReportQuestion => {
      const options = (q.options || []).map((o: any) => ({
        label: o.option_label,
        text: o.text,
        correct: Boolean(o.is_correct),
        why: o.distractor_analysis,
      }));
      const selected = q.user_selected_option || q.selected_option_label || null;
      const attempted = q.is_attempted ?? Boolean(selected);
      const explanation = q.explanation || {};
      return {
        id: String(q.question_id ?? i),
        number: q.question_number ?? i + 1,
        text: q.question_text || '',
        subject: q.subject || q.subject_name || 'Uncategorised',
        topic: q.topic || q.topic_name || 'General',
        difficulty: q.difficulty || '',
        confidence: q.confidence_level || null,
        seconds: Number(q.time_taken_seconds) || 0,
        switched: Boolean(q.is_option_switched),
        revisited: q.answer_round === 2,
        attempted,
        correct: Boolean(q.is_correct),
        marks: Number(q.marks_awarded ?? q.final_score) || 0,
        type: q.question_type_tag || '',
        options,
        selected,
        answer: q.correct_option || q.correct_option_label || options.find((o: any) => o.correct)?.label || null,
        solution: typeof explanation === 'string' ? explanation : explanation.detailed_solution || '',
        takeaways: explanation.key_takeaways || [],
        traps: explanation.common_traps || [],
      };
    })
    .sort((a, b) => a.number - b.number);
}

export function scorecard(report: any): any {
  return report?.part_2_exam_macro_scorecard || report?.part_3_aggregated_user_report || {};
}

export interface Bucket { name: string; right: number; total: number; pct: number; subject?: string }

/** Right-out-of-total per group, weakest last. */
export function groupScore(questions: ReportQuestion[], key: (q: ReportQuestion) => string): Bucket[] {
  const map = new Map<string, Bucket>();
  questions.forEach((q) => {
    const name = key(q);
    if (!name) return;
    const b = map.get(name) || { name, right: 0, total: 0, pct: 0, subject: q.subject };
    b.total += 1;
    if (q.correct) b.right += 1;
    b.pct = Math.round((b.right / b.total) * 100);
    map.set(name, b);
  });
  return [...map.values()].sort((a, b) => b.pct - a.pct || b.total - a.total);
}

export interface PlanTask {
  task_id: string;
  title: string;
  subject?: string;
  topic?: string;
  reasoning?: string;
  priority?: string;
  due_in_days?: number;
  allocated_time_minutes?: number;
  is_added_to_plan?: boolean;
  [key: string]: unknown;
}

export function readTasks(report: any): PlanTask[] {
  const card = scorecard(report);
  const list =
    [card.actionable_tasks, card.mentorship_insight?.study_plan_tasks, report?.llm_insight?.study_plan_tasks].find(
      (l) => Array.isArray(l) && l.length,
    ) || [];
  const rank: Record<string, number> = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
  return [...list].sort((a, b) => (rank[a.priority] ?? 4) - (rank[b.priority] ?? 4));
}

export const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, '0')}`;

export function duration(seconds: number): string {
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins} min`;
  return `${Math.floor(mins / 60)} h ${mins % 60} min`;
}

export const num = (n: number) => String(Math.round(n * 100) / 100);

export const signed = (n: number) => (n > 0 ? `+${num(n)}` : n < 0 ? `−${num(Math.abs(n))}` : '0');

export function dayName(inDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + inDays);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}
