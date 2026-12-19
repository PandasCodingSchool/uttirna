import { useCallback, useEffect, useRef, useState } from 'react';
import type { AtlasFeatureItem } from '../../types/atlas';

export interface QuizState {
  active: boolean;
  score: number;
  attempts: number;
  targetIndex: number | null;
  locked: boolean;
  feedback: {
    ok: boolean;
    pickedIndex: number;
    targetIndex: number;
  } | null;
}

const INITIAL_QUIZ: QuizState = {
  active: false,
  score: 0,
  attempts: 0,
  targetIndex: null,
  locked: false,
  feedback: null,
};

export function useAtlasQuiz(items: AtlasFeatureItem[], onAskQuestion?: () => void) {
  const [quiz, setQuiz] = useState<QuizState>(INITIAL_QUIZ);
  const timerRef = useRef<number | null>(null);
  const onAskRef = useRef(onAskQuestion);

  useEffect(() => {
    onAskRef.current = onAskQuestion;
  }, [onAskQuestion]);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const askNext = useCallback((score: number, attempts: number, count: number) => {
    if (count <= 0) return;
    const targetIndex = Math.floor(Math.random() * count);
    setQuiz({
      active: true,
      score,
      attempts,
      targetIndex,
      locked: false,
      feedback: null,
    });
    onAskRef.current?.();
  }, []);

  const startQuiz = useCallback(() => {
    clearTimer();
    if (items.length === 0) return;
    askNext(0, 0, items.length);
  }, [askNext, clearTimer, items.length]);

  const stopQuiz = useCallback(() => {
    clearTimer();
    setQuiz(INITIAL_QUIZ);
  }, [clearTimer]);

  const answerQuiz = useCallback(
    (pickedIndex: number): number | null => {
      if (!quiz.active || quiz.locked || quiz.targetIndex === null) return null;
      const ok = pickedIndex === quiz.targetIndex;
      const nextAttempts = quiz.attempts + 1;
      const nextScore = quiz.score + (ok ? 1 : 0);
      const revealedTarget = quiz.targetIndex;
      const currentCount = items.length;

      setQuiz({
        active: true,
        score: nextScore,
        attempts: nextAttempts,
        targetIndex: revealedTarget,
        locked: true,
        feedback: {
          ok,
          pickedIndex,
          targetIndex: revealedTarget,
        },
      });

      clearTimer();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        askNext(nextScore, nextAttempts, currentCount);
      }, 2200);

      return revealedTarget;
    },
    [askNext, clearTimer, items.length, quiz],
  );

  return {
    quiz,
    startQuiz,
    stopQuiz,
    answerQuiz,
  };
}
