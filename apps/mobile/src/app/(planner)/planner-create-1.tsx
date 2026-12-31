import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { PlanRequest, plannerExams, plannerSettings, todayKey } from '../../api/planner';
import { Button, Chips, Input, Note, Page } from '../../ui/form';
import { draft, useDraft, useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

const DEFAULTS: PlanRequest = {
  syllabus_id: 0, days: 30, exam_date: null, subjects: null, subject_days: {}, hours: 4, mock: 0, rest: null,
  tail: true, mix: 1, ca: true, pyq: true, custom_title: '', weak_first: false, auto_catch: true,
};

export default function PlannerCreate1Screen() {
  const [req, update] = useDraft();
  const [byDate, setByDate] = useState(false);
  const [dateText, setDateText] = useState('');
  const [exams, setExams] = useState<(readonly [number, string])[]>([]);

  // Start from the last plan's choices; a draft already being edited is kept
  const load = useCallback(async () => {
    const [list, settings] = await Promise.all([plannerExams(), plannerSettings()]);
    const syllabi = list.exam_types.flatMap((g) => g.syllabi.map((x) => [x.id, x.label] as const));
    setExams(syllabi);
    draft.settings = settings;
    if (!draft.req) {
      const prefs = { ...DEFAULTS, ...settings.prefs, exam_date: null, subjects: null, subject_days: {}, weak_first: false };
      prefs.syllabus_id = list.default_syllabus_id ?? 0;
      if (!settings.pro) prefs.days = Math.min(prefs.days, settings.free_max_days);
      draft.req = prefs;
    } else if (!syllabi.some(([id]) => id === draft.req?.syllabus_id)) {
      // The draft's syllabus may have been added or withdrawn since it was started
      draft.req = { ...draft.req, syllabus_id: list.default_syllabus_id ?? 0, subjects: null, subject_days: {} };
    }
    update({});
    return settings;
  }, [update]);
  const { data: settings, error, reload } = useLoad(load);

  const max = settings && !settings.pro ? settings.free_max_days : 365;
  const left = /^\d{4}-\d{2}-\d{2}$/.test(dateText) ? Math.round((Date.parse(dateText) - Date.parse(todayKey())) / 864e5) : 0;
  const days = byDate ? Math.min(left, max) : req?.days ?? 0;
  const valid = !!req?.syllabus_id && days >= 1 && days <= max;

  const next = () => {
    update({ days, exam_date: byDate ? dateText : null });
    router.push('/planner-create-2');
  };

  return (
    <Page title="Create a plan · 1 of 3" from="planner-myplan" footer={req && settings ? <Button label="Next: subjects" disabled={!valid} onPress={next} /> : null}>
      {!req || !settings ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {exams.length ? (
            <Chips label="Exam and stage" options={exams} value={req.syllabus_id} onChange={(syllabus_id) => update({ syllabus_id, subjects: null, subject_days: {} })} />
          ) : (
            <Note>No exam syllabus has been published yet, so a plan can’t be created.</Note>
          )}
          <Chips label="Plan by" options={[['days', 'Number of days'], ['date', 'Exam date']]} value={byDate ? 'date' : 'days'} onChange={(v) => setByDate(v === 'date')} />
          {byDate ? (
            <>
              <Input label="Exam date" value={dateText} onChangeText={setDateText} placeholder="YYYY-MM-DD" />
              {left > 0 ? <Note>{`${days} days of study planned`}</Note> : dateText.length >= 10 ? <Note tone="bad">Enter a date after today.</Note> : null}
            </>
          ) : (
            <>
              <Chips options={[7, 30, 60, 90, 180].filter((d) => d <= max).map((d) => [d, `${d} days`] as const)} value={req.days} onChange={(d) => update({ days: d })} />
              <Input label="Days" value={req.days ? String(req.days) : ''} keyboardType="number-pad" onChangeText={(t) => update({ days: Number(t.replace(/\D/g, '')) })} />
            </>
          )}
          {!settings.pro ? <Note tone={req.days > max && !byDate ? 'bad' : undefined}>{`The free plan covers up to ${max} days. Pro plans longer.`}</Note> : null}
          <Chips label="Hours per day" options={[1, 2, 3, 4, 6, 8].map((h) => [h, String(h)] as const)} value={req.hours} onChange={(hours) => update({ hours })} />
        </>
      )}
    </Page>
  );
}
