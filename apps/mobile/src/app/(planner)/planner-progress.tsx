import { useCallback, useState } from 'react';
import { saveGoals, tracker, weekday } from '../../api/planner';
import { makeStyles } from '../../theme';
import { Chips, Heading, Note } from '../../ui/form';
import { Bar, Card, PlannerShell, useLoad } from '../../ui/planner';
import { T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function PlannerProgressScreen() {
  const s = useStyles();
  const [range, setRange] = useState<'week' | 'month'>('week');
  const load = useCallback(() => tracker(range), [range]);
  const { data, error, reload } = useLoad(load);
  const [failed, setFailed] = useState<string | null>(null);

  const setGoal = async (daily_goal: number) => {
    setFailed(null);
    try {
      await saveGoals({ daily_goal });
      await reload();
    } catch (e) {
      setFailed(e instanceof Error ? e.message : 'Couldn’t save your goal.');
    }
  };

  return (
    <PlannerShell tab="planner-progress">
      <Chips options={[['week', 'This week'], ['month', 'This month']]} value={range} onChange={setRange} />
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <V style={s.tiles}>
            {[
              [`${data.percent}%`, `${data.done}/${data.total} tasks`],
              [`${data.hours} h`, 'studied'],
              [String(data.streak), 'day streak'],
              [`${data.focus_minutes}`, 'focus min'],
            ].map(([big, small]) => (
              <V key={small} style={s.tile}>
                <T style={s.big}>{big}</T>
                <Note>{small}</Note>
              </V>
            ))}
          </V>
          <Card>
            <Bar label="Today’s goal" done={data.today_done} total={data.daily_goal} value={`${data.today_done}/${data.daily_goal} tasks`} />
            <Chips label="Tasks a day" options={[1, 2, 3, 5, 8].map((n) => [n, String(n)] as const)} value={data.daily_goal} onChange={setGoal} />
            {failed ? <Note tone="bad">{failed}</Note> : null}
          </Card>
          <Heading>Day by day</Heading>
          <V style={s.grid}>
            {Array.from({ length: weekday(data.calendar[0].date) }, (_, i) => <V key={`pad${i}`} style={s.cell} />)}
            {data.calendar.map((d) => (
              <V key={d.date} style={s.cell} accessibilityLabel={`${d.date}: ${d.done} of ${d.total} done`}>
                <V style={[s.square, d.done > 0 && s.partly, d.total > 0 && d.done === d.total && s.full]}>
                  <T style={d.total > 0 && d.done === d.total ? s.numOn : s.num}>{String(new Date(d.date).getUTCDate())}</T>
                </V>
              </V>
            ))}
          </V>
          {data.subjects.length ? <Heading>Subjects</Heading> : null}
          {data.subjects.map((x) => <Bar key={x.name} label={x.name} done={x.done} total={x.total} />)}
          <Heading>Tips</Heading>
          {data.tips.map((t) => <Note key={t}>{t.replaceAll('**', '')}</Note>)}
        </>
      )}
    </PlannerShell>
  );
}

const useStyles = makeStyles((c) => ({
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: { flexGrow: 1, flexBasis: '40%', backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 14 },
  big: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '14.28%', alignItems: 'center', paddingVertical: 3 },
  square: { width: 36, height: 36, borderRadius: 10, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  partly: { backgroundColor: c.mist },
  full: { backgroundColor: c.pri },
  num: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  numOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.onPri },
}));
