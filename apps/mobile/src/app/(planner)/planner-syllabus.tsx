import { useCallback, useState } from 'react';
import { plannerExams, setCovered, syllabusTree } from '../../api/planner';
import { makeStyles } from '../../theme';
import { Chips, Note } from '../../ui/form';
import { Bar, Check, PlannerShell, useLoad } from '../../ui/planner';
import { Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function PlannerSyllabusScreen() {
  const s = useStyles();
  const [chosen, setChosen] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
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
  return (
    <PlannerShell tab="planner-syllabus">
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : !tree ? (
        <Note>No exam syllabus has been published yet.</Note>
      ) : (
        <>
          {data.exams.length > 1 ? <Chips options={data.exams} value={data.id} onChange={setChosen} /> : null}
          <Bar label="Covered" done={tree.done} total={tree.total} value={`${tree.percent}% · ${tree.done}/${tree.total}`} />
          <Note>{`${tree.week_done} covered this week · target ${tree.weekly_target}`}</Note>
          {failed ? <Note tone="bad">{failed}</Note> : null}
          {tree.subjects.map((x) => (
            <V key={x.id}>
              <Press onPress={() => setOpen(open === x.id ? null : x.id)} accessibilityState={{ expanded: open === x.id }} accessibilityLabel={x.name}>
                <Bar label={`${open === x.id ? '▾' : '▸'} ${x.name}`} done={x.done} total={x.total} />
              </Press>
              {open === x.id
                ? x.topics.map((t) => (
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
                  ))
                : null}
            </V>
          ))}
        </>
      )}
    </PlannerShell>
  );
}

const useStyles = makeStyles((c) => ({
  topic: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink2, marginTop: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { flex: 1, fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, lineHeight: 20 },
}));
