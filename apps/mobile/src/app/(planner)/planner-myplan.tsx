import { router } from 'expo-router';
import { useState } from 'react';
import { addDays, clearPlan, dayLabel, planOverview, todayKey } from '../../api/planner';
import { makeStyles } from '../../theme';
import { Button, Heading, Note, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { Bar, Card, draft, PlannerShell, useLoad } from '../../ui/planner';
import { T } from '../../ui/primitives';
import { Notice } from '../../ui/state';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function PlannerMyplanScreen() {
  const s = useStyles();
  const { data, error, reload } = useLoad(planOverview);
  const [confirming, setConfirming] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  const create = () => {
    draft.req = null;
    go('planner-create-1')();
  };
  const remove = async () => {
    if (!confirming) return setConfirming(true);
    setConfirming(false);
    setFailed(null);
    try {
      await clearPlan();
      await reload();
    } catch (e) {
      setFailed(e instanceof Error ? e.message : 'Couldn’t delete the plan.');
    }
  };

  const plan = data?.plan;
  const today = todayKey();
  const dayNumber = plan ? Math.floor((Date.parse(today) - Date.parse(plan.start_date)) / 864e5) + 1 : 0;
  const o = plan?.options;

  return (
    <PlannerShell tab="planner-myplan">
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : !plan ? (
        <>
          <Note>You don’t have a study plan yet. Pick your exam, the days you have and your hours.</Note>
          <Button label="Create a plan" onPress={create} />
        </>
      ) : (
        <>
          <Card>
            <T style={s.title}>{`${plan.exam_label ?? 'Study plan'} · ${plan.days} days`}</T>
            <Bar label={dayNumber > plan.days ? 'Plan finished' : `Day ${Math.max(1, dayNumber)}`} done={data.done} total={data.topics} value={`${data.done}/${data.topics} topics`} />
            <Note>
              {[
                o?.hours ? `${o.hours} h a day` : null,
                o?.mock != null ? `${DAYS[o.mock]} mock` : null,
                o?.rest != null ? `${DAYS[o.rest]} rest` : null,
                data.end_date ? `ends ${dayLabel(data.end_date)}` : null,
              ].filter(Boolean).join(' · ')}
            </Note>
          </Card>
          {data.auto_catchup ? <Note>{data.auto_catchup}</Note> : null}
          <Heading>Subjects</Heading>
          {data.subjects.map((x) => <Bar key={x.name} label={x.name} done={x.done} total={x.total} />)}
          <Heading>Coming up</Heading>
          {data.day_list
            .filter((d) => d.date >= today && d.date < addDays(today, 7))
            .map((d) => (
              <Row
                key={d.date}
                title={dayLabel(d.date)}
                detail={`${d.subjects.join(', ') || 'Study'} · ${d.done}/${d.total} done`}
                onPress={() => router.push({ pathname: '/planner-today', params: { date: d.date } })}
              />
            ))}
          {failed ? <Note tone="bad">{failed}</Note> : null}
          <Button label="Make a new plan" onPress={create} />
          <Button label={confirming ? 'Tap again to delete the plan' : 'Delete plan'} quiet onPress={remove} />
        </>
      )}
    </PlannerShell>
  );
}

const useStyles = makeStyles((c) => ({
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
}));
