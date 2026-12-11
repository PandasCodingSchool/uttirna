import { useEffect, useState } from 'react';
import { fetchActiveExamTypes } from '../../services/examTypeService';
import { guardedFetch } from '../../utils/apiGuard';
import { extractCanonicalExamName } from '../../utils/formatEnum';

/** The exam filter value the API understands ('upsc', 'mpsc', …) for an exam or paper name. */
export function examKey(name?: string | null): string {
  const c = extractCanonicalExamName(name).toLowerCase();
  return c.includes('upsc') ? 'upsc' : c.split(' ')[0];
}

export interface ExamOption { value: string; label: string }

export function useExamOptions(): ExamOption[] {
  const [options, setOptions] = useState<ExamOption[]>([]);
  useEffect(() => {
    fetchActiveExamTypes()
      .then((types) => setOptions(types.map((t) => ({ value: t.type, label: t.name }))))
      .catch(() => setOptions([]));
  }, []);
  return options;
}

export interface BankQuestion { subject: string; topic: string; year: number | null }

/** Every published question for an exam, reduced to what the subject and frequency views count. */
export function useQuestionBank(exam: string): { questions: BankQuestion[] | null; failed: boolean } {
  const [state, setState] = useState<{ questions: BankQuestion[] | null; failed: boolean }>({ questions: null, failed: false });

  useEffect(() => {
    let live = true;
    setState({ questions: null, failed: false });
    const page = async (n: number) => {
      const params = new URLSearchParams({ limit: '100', page: String(n), language: 'en', include_solutions: 'false' });
      if (exam) params.set('exam_name', exam);
      const res = await guardedFetch(`/api/v1/questions?${params}`);
      if (!res.ok) throw new Error('questions request failed');
      return res.json();
    };
    (async () => {
      const first = await page(1);
      const rest = await Promise.all(
        Array.from({ length: Math.max(Math.min(first.pages || 1, 50) - 1, 0) }, (_, i) => page(i + 2)),
      );
      const items = [first, ...rest].flatMap((d) => d.items || []);
      if (!live) return;
      setState({
        failed: false,
        questions: items.map((q: any) => ({
          subject: q.hierarchy?.[0]?.subject_name || 'Uncategorised',
          topic: q.hierarchy?.[0]?.topic_name || 'General',
          year: q.source_year || null,
        })),
      });
    })().catch(() => live && setState({ questions: null, failed: true }));
    return () => {
      live = false;
    };
  }, [exam]);

  return state;
}

export function countBy<T>(items: T[], key: (item: T) => string): [string, number][] {
  const counts = new Map<string, number>();
  items.forEach((i) => counts.set(key(i), (counts.get(key(i)) || 0) + 1));
  return [...counts].sort((a, b) => b[1] - a[1]);
}

/** Link into an untimed practice session. Without `exam` that page assumes UPSC, so say "All Exams". */
export function practiceUrl(params: Record<string, string | undefined>): string {
  const q = new URLSearchParams({ exam: 'All Exams' });
  Object.entries(params).forEach(([k, v]) => v && q.set(k, v));
  return `/practice-exam?${q}`;
}
