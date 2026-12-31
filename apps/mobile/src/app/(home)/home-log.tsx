import { useState } from 'react';
import { subjectNames } from '../../api/account';
import { Activity, logFocus } from '../../api/planner';
import { Button, Chips, Input, Note, Page } from '../../ui/form';
import { back } from '../../ui/nav';
import { useLoad } from '../../ui/planner';

const ACTIVITIES = [
  ['NEW_TOPIC', 'New topic'], ['REVISION', 'Revision'], ['PYQ', 'PYQs'], ['MOCK_TEST', 'Mock test'], ['CURRENT_AFFAIRS', 'Current affairs'], ['ANSWER_WRITING', 'Answer writing'],
] as const;
const LENGTHS = [15, 30, 45, 60, 90, 120, 180, 240];
const label = (m: number) => (m < 60 ? `${m} min` : `${m / 60} h`);

export default function HomeLogScreen() {
  // The session can be saved without a subject, so a failed list doesn't block it
  const { data: subjects } = useLoad(subjectNames);
  const [subject, setSubject] = useState<string | null>(null);
  const [minutes, setMinutes] = useState(60);
  const [activity, setActivity] = useState<Activity | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setBusy(true);
    setError(null);
    try {
      await logFocus(minutes, undefined, subject ?? undefined, { activity_type: activity ?? undefined, note: note.trim() || undefined });
      back('home')();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t save your session.');
      setBusy(false);
    }
  };

  return (
    <Page title="Log a study session" from="home" footer={<Button label="Save session" disabled={busy} onPress={save} />}>
      <Note>Studied away from the app? Add it so your focus time and streak stay accurate.</Note>
      {subjects?.length ? <Chips label="Subject (optional)" options={subjects.map((n) => [n, n] as const)} value={subject} onChange={(n) => setSubject(n === subject ? null : n)} /> : null}
      <Chips label="What you did (optional)" options={ACTIVITIES} value={activity} onChange={(a) => setActivity(a === activity ? null : a)} />
      <Chips label="Time spent" options={LENGTHS.map((m) => [m, label(m)] as const)} value={minutes} onChange={setMinutes} />
      <Input label="Note (optional)" value={note} onChangeText={setNote} maxLength={300} placeholder="What to remember about this session" />
      {error ? <Note tone="bad">{error}</Note> : null}
    </Page>
  );
}
