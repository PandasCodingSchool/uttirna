import { useState } from 'react';
import { addRevisionPlan, PRO_PLANNER_CODE, revisionPlan } from '../../api/planner';
import { ApiError } from '../../api/client';
import { Button, Heading, Note } from '../../ui/form';
import { go } from '../../ui/nav';
import { Card, PlannerShell, useLoad } from '../../ui/planner';
import { Press, T, V } from '../../ui/primitives';
import { makeStyles } from '../../theme';
import { Notice } from '../../ui/state';

export default function PlannerRevisionScreen() {
  const s = useStyles();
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
          {data.subjects.length ? (
            <V style={s.pair}>
              {(
                [
                  ['↑ Strong', s.good, [...data.subjects].sort((x, y) => y.accuracy - x.accuracy).filter((x) => x.accuracy >= 60)],
                  ['↓ Needs work', s.poor, [...data.subjects].sort((x, y) => x.accuracy - y.accuracy).filter((x) => x.accuracy < 60)],
                ] as const
              ).map(([title, tone, list]) => (
                <V key={title} style={s.half}>
                  <T style={[s.tag, tone]}>{title}</T>
                  {list.slice(0, 2).map((x) => (
                    <T key={x.name} style={s.strong}>{`${x.name} ${x.accuracy}%`}</T>
                  ))}
                  {!list.length ? <Note>Nothing here yet</Note> : null}
                </V>
              ))}
            </V>
          ) : null}
          {data.mistakes.length ? <Heading>Mistakes you repeat</Heading> : null}
          {data.mistakes.map((m) => (
            <Press key={m.question_id} style={s.mistake} onPress={go('mistakes')}>
              <V style={s.again}>
                <T style={s.poor}>↻</T>
              </V>
              <V style={s.grow}>
                <T style={s.strong} numberOfLines={2}>{m.question.split('\n')[0]}</T>
                <Note>{`${m.subject} · missed ${m.wrong} ${m.wrong === 1 ? 'time' : 'times'}`}</Note>
              </V>
            </Press>
          ))}
          <Card>
            <Heading>7-day revision plan</Heading>
            {data.plan.map((day, i) => (
              <V key={i} style={s.day}>
                <T style={s.dayName}>{`Day ${i + 1}`}</T>
                <V style={s.grow}>
                  {day.map((t) => (
                    <T key={t.title} style={s.task} numberOfLines={2}>{`${t.minutes} min · ${t.title}`}</T>
                  ))}
                </V>
              </V>
            ))}
          </Card>
          {status ? <Note tone={status.tone}>{status.text}</Note> : null}
          {!data.sample ? <Button label="Add to my planner" quiet disabled={busy} onPress={add} /> : null}
        </>
      )}
      <Button label="Start today’s revision" onPress={go('srs-session')} />
    </PlannerShell>
  );
}

const useStyles = makeStyles((c) => ({
  grow: { flex: 1 },
  task: { fontFamily: 'Manrope_400Regular', fontSize: 13, lineHeight: 19, color: c.ink2 },
  pair: { flexDirection: 'row', gap: 10 },
  half: { flex: 1, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 14, gap: 4 },
  tag: { fontFamily: 'Manrope_700Bold', fontSize: 12 },
  good: { color: c.okInk },
  poor: { color: c.badInk },
  strong: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  mistake: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: c.ln },
  again: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.badT, alignItems: 'center', justifyContent: 'center' },
  day: { flexDirection: 'row', gap: 10 },
  dayName: { width: 46, fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
}));
