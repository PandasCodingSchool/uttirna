import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ApiError } from '../api/client';
import { recordAnswer } from '../api/practice';
import { Language, listQuestions, Question } from '../api/questions';
import { useAuth } from './AuthProvider';

export const GUEST_SET_SIZE = 5;

export type Answer = { optionId: string; correct: boolean };

type GuestState = {
  language: Language;
  setLanguage: (l: Language) => void;
  questions: Question[];
  answers: Record<string, Answer>;
  loading: boolean;
  error: string | null;
  /** Loads a fresh set: the first one, or the one after the set just played. */
  start: (which?: 'first' | 'next') => Promise<void>;
  answer: (questionId: string, a: Answer) => void;
};

const Ctx = createContext<GuestState | null>(null);

/** A guest's practice set. It lives in memory only and is gone when the app closes. */
export function GuestProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const page = useRef(1);

  const start = useCallback(async (which: 'first' | 'next' = 'first') => {
    setLoading(true);
    setError(null);
    setQuestions([]);
    setAnswers({});
    try {
      page.current = which === 'next' ? page.current + 1 : 1;
      let res = await listQuestions(page.current, GUEST_SET_SIZE);
      if (!res.items.length && page.current > 1) {
        page.current = 1;
        res = await listQuestions(1, GUEST_SET_SIZE);
      }
      setQuestions(res.items);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t load questions.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Once the guest signs in as a student, their answers join the account: they count
  // towards today's limit, and the wrong ones come back in revision and the mistake notebook.
  const { user } = useAuth();
  const carried = useRef(new Set<string>());
  useEffect(() => {
    if (user?.role !== 'STUDENT') return;
    const fresh = Object.entries(answers).filter(([id]) => !carried.current.has(id));
    fresh.forEach(([id]) => carried.current.add(id));
    (async () => {
      for (const [id, a] of fresh) {
        try {
          await recordAnswer(id, a.optionId);
        } catch (e) {
          // No connection: leave it to be tried again. A refusal (the daily limit) is final.
          if (e instanceof ApiError && e.status === 0) carried.current.delete(id);
        }
      }
    })();
  }, [user, answers]);

  // The first answer is the one that counts.
  const answer = useCallback((id: string, a: Answer) => setAnswers((all) => (all[id] ? all : { ...all, [id]: a })), []);

  const value = useMemo(
    () => ({ language, setLanguage, questions, answers, loading, error, start, answer }),
    [language, questions, answers, loading, error, start, answer],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useGuest() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useGuest must be used inside GuestProvider');
  return v;
}
