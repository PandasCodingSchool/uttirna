import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { logFocus } from '../../api/planner';
import { makeStyles } from '../../theme';
import { Button, Note, Page } from '../../ui/form';
import { back } from '../../ui/nav';
import { T, V } from '../../ui/primitives';

const SESSION = 25 * 60;

export default function PlannerFocusScreen() {
  const s = useStyles();
  const { taskId, title, subject } = useLocalSearchParams<{ taskId?: string; title?: string; subject?: string }>();
  // Time is counted from the clock, so it stays right if the app sleeps
  const [startedAt, setStartedAt] = useState<number | null>(() => Date.now());
  const [banked, setBanked] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const elapsed = Math.min(SESSION, banked + (startedAt ? Math.max(0, now - startedAt) / 1000 : 0));
  const left = Math.ceil(SESSION - elapsed);
  const done = left <= 0;

  useEffect(() => {
    if (!startedAt || done) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [startedAt, done]);

  // Saved once: when the session completes, or with whatever was done on leaving
  const seconds = useRef(0);
  const logged = useRef(false);
  const save = useCallback(() => {
    const minutes = Math.round(seconds.current / 60);
    if (logged.current || minutes < 1) return;
    logged.current = true;
    logFocus(minutes, taskId ? Number(taskId) : undefined).catch(() => {
      logged.current = false;
    });
  }, [taskId]);
  useEffect(() => {
    seconds.current = elapsed;
    if (done) save();
  }, [elapsed, done, save]);
  useEffect(() => save, [save]);

  const pause = () => {
    if (startedAt) {
      setBanked(elapsed);
      setStartedAt(null);
    } else {
      const t = Date.now();
      setNow(t);
      setStartedAt(t);
    }
  };

  return (
    <Page
      title="Focus"
      from="planner-today"
      footer={
        <>
          {!done ? <Button label={startedAt ? 'Pause' : 'Resume'} quiet onPress={pause} /> : null}
          <Button label={done ? 'Done' : 'End session'} onPress={back('planner-today')} />
        </>
      }>
      <V style={s.wrap}>
        {subject ? <Note>{subject}</Note> : null}
        <T style={s.task}>{title ?? 'Study session'}</T>
        <T style={s.clock}>{`${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`}</T>
        <Note>{done ? 'Session complete. Take a 5 minute break.' : 'of 25 minutes'}</Note>
      </V>
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  wrap: { alignItems: 'center', gap: 12, paddingTop: 48 },
  task: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, textAlign: 'center' },
  clock: { fontFamily: 'Manrope_800ExtraBold', fontSize: 64, color: c.ink, fontVariant: ['tabular-nums'] },
}));
