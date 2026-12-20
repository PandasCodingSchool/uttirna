import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Attempt, saveChallengeAnswer, startChallenge, submitChallenge } from '../../api/challenges';
import { makeStyles } from '../../theme';
import { Button, Note, Page } from '../../ui/form';
import { T, V } from '../../ui/primitives';
import { Options, QuestionBody } from '../../ui/question';
import { Notice } from '../../ui/state';

// The server returns neither saved answers nor time used when an attempt is resumed, so they are kept here while the app is open.
type Progress = { endsAt: number; picked: Record<number, number>; spent: Record<number, number> };
const progress: Record<number, Progress> = {};

export default function ChallengeAttemptScreen() {
  const s = useStyles();
  const { id = '' } = useLocalSearchParams<{ id?: string }>();
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [left, setLeft] = useState<number | null>(null);
  const [sending, setSending] = useState(false);
  const shownAt = useRef(0);
  const saves = useRef<Promise<unknown>>(Promise.resolve());
  const unsaved = useRef(new Set<number>());

  const load = useCallback(() => {
    setError(null);
    startChallenge(id).then(
      (a) => {
        const kept = (progress[a.attempt_id] ??= { endsAt: Date.now() + a.time_limit_minutes * 60000, picked: {}, spent: {} });
        shownAt.current = Date.now();
        setPicked(kept.picked);
        setLeft(Math.ceil((kept.endsAt - Date.now()) / 1000));
        setAttempt(a);
      },
      (e) => setError(e instanceof Error ? e.message : 'Couldn’t start the challenge.'),
    );
  }, [id]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a fetch on mount; state is set after the request starts
  useEffect(load, [load]);

  const q = attempt?.questions[index];

  /** Adds the time since the question appeared and, if it has an answer, sends both. */
  const record = useCallback(() => {
    if (!attempt || !q) return;
    const kept = progress[attempt.attempt_id];
    const now = Date.now();
    kept.spent[q.question_id] = (kept.spent[q.question_id] ?? 0) + (now - shownAt.current) / 1000;
    shownAt.current = now;
    const option = kept.picked[q.question_id];
    if (option == null) return;
    const questionId = q.question_id;
    unsaved.current.add(questionId);
    saves.current = saves.current.then(() =>
      saveChallengeAnswer(attempt.attempt_id, questionId, option, Math.round(kept.spent[questionId])).then(
        () => unsaved.current.delete(questionId),
        () => setError('An answer didn’t save. Check your connection; it is sent again when you submit.'),
      ),
    );
  }, [attempt, q]);

  const submit = useCallback(async () => {
    if (!attempt) return;
    setSending(true);
    record();
    try {
      await saves.current;
      const kept = progress[attempt.attempt_id];
      // Anything that failed earlier goes again before the attempt is closed
      for (const questionId of unsaved.current) {
        await saveChallengeAnswer(attempt.attempt_id, questionId, kept.picked[questionId], Math.round(kept.spent[questionId]));
      }
      await submitChallenge(attempt.attempt_id);
      delete progress[attempt.attempt_id];
      router.replace({ pathname: '/challenge-result', params: { id: attempt.challenge_id } });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t submit. Try again.');
      setSending(false);
    }
  }, [attempt, record]);

  const timedOut = useRef(false);
  useEffect(() => {
    if (!attempt) return;
    const tick = setInterval(() => {
      const seconds = Math.ceil((progress[attempt.attempt_id]?.endsAt - Date.now()) / 1000);
      setLeft(Math.max(0, seconds));
      if (seconds <= 0 && !timedOut.current) {
        timedOut.current = true;
        submit();
      }
    }, 500);
    return () => clearInterval(tick);
  }, [attempt, submit]);

  const pick = (optionId: string) => {
    if (!attempt || !q || !left) return;
    const kept = progress[attempt.attempt_id];
    kept.picked = { ...kept.picked, [q.question_id]: Number(optionId) };
    setPicked(kept.picked);
    record();
  };
  const move = (to: number) => {
    record();
    setIndex(to);
  };

  const last = !!attempt && index === attempt.questions.length - 1;
  const answered = Object.keys(picked).length;
  const clock = left == null ? '' : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;

  return (
    <Page
      title={attempt ? `${index + 1} of ${attempt.questions.length} · ${clock}` : 'Challenge'}
      from="challenges"
      footer={
        attempt ? (
          <>
            <V style={s.nav}>
              <V style={s.grow}><Button label="Previous" quiet disabled={!index || sending} onPress={() => move(index - 1)} /></V>
              <V style={s.grow}><Button label="Next" quiet disabled={last || sending} onPress={() => move(index + 1)} /></V>
            </V>
            <Button label={sending ? 'Submitting…' : `Submit · ${answered}/${attempt.questions.length} answered`} disabled={sending} onPress={submit} />
          </>
        ) : null
      }>
      {!attempt || !q ? (
        <Notice message={error} action="Try again" onPress={load} />
      ) : (
        <>
          {error ? <Note tone="bad">{error}</Note> : null}
          <QuestionBody key={q.question_id} q={{ text: q.text }} lang="en" />
          <Options
            options={q.options.map((o) => ({ ...o, option_id: String(o.option_id) }))}
            lang="en"
            picked={picked[q.question_id] == null ? null : String(picked[q.question_id])}
            onPick={pick}
          />
          <T style={s.hint}>Answers are not shown in a challenge. You get your score and place when you submit.</T>
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  grow: { flex: 1 },
  nav: { flexDirection: 'row', gap: 8 },
  hint: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
}));
