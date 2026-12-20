import { Redirect, router } from 'expo-router';
import { useCallback } from 'react';
import { syllabusTree } from '../../api/planner';
import { makeStyles } from '../../theme';
import { Button, Note, Page, Toggle } from '../../ui/form';
import { Check, draft, useDraft, useLoad } from '../../ui/planner';
import { Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function PlannerCreate2Screen() {
  const s = useStyles();
  const [req, update] = useDraft();
  const id = req?.syllabus_id;
  const load = useCallback(async () => (id ? syllabusTree(id) : null), [id]);
  const { data, error, reload } = useLoad(load);

  if (!req) return <Redirect href="/planner-create-1" />;
  const pro = !!draft.settings?.pro;
  const names = data?.subjects.map((x) => x.name) ?? [];
  const chosen = req.subjects ?? names;
  const toggle = (name: string) => update({ subjects: chosen.includes(name) ? chosen.filter((n) => n !== name) : [...chosen, name] });
  const setDays = (name: string, n: number) => update({ subject_days: { ...req.subject_days, [name]: Math.max(0, n) } });

  return (
    <Page
      title="Create a plan · 2 of 3"
      from="planner-create-1"
      footer={<Button label="Next: your week" disabled={!data || !chosen.length} onPress={() => router.push('/planner-create-3')} />}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Note>{pro ? 'Leave days on “auto” to split them by the number of topics.' : 'Days are split by the number of topics. Setting them yourself is part of Pro.'}</Note>
          {data.subjects.map((x) => {
            const on = chosen.includes(x.name);
            const days = req.subject_days[x.name] ?? 0;
            return (
              <V key={x.id} style={s.row}>
                <Check on={on} label={x.name} onPress={() => toggle(x.name)} />
                <V style={s.grow}>
                  <T style={s.name}>{x.name}</T>
                  <Note>{`${x.total - x.done} topics left`}</Note>
                </V>
                {pro && on ? (
                  <>
                    <Press style={s.step} onPress={() => setDays(x.name, days - 1)} accessibilityLabel={`Fewer days for ${x.name}`}><T style={s.name}>−</T></Press>
                    <T style={s.days}>{days ? `${days} d` : 'auto'}</T>
                    <Press style={s.step} onPress={() => setDays(x.name, days + 1)} accessibilityLabel={`More days for ${x.name}`}><T style={s.name}>+</T></Press>
                  </>
                ) : null}
              </V>
            );
          })}
          {pro ? <Toggle title="Weak topics first" detail="From your tests and practice" on={req.weak_first} onChange={(weak_first) => update({ weak_first })} /> : null}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  grow: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 56, borderBottomWidth: 1, borderBottomColor: c.ln },
  name: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  step: { width: 40, height: 40, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  days: { width: 44, textAlign: 'center', fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
}));
