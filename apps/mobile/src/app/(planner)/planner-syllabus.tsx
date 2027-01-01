import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { plannerExams, setCovered, syllabusTree } from '../../api/planner';
import { makeStyles } from '../../theme';
import { Chips as Pills } from '../../ui/choices';
import { Chips, Note } from '../../ui/form';
import { Bar, Card, Check, PlannerShell, useLoad } from '../../ui/planner';
import { T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function PlannerSyllabusScreen() {
  const s = useStyles();
  const [chosen, setChosen] = useState<number | null>(null);
  const [subject, setSubject] = useState<number | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  // Ticks shown before the server confirms them
  const [ticks, setTicks] = useState<Record<number, boolean>>({});

  const load = useCallback(async () => {
    const list = await plannerExams();
    const id = chosen ?? list.default_syllabus_id;
    const exams = list.exam_types.flatMap((g) => g.syllabi.map((x) => [x.id, x.label] as const));
    const tree = id ? await syllabusTree(id) : null;
    setTicks({});
    return { exams, id, tree };
  }, [chosen]);
  const { data, error, reload } = useLoad(load);

  const tick = async (id: number, covered: boolean) => {
    setFailed(null);
    setTicks((t) => ({ ...t, [id]: covered }));
    try {
      await setCovered(id, covered);
      await reload();
    } catch (e) {
      setFailed(e instanceof Error ? e.message : 'Couldn’t save.');
      setTicks((t) => ({ ...t, [id]: !covered }));
    }
  };

  const tree = data?.tree;
  const open = tree?.subjects.find((x) => x.id === subject) ?? tree?.subjects[0];
  const share = (done: number, total: number) => (total ? Math.round((done * 100) / total) : 0);
  return (
    <PlannerShell tab="planner-syllabus">
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : !tree || !open ? (
        <Note>No exam syllabus has been published yet.</Note>
      ) : (
        <>
          {data.exams.length > 1 ? <Chips options={data.exams} value={data.id} onChange={setChosen} /> : null}
          <Note>{`${tree.percent}% of the syllabus covered · ${tree.week_done} this week, target ${tree.weekly_target}`}</Note>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.subjects}>
            <Pills items={tree.subjects.map((x) => ({ value: x.id, label: `${x.name} ${share(x.done, x.total)}%` }))} selected={[open.id]} onPress={setSubject} />
          </ScrollView>
          <Card>
            <Bar label={open.name} done={open.done} total={open.total} value={`${share(open.done, open.total)}% covered`} />
            <Note>{`${open.done} of ${open.total} subtopics ticked`}</Note>
          </Card>
          {failed ? <Note tone="bad">{failed}</Note> : null}
          {open.topics.map((t) => (
            <V key={t.id}>
              <T style={s.topic}>{t.name}</T>
              {t.subtopics.map((st) => {
                const on = ticks[st.id] ?? st.covered;
                return (
                  <V key={st.id} style={s.row}>
                    <Check on={on} label={st.name} onPress={() => tick(st.id, !on)} />
                    <T style={s.name}>{st.name}</T>
                  </V>
                );
              })}
            </V>
          ))}
        </>
      )}
    </PlannerShell>
  );
}

const useStyles = makeStyles((c) => ({
  subjects: { flexGrow: 0 },
  topic: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink2, marginTop: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 48, borderBottomWidth: 1, borderBottomColor: c.ln },
  name: { flex: 1, fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, lineHeight: 20 },
}));
