import { Redirect, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { estimatePlan, generatePlan, PlanRequest } from '../../api/planner';
import { Button, Chips, Note, Page, Toggle } from '../../ui/form';
import { Card, draft, useDraft } from '../../ui/planner';

const DAYS = [[1, 'Mon'], [2, 'Tue'], [3, 'Wed'], [4, 'Thu'], [5, 'Fri'], [6, 'Sat'], [0, 'Sun'], [-1, 'None']] as const;

/** Free accounts can't set days per subject or weak-first, even if a draft carries them. */
const allowed = (req: PlanRequest): PlanRequest => ({
  ...req,
  subject_days: draft.settings?.pro ? Object.fromEntries(Object.entries(req.subject_days).filter(([k, v]) => v > 0 && (!req.subjects || req.subjects.includes(k)))) : {},
  weak_first: !!draft.settings?.pro && req.weak_first,
});

export default function PlannerCreate3Screen() {
  const [req, update] = useDraft();
  const [estimate, setEstimate] = useState<{ text: string; warning: string | null } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!req) return;
    let live = true;
    estimatePlan(allowed(req)).then(
      (e) => live && setEstimate(e),
      () => live && setEstimate(null),
    );
    return () => {
      live = false;
    };
  }, [req]);

  if (!req) return <Redirect href="/planner-create-1" />;

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await generatePlan(allowed(req));
      draft.req = null;
      router.dismissTo('/planner-myplan');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t create the plan.');
      setBusy(false);
    }
  };

  return (
    <Page title="Create a plan · 3 of 3" from="planner-create-2" footer={<Button label={busy ? 'Creating…' : 'Create my plan'} disabled={busy} onPress={submit} />}>
      <Chips label="Mock test day" options={DAYS} value={req.mock ?? -1} onChange={(v) => update({ mock: v < 0 ? null : v })} />
      <Chips label="Rest day" options={DAYS} value={req.rest ?? -1} onChange={(v) => update({ rest: v < 0 ? null : v })} />
      <Chips label="Subjects mixed in a day" options={[[1, '1'], [2, '2'], [3, '3']]} value={req.mix} onChange={(mix) => update({ mix })} />
      <Toggle title="Current affairs daily" on={req.ca} onChange={(ca) => update({ ca })} />
      <Toggle title="Previous-year questions daily" on={req.pyq} onChange={(pyq) => update({ pyq })} />
      <Toggle title="Final revision" detail="Keep the last days for revision (plans of 14 days or more)" on={req.tail} onChange={(tail) => update({ tail })} />
      <Toggle title="Auto catch-up" detail="Missed topics move to the coming days" on={req.auto_catch} onChange={(auto_catch) => update({ auto_catch })} />
      {estimate ? (
        <Card>
          <Note>{estimate.text}</Note>
          {estimate.warning ? <Note tone="bad">{estimate.warning}</Note> : null}
        </Card>
      ) : null}
      <Note>Creating a plan replaces the unfinished tasks of your current one.</Note>
      {error ? <Note tone="bad">{error}</Note> : null}
    </Page>
  );
}
