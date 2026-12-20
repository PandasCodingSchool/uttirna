import { useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActionTask, addReportTasks, examReport } from '../../api/reports';
import { makeStyles } from '../../theme';
import { Button, Note, Page } from '../../ui/form';
import { go } from '../../ui/nav';
import { Card, Check, useLoad } from '../../ui/planner';
import { T, V } from '../../ui/primitives';
import { Pending } from '../../ui/report';

const keyOf = (t: ActionTask) => t.task_id ?? t.title;

export default function ReportPlanScreen() {
  const s = useStyles();
  const { attempt = '' } = useLocalSearchParams<{ attempt?: string }>();
  const load = useCallback(() => examReport(attempt), [attempt]);
  const { data, error, reload } = useLoad(load);
  const tasks = data?.matrices_summary.actionable_tasks ?? [];
  const [skipped, setSkipped] = useState<string[]>([]);
  const [added, setAdded] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  const inPlan = (t: ActionTask) => t.is_added_to_plan || added.includes(keyOf(t));
  const chosen = tasks.filter((t) => !inPlan(t) && !skipped.includes(keyOf(t)));

  const add = async () => {
    setSaving(true);
    setFailed(null);
    try {
      await addReportTasks(attempt, chosen);
      setAdded((old) => [...old, ...chosen.map(keyOf)]);
    } catch (e) {
      setFailed(e instanceof Error ? e.message : 'Couldn’t add these tasks.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Page
      title="Study plan from this test"
      from="analytics"
      footer={
        tasks.length ? (
          <>
            {failed ? <Note tone="bad">{failed}</Note> : null}
            {added.length ? <Note tone="ok">Added to your planner.</Note> : null}
            {chosen.length ? (
              <Button label={saving ? 'Adding…' : `Add ${chosen.length} ${chosen.length === 1 ? 'task' : 'tasks'} to my plan`} onPress={add} disabled={saving} />
            ) : null}
            {added.length ? <Button label="Open planner" quiet onPress={go('planner-today')} /> : null}
          </>
        ) : undefined
      }>
      {!data ? (
        <Pending error={error} reload={reload} what="A study plan from your test" />
      ) : tasks.length === 0 ? (
        <Note>No study tasks came out of this test.</Note>
      ) : (
        tasks.map((t) => {
          const key = keyOf(t);
          const on = inPlan(t) || !skipped.includes(key);
          return (
            <Card key={key}>
              <V style={s.row}>
                <Check
                  on={on}
                  label={t.title}
                  onPress={() => {
                    if (!inPlan(t)) setSkipped((old) => (old.includes(key) ? old.filter((k) => k !== key) : [...old, key]));
                  }}
                />
                <V style={s.text}>
                  <T style={s.title}>{t.title}</T>
                  <Note>{[t.subject, `${t.allocated_time_minutes ?? 30} min`, inPlan(t) ? 'In your plan' : null].filter(Boolean).join(' · ')}</Note>
                  {t.reasoning ? <Note>{t.reasoning}</Note> : null}
                </V>
              </V>
            </Card>
          );
        })
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  row: { flexDirection: 'row', gap: 6 },
  text: { flex: 1, gap: 2 },
  title: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
}));
