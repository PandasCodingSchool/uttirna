import { useCallback, useState } from 'react';
import { saveGoals, tracker, weekday } from '../../api/planner';
import { makeStyles, useTheme } from '../../theme';
import { Donut } from '../../ui/charts/ring';
import { Stats } from '../../ui/report';
import { Chips, Heading, Note } from '../../ui/form';
import { Bar, Card, PlannerShell, useLoad } from '../../ui/planner';
import { T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

const dayState = (d: { date: string; total: number; done: number }, today: string) => {
  if (!d.total) return 'rest' as const;
  if (d.done >= d.total) return 'met' as const;
  if (d.done) return 'partly' as const;
  return d.date < today ? ('missed' as const) : null;
};

export default function PlannerProgressScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  // Plans are dated in Indian time, as the server counts them
  const [todayIst] = useState(() => new Date(Date.now() + 5.5 * 36e5).toISOString().slice(0, 10));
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
          <Stats
            items={[
              [`${data.hours} h`, 'studied'],
              [data.streak, 'day streak'],
              [`${data.calendar.filter((d) => d.done > 0).length} of ${data.calendar.filter((d) => d.total > 0).length}`, 'study days'],
            ]}
          />
          <Card>
            <V style={s.ringRow}>
              <Donut label={`${data.done} of ${data.total} tasks done`} slices={[{ label: 'Done', value: data.done, color: c.pri }, { label: 'Left', value: data.total - data.done, color: c.sf2 }]}>
                <T style={s.big}>{`${data.percent}%`}</T>
              </Donut>
              <V style={s.ringText}>
                <T style={s.title}>{`${data.done} of ${data.total} tasks done`}</T>
                <Note>{`${data.focus_minutes} focus minutes`}</Note>
              </V>
            </V>
          </Card>
          <Card>
            <Bar label="Today’s goal" done={data.today_done} total={data.daily_goal} value={`${data.today_done}/${data.daily_goal} tasks`} />
            <Chips label="Tasks a day" options={[1, 2, 3, 5, 8].map((n) => [n, String(n)] as const)} value={data.daily_goal} onChange={setGoal} />
            {failed ? <Note tone="bad">{failed}</Note> : null}
          </Card>
          <Heading>Day by day</Heading>
          <Card>
            <V style={s.grid}>
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <V key={`h${i}`} style={s.cell}><T style={s.head}>{d}</T></V>
              ))}
              {Array.from({ length: weekday(data.calendar[0].date) }, (_, i) => <V key={`pad${i}`} style={s.cell} />)}
              {data.calendar.map((d) => {
                const state = dayState(d, todayIst);
                return (
                  <V key={d.date} style={s.cell} accessible accessibilityLabel={`${d.date}: ${d.done} of ${d.total} done`}>
                    <V style={[s.square, state && s[state]]}>
                      <T style={state === 'met' ? s.numOn : s.num}>{String(new Date(d.date).getUTCDate())}</T>
                    </V>
                  </V>
                );
              })}
            </V>
            <V style={s.legend}>
              {(
                [
                  ['met', 'All done'],
                  ['partly', 'Partly'],
                  ['missed', 'Missed'],
                  ['rest', 'Nothing planned'],
                ] as const
              ).map(([state, label]) => (
                <V key={state} style={s.key}>
                  <V style={[s.swatch, s[state]]} />
                  <Note>{label}</Note>
                </V>
              ))}
            </V>
          </Card>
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
  ringRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  ringText: { flex: 1, gap: 4 },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  big: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '14.28%', alignItems: 'center', paddingVertical: 2 },
  head: { fontFamily: 'Manrope_400Regular', fontSize: 11, color: c.mut },
  square: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'transparent' },
  met: { backgroundColor: c.pri },
  partly: { backgroundColor: c.mist },
  missed: { borderWidth: 1, borderStyle: 'dashed', borderColor: c.ln2 },
  rest: { backgroundColor: c.sf2 },
  num: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  numOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.onPri },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  key: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  swatch: { width: 12, height: 12, borderRadius: 3 },
}));
