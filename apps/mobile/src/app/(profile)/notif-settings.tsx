import { useCallback, useEffect, useState } from 'react';
import { getReminders, Reminders, saveReminders } from '../../api/account';
import { Chips, Heading, Note, Page, Toggle } from '../../ui/form';
import { Notice } from '../../ui/state';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => [i, d] as const);

export default function NotifSettingsScreen() {
  const [data, setData] = useState<Reminders | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    getReminders().then(setData, (e) => setError(e instanceof Error ? e.message : 'Couldn’t load your reminders.'));
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a fetch on mount; state is set after the request starts
  useEffect(load, [load]);

  // Show the change at once; put it back if the server refuses.
  const change = (patch: Partial<Reminders>) => {
    if (!data) return;
    const before = data;
    setData({ ...data, ...patch });
    setError(null);
    saveReminders(patch).catch(() => {
      setData(before);
      setError('Couldn’t save that change. Try again.');
    });
  };

  return (
    <Page title="Reminders" from="settings">
      {!data ? (
        <Notice message={error} action="Try again" onPress={load} />
      ) : (
        <>
          {error ? <Note tone="bad">{error}</Note> : null}
          <Toggle title="Pending study tasks" on={data.notify_pending_tasks} onChange={(v) => change({ notify_pending_tasks: v })} />
          <Toggle title="Revision due" detail="When questions are ready" on={data.notify_revision} onChange={(v) => change({ notify_revision: v })} />
          <Toggle title="Weak topics" detail="Mondays" on={data.notify_weak_topic} onChange={(v) => change({ notify_weak_topic: v })} />
          <Toggle title="Current affairs" on={data.notify_current_affairs} onChange={(v) => change({ notify_current_affairs: v })} />
          <Toggle title="Weekly full paper" on={data.notify_full_paper} onChange={(v) => change({ notify_full_paper: v })} />
          {data.notify_full_paper ? (
            <Chips label="On" options={DAYS} value={data.notify_full_paper_day} onChange={(v) => change({ notify_full_paper_day: v })} />
          ) : null}
          <Heading>Email</Heading>
          <Toggle title="Task reminders by email" on={data.notify_task_email} onChange={(v) => change({ notify_task_email: v })} />
          <Toggle title="Weekly report" on={data.weekly_email_enabled} onChange={(v) => change({ weekly_email_enabled: v })} />
          {data.weekly_email_enabled ? (
            <Chips label="Sent on" options={DAYS} value={data.weekly_email_day} onChange={(v) => change({ weekly_email_day: v })} />
          ) : null}
        </>
      )}
    </Page>
  );
}
