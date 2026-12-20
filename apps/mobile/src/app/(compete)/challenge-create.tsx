import { router } from 'expo-router';
import { useState } from 'react';
import { CHALLENGE_LIMIT_CODE, challengeOptions, createChallenge } from '../../api/challenges';
import { ApiError } from '../../api/client';
import { Button, Chips, Input, MultiChips, Note, Page, Toggle } from '../../ui/form';
import { go } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

const flip = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
const numbers = (values: number[], suffix = '') => values.map((v) => [v, `${v}${suffix}`] as const);

export default function ChallengeCreateScreen() {
  const { data, error, reload } = useLoad(challengeOptions);
  const [title, setTitle] = useState('');
  const [count, setCount] = useState(10);
  const [minutes, setMinutes] = useState(15);
  const [level, setLevel] = useState('ANY');
  const [exam, setExam] = useState(0);
  const [years, setYears] = useState<number[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [duration, setDuration] = useState('ONE_WEEK');
  const [open, setOpen] = useState(true);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<{ text: string; limit: boolean } | null>(null);

  const chosen = data?.exams.find((e) => e.id === exam);
  const yearList = chosen?.years ?? data?.years ?? [];
  const subjectList = Object.keys(chosen?.subject_years ?? data?.subject_years ?? {}).sort();

  const submit = async () => {
    setBusy(true);
    setFailed(null);
    try {
      const made = await createChallenge({
        title: title.trim(),
        question_count: count,
        time_limit_minutes: minutes,
        difficulty: level === 'ANY' ? null : level,
        exam_type_ids: exam ? [exam] : [],
        years,
        subject_names: subjects,
        visibility: open ? 'PUBLIC' : 'INVITE_ONLY',
        duration,
      });
      router.replace({ pathname: '/challenge-share', params: { id: made.id } });
    } catch (e) {
      setFailed({ text: e instanceof Error ? e.message : 'Couldn’t create the challenge.', limit: e instanceof ApiError && e.code === CHALLENGE_LIMIT_CODE });
      setBusy(false);
    }
  };

  return (
    <Page title="New challenge" from="challenges" footer={<Button label={busy ? 'Creating…' : 'Create challenge'} disabled={busy || !data || !title.trim()} onPress={submit} />}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Input label="Name" value={title} onChangeText={setTitle} placeholder="e.g. Sunday polity sprint" maxLength={100} />
          <Chips label="Questions" options={numbers([5, 10, 20, 30])} value={count} onChange={setCount} />
          <Chips label="Time limit" options={numbers([5, 10, 15, 30, 60], ' min')} value={minutes} onChange={setMinutes} />
          <Chips label="Difficulty" options={[['ANY', 'Any'], ['EASY', 'Easy'], ['MEDIUM', 'Medium'], ['HARD', 'Hard']]} value={level} onChange={setLevel} />
          {data.exams.length ? (
            <Chips label="Exam" options={[[0, 'Any'], ...data.exams.map((e) => [e.id, e.name] as const)]} value={exam} onChange={(id) => { setExam(id); setYears([]); setSubjects([]); }} />
          ) : null}
          {yearList.length ? <MultiChips label="Years (none = all)" options={yearList} chosen={years} onToggle={(y) => setYears(flip(years, y))} /> : null}
          {subjectList.length ? <MultiChips label="Subjects (none = all)" options={subjectList} chosen={subjects} onToggle={(x) => setSubjects(flip(subjects, x))} /> : null}
          <Chips label="Open for" options={[['ONE_DAY', '1 day'], ['THREE_DAYS', '3 days'], ['ONE_WEEK', '1 week'], ['ONE_MONTH', '1 month'], ['NO_LIMIT', 'No limit']]} value={duration} onChange={setDuration} />
          <Toggle title="Anyone with the link" detail="Off: only the people you invite" on={open} onChange={setOpen} />
          {failed ? <Note tone="bad">{failed.text}</Note> : null}
          {failed?.limit ? <Button label="See Pro" quiet onPress={go('plans')} /> : null}
        </>
      )}
    </Page>
  );
}
