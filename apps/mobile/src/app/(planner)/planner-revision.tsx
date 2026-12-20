import { useState } from 'react';
import { addRevisionPlan, PRO_PLANNER_CODE, revisionPlan } from '../../api/planner';
import { ApiError } from '../../api/client';
import { Button, Heading, Note, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { Bar, Card, PlannerShell, useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function PlannerRevisionScreen() {
  const { data, error, reload } = useLoad(revisionPlan);
  const [status, setStatus] = useState<{ text: string; tone: 'ok' | 'bad' } | null>(null);
  const [busy, setBusy] = useState(false);
  const locked = error instanceof ApiError && error.code === PRO_PLANNER_CODE;

  const add = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const { added } = await addRevisionPlan();
      setStatus({ text: added ? `Added ${added} tasks to your planner.` : 'These are already in your planner.', tone: 'ok' });
    } catch (e) {
      setStatus({ text: e instanceof Error ? e.message : 'Couldn’t add the plan.', tone: 'bad' });
    }
    setBusy(false);
  };

  return (
    <PlannerShell tab="planner-revision">
      {locked ? (
        <>
          <Note>The 7-day revision plan, built from your weak subjects and repeated mistakes, is part of Pro.</Note>
          <Button label="See Pro" onPress={go('plans')} />
        </>
      ) : !data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {data.sample ? <Note>This is an example. Answer more questions and the plan will use your own results.</Note> : null}
          {data.subjects.map((x) => <Bar key={x.name} label={x.name} done={x.accuracy} total={100} value={`${x.accuracy}%`} />)}
          {data.mistakes.length ? <Heading>Mistakes you repeat</Heading> : null}
          {data.mistakes.map((m) => (
            <Row key={m.question_id} title={m.question.split('\n')[0].length > 70 ? `${m.question.slice(0, 70).trim()}…` : m.question.split('\n')[0]} detail={`${m.subject} · missed ${m.wrong} ${m.wrong === 1 ? 'time' : 'times'}`} onPress={go('mistakes')} />
          ))}
          <Heading>7-day revision plan</Heading>
          {data.plan.map((day, i) => (
            <Card key={i}>
              <Heading>{`Day ${i + 1}`}</Heading>
              {day.map((t) => <Note key={t.title}>{`${t.title} · ${t.minutes} min`}</Note>)}
            </Card>
          ))}
          {status ? <Note tone={status.tone}>{status.text}</Note> : null}
          {!data.sample ? <Button label="Add to my planner" disabled={busy} onPress={add} /> : null}
        </>
      )}
      <Button label="Questions due for revision" quiet onPress={go('srs-session')} />
    </PlannerShell>
  );
}
