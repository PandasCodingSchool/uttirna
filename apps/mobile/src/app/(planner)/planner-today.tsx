import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  addDays, completeTask, dayLabel, planOverview, PlannerTask, reopenTask, skipTask, tasksBetween, todayKey, weekday,
} from '../../api/planner';
import { makeStyles } from '../../theme';
import { Button, Note } from '../../ui/form';
import { go } from '../../ui/nav';
import { Check, PlannerShell, useLoad } from '../../ui/planner';
import { Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function PlannerTodayScreen() {
  const s = useStyles();
  const { date } = useLocalSearchParams<{ date?: string }>();
  const today = todayKey();
  const [picked, setPicked] = useState<string | null>(null);
  const selected = picked ?? date ?? today;
  const week = addDays(selected, -weekday(selected));
  const [actionError, setActionError] = useState<string | null>(null);

  const load = useCallback(async () => {
    // The overview moves missed topics forward (auto catch-up), so it comes before the tasks
    const overview = await planOverview();
    return { overview, tasks: await tasksBetween(week, addDays(week, 6)) };
  }, [week]);
  const { data, error, reload } = useLoad(load);

  const act = async (fn: () => Promise<unknown>) => {
    setActionError(null);
    try {
      await fn();
      await reload();
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Couldn’t save.');
    }
  };

  const tasks = data?.tasks.filter((t) => t.date === selected) ?? [];
  const next = tasks.find((t) => !t.done);
  const practise = (t: PlannerTask) => {
    const { subject, topic } = t.practice!;
    if (subject) router.push({ pathname: '/practice-question', params: { subject, topic: topic ?? '' } });
    else router.push('/practice');
  };

  return (
    <PlannerShell
      tab="planner-today"
      footer={
        next ? (
          <V style={s.grow}>
            <Button label="25-min focus" quiet onPress={() => router.push({ pathname: '/planner-focus', params: { taskId: next.id, title: next.title, subject: next.subject ?? '' } })} />
          </V>
        ) : null
      }>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <V style={s.week}>
            {Array.from({ length: 7 }, (_, i) => addDays(week, i)).map((d) => {
              const on = d === selected;
              const open = data.tasks.some((t) => t.date === d && !t.done);
              return (
                <Press key={d} style={[s.day, on && s.dayOn]} onPress={() => setPicked(d)} accessibilityLabel={dayLabel(d)} accessibilityState={{ selected: on }}>
                  <T style={on ? s.dayTextOn : s.daySmall}>{'MTWTFSS'[weekday(d)]}</T>
                  <T style={on ? s.dayNumOn : s.dayNum}>{String(new Date(d).getUTCDate())}</T>
                  <V style={[s.dot, open && (on ? s.dotOn : s.dotOpen)]} />
                </Press>
              );
            })}
          </V>
          <V style={s.arrows}>
            <Press style={s.arrow} onPress={() => setPicked(addDays(selected, -7))}><T style={s.link}>‹ Last week</T></Press>
            <Press style={s.arrow} onPress={() => setPicked(addDays(selected, 7))}><T style={s.link}>Next week ›</T></Press>
          </V>
          {data.overview.auto_catchup ? <Note>{data.overview.auto_catchup}</Note> : null}
          {data.overview.missed ? (
            <Press style={s.banner} onPress={go('planner-catchup')}>
              <T style={s.bannerText}>{`${data.overview.missed} missed ${data.overview.missed === 1 ? 'topic' : 'topics'} to catch up`}</T>
              <T style={s.link}>Catch up</T>
            </Press>
          ) : null}
          <V style={s.head}>
            <T style={s.heading}>{dayLabel(selected)}</T>
            <Note>{`${tasks.reduce((n, t) => n + t.minutes, 0)} min planned`}</Note>
          </V>
          {actionError ? <Note tone="bad">{actionError}</Note> : null}
          {tasks.map((t) => (
            <V key={t.id} style={s.task}>
              <Check on={t.done} label={t.title} onPress={() => act(() => (t.done ? reopenTask(t.id) : completeTask(t.id)))} />
              <V style={s.grow}>
                <T style={s.meta}>{[t.subject, `${t.minutes} min`].filter(Boolean).join(' · ')}</T>
                <T style={[s.taskTitle, t.done && s.struck]}>{t.title}</T>
                {!t.done ? (
                  <Press style={s.skip} onPress={() => act(() => skipTask(t.id))}><T style={s.link}>Move to next day</T></Press>
                ) : null}
              </V>
              {!t.done && t.practice ? (
                <Press style={s.practise} onPress={() => practise(t)}><T style={s.practiseText}>Practise</T></Press>
              ) : null}
            </V>
          ))}
          {!tasks.length ? <Note>{data.overview.plan ? 'Nothing planned for this day.' : 'You don’t have a study plan yet.'}</Note> : null}
          {!data.overview.plan ? <Button label="Create a plan" onPress={go('planner-create-1')} /> : null}
        </>
      )}
    </PlannerShell>
  );
}

const useStyles = makeStyles((c) => ({
  grow: { flex: 1 },
  week: { flexDirection: 'row', gap: 5 },
  day: { flex: 1, height: 66, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, gap: 2, alignItems: 'center', justifyContent: 'center' },
  dayOn: { backgroundColor: c.pri, borderColor: c.pri },
  daySmall: { fontFamily: 'Manrope_400Regular', fontSize: 11, color: c.mut },
  dayNum: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  dayTextOn: { fontFamily: 'Manrope_400Regular', fontSize: 11, color: c.onPri },
  dayNumOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  dot: { width: 6, height: 6, borderRadius: 3 },
  dotOpen: { backgroundColor: c.amb },
  dotOn: { backgroundColor: c.onPri },
  arrows: { flexDirection: 'row', justifyContent: 'space-between' },
  arrow: { minHeight: 32, justifyContent: 'center' },
  link: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: c.ambT },
  bannerText: { flex: 1, fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  head: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  heading: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink },
  task: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln },
  meta: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut },
  taskTitle: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, lineHeight: 20 },
  struck: { color: c.mut, textDecorationLine: 'line-through' },
  skip: { alignSelf: 'flex-start', minHeight: 28, justifyContent: 'center' },
  practise: { height: 40, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  practiseText: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
}));
