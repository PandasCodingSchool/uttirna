import { doneFeedback } from '../ui/haptics';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import {
  attemptQuestions, attemptState, Confidence, heartbeat, Response, savedResponse, saveResponses, startAttempt, submitAttempt, TestQuestion,
} from '../api/attempts';
import type { Language } from '../api/questions';

export type Mine = { optionId: string | null; marked: boolean; seconds: number; confidence: Confidence | null };
const BLANK: Mine = { optionId: null, marked: false, seconds: 0, confidence: null };

/**
 * One timed test: loads or resumes it, keeps the clock, saves answers as they are given and submits.
 * Anything not yet saved goes up again with the next save and with the submission.
 */
export function useAttempt(examId: string, language: Language | undefined, onSubmitted: (attemptId: string) => void) {
  const [attempt, setAttempt] = useState<{ id: string; name: string; language: Language; questions: TestQuestion[] } | null>(null);
  const [paused, setPaused] = useState(false);
  const stopped = useRef(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Mine>>({});
  const [remaining, setRemaining] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // The latest values, for timers and saves that outlive a render.
  const all = useRef<Record<string, Mine>>({});
  const dirty = useRef(new Set<string>());
  const left = useRef(0);
  const current = useRef('');
  const done = useRef(false);

  const change = useCallback((questionId: string, patch: Partial<Mine>) => {
    all.current = { ...all.current, [questionId]: { ...(all.current[questionId] ?? BLANK), ...patch } };
    dirty.current.add(questionId);
    setAnswers(all.current);
  }, []);

  const toResponse = (id: string): Response => {
    const a = all.current[id] ?? BLANK;
    return { question_id: id, selected_option_id: a.optionId, is_marked_for_review: a.marked, time_spent_seconds: Math.round(a.seconds), confidence_level: a.confidence };
  };

  const save = useCallback(async (attemptId: string) => {
    const ids = [...dirty.current];
    if (!ids.length || done.current) return;
    dirty.current.clear();
    try {
      const res = await saveResponses(attemptId, ids.map(toResponse));
      setNotice(res.daily_limit_skipped ? 'Today’s free question limit is used up: new answers aren’t being counted.' : null);
    } catch {
      ids.forEach((id) => dirty.current.add(id));
      setNotice('Not saved yet. We’ll try again.');
    }
  }, []);

  const load = useCallback(async () => {
    setError(null);
    try {
      const { attempt_id: id } = await startAttempt(examId, language);
      const [state, { questions }] = await Promise.all([attemptState(id), attemptQuestions(id)]);
      // Bring back what was answered or marked before the test was left.
      const restored: Record<string, Mine> = {};
      await Promise.all(
        state.palette
          .filter((p) => /ANSWERED|MARKED/.test(p.question_status))
          .map(async (p) => {
            const { response_state: r } = await savedResponse(id, p.question_number);
            restored[String(p.question_id)] = {
              optionId: r.selected_option_id == null ? null : String(r.selected_option_id),
              marked: r.is_marked_for_review,
              seconds: r.time_spent_seconds,
              confidence: r.confidence_level ?? null,
            };
          }),
      );
      all.current = restored;
      done.current = false;
      left.current = state.remaining_seconds;
      setAnswers(restored);
      setRemaining(state.remaining_seconds);
      setIndex(Math.min(Math.max(0, state.current_question_index - 1), questions.length - 1));
      setAttempt({ id: String(id), name: state.exam_name, language: state.language ?? language ?? 'en', questions });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t start the test.');
    }
  }, [examId, language]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a fetch on mount; state is set after the request starts
    load();
  }, [load]);

  const submit = useCallback(
    async (reason = 'USER_CLICKED_SUBMIT') => {
      if (!attempt || done.current) return;
      done.current = true;
      setSubmitting(true);
      try {
        await submitAttempt(attempt.id, Object.keys(all.current).map(toResponse), reason);
        doneFeedback();
        onSubmitted(attempt.id);
      } catch (e) {
        done.current = false;
        setSubmitting(false);
        setNotice(e instanceof Error ? e.message : 'Couldn’t submit. Try again.');
      }
    },
    [attempt, onSubmitted],
  );

  const questionId = attempt?.questions[index] ? String(attempt.questions[index].question_id) : '';
  useEffect(() => {
    current.current = questionId;
  }, [questionId]);

  // The clock runs only while the app is open on this screen.
  useEffect(() => {
    if (!attempt) return;
    let ticks = 0;
    const timer = setInterval(() => {
      if (done.current || stopped.current || AppState.currentState === 'background') return;
      left.current = Math.max(0, left.current - 1);
      setRemaining(left.current);
      const id = current.current;
      // Reading counts too: time runs from when the question is shown, not from the first tap on an option
      const a = all.current[id] ?? BLANK;
      if (id) all.current = { ...all.current, [id]: { ...a, seconds: a.seconds + 1 } };
      if (++ticks % 15 === 0) {
        heartbeat(attempt.id, left.current).catch(() => {});
        save(attempt.id);
      }
      if (left.current === 0) submit('TIME_EXPIRED');
    }, 1000);
    return () => {
      clearInterval(timer);
      // Leaving: record the time used and anything unsaved.
      if (!done.current) {
        heartbeat(attempt.id, left.current).catch(() => {});
        save(attempt.id);
      }
    };
  }, [attempt, save, submit]);

  const pick = (optionId: string | null) => {
    if (!attempt) return;
    // A cleared answer has no confidence.
    change(questionId, optionId ? { optionId } : { optionId, confidence: null });
    save(attempt.id);
  };
  const toggleMark = () => {
    if (!attempt) return;
    change(questionId, { marked: !all.current[questionId]?.marked });
    save(attempt.id);
  };

  const rate = (confidence: Confidence) => {
    if (!attempt || !all.current[questionId]?.optionId) return;
    change(questionId, { confidence: all.current[questionId].confidence === confidence ? null : confidence });
    save(attempt.id);
  };
  /** Stops the clock and records where it stopped. */
  const pause = (on: boolean) => {
    stopped.current = on;
    setPaused(on);
    if (on && attempt) {
      heartbeat(attempt.id, left.current).catch(() => {});
      save(attempt.id);
    }
  };

  return { attempt, index, setIndex, answers, remaining, error, notice, submitting, paused, load, pick, toggleMark, rate, pause, submit };
}
