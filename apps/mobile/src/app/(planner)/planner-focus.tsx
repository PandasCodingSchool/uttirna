import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import Svg, { Circle } from 'react-native-svg';
import { logFocus } from '../../api/planner';
import { makeStyles, useTheme } from '../../theme';
import { Button, Note, Page } from '../../ui/form';
import { back } from '../../ui/nav';
import { T, V } from '../../ui/primitives';

const SESSION = 25 * 60;
const RING = 2 * Math.PI * 110;

export default function PlannerFocusScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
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
        <V style={s.ring}>
          <Svg width={244} height={244} viewBox="0 0 244 244" style={s.arc}>
            <Circle cx="122" cy="122" r="110" fill="none" stroke={c.sf2} strokeWidth={12} />
            <Circle cx="122" cy="122" r="110" fill="none" stroke={c.pri} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${RING} ${RING}`} strokeDashoffset={RING * (elapsed / SESSION)} />
          </Svg>
          <T style={s.clock}>{`${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`}</T>
          <Note>of 25 min</Note>
        </V>
        {done ? <Note tone="ok">Session complete. Take a 5 minute break.</Note> : null}
      </V>
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  wrap: { alignItems: 'center', gap: 12, paddingTop: 48 },
  ring: { width: 244, height: 244, alignItems: 'center', justifyContent: 'center' },
  arc: { position: 'absolute', transform: [{ rotate: '-90deg' }] },
  task: { fontFamily: 'Manrope_700Bold', fontSize: 16, color: c.ink, textAlign: 'center' },
  clock: { fontFamily: 'Manrope_800ExtraBold', fontSize: 56, color: c.ink, fontVariant: ['tabular-nums'] },
}));
