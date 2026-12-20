import { useCallback, useState } from 'react';
import { addDays, catchUp, dayLabel, planOverview, tasksBetween, todayKey } from '../../api/planner';
import { Button, Note, Page, Row } from '../../ui/form';
import { back } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function PlannerCatchupScreen() {
  const load = useCallback(async () => {
    const overview = await planOverview();
    const today = todayKey();
    // The server takes at most 62 days at a time
    const past = await tasksBetween(addDays(today, -60), addDays(today, -1));
    return { auto: overview.auto_catchup, missed: past.filter((t) => t.planned && !t.done && !t.block) };
  }, []);
  const { data, error, reload } = useLoad(load);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  const spread = async () => {
    setBusy(true);
    setFailed(null);
    try {
      await catchUp();
      back('planner-today')();
    } catch (e) {
      setFailed(e instanceof Error ? e.message : 'Couldn’t move the topics.');
      setBusy(false);
    }
  };

  return (
    <Page title="Catch up" from="planner-today" footer={data?.missed.length ? <Button label="Spread over the coming days" disabled={busy} onPress={spread} /> : null}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {data.auto ? <Note tone="ok">{data.auto}</Note> : null}
          <Note>{data.missed.length ? 'These topics weren’t finished on their day.' : 'Nothing to catch up on. You’re on track.'}</Note>
          {data.missed.map((t) => <Row key={t.id} title={t.title} detail={`${dayLabel(t.date)} · ${t.minutes} min`} />)}
          {failed ? <Note tone="bad">{failed}</Note> : null}
        </>
      )}
    </Page>
  );
}
