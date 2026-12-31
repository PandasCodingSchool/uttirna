import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { listSubjects, topicFrequency } from '../../api/practice';
import { makeStyles, useTheme } from '../../theme';
import { Chips, Note, Page } from '../../ui/form';
import { Card, useLoad } from '../../ui/planner';
import { Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

/** How often each topic of a subject was asked, as a heat grid: topics down, years across. */
export default function PracticeFrequencyScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [chosen, setChosen] = useState<string | null>(null);
  const subjects = useLoad(listSubjects);
  const subject = chosen ?? subjects.data?.[0]?.name ?? null;
  const load = useCallback(async () => (subject ? { subject, ...(await topicFrequency(subject)) } : null), [subject]);
  const { data, error, reload } = useLoad(load);
  const shown = data?.subject === subject ? data : null;
  const years = shown?.years.slice(-6) ?? [];
  const skip = (shown?.years.length ?? 0) - years.length;
  const most = Math.max(1, ...(shown?.topics.flatMap((t) => t.by_year) ?? []));
  // The number is always printed, so the shade only helps the eye
  const shade = (n: number) => (!n ? c.sf2 : n / most > 0.66 ? c.priInk : n / most > 0.33 ? c.pri : c.mist);
  const text = (n: number) => (!n ? c.mut : n / most > 0.66 ? c.bg : n / most > 0.33 ? c.onPri : c.ink);

  return (
    <Page title="Which topics come up most" subtitle="Past-paper questions per year" from="practice">
      {subjects.data && subjects.data.length > 1 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Chips options={subjects.data.map((x) => [x.name, x.name] as const)} value={subject} onChange={setChosen} />
        </ScrollView>
      ) : null}
      {!shown ? (
        <Notice message={(error ?? subjects.error)?.message ?? null} action="Try again" onPress={reload} />
      ) : !shown.topics.length ? (
        <Note>No past-paper questions are tagged for this subject yet.</Note>
      ) : (
        <>
          <Card>
            <V style={s.row}>
              <T style={[s.name, s.headText]}>Topic</T>
              {years.map((y) => (
                <T key={y} style={[s.cell, s.headText]}>{`’${String(y).slice(2)}`}</T>
              ))}
            </V>
            {shown.topics.map((t) => (
              <Press
                key={t.topic}
                style={s.row}
                onPress={() => router.push({ pathname: '/practice-question', params: { subject: shown.subject, topic: t.topic, name: t.topic } })}
                accessibilityLabel={`${t.topic}: ${t.total} questions. ${years.map((y, i) => `${y}, ${t.by_year[skip + i]}`).join('; ')}`}>
                <T style={s.name}>{t.topic}</T>
                {years.map((y, i) => {
                  const n = t.by_year[skip + i];
                  return (
                    <V key={y} style={[s.cell, s.box, { backgroundColor: shade(n) }]}>
                      <T style={[s.count, { color: text(n) }]}>{n}</T>
                    </V>
                  );
                })}
              </Press>
            ))}
          </Card>
          <Note>Tap a topic to practise it.</Note>
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: { width: '34%', fontFamily: 'Manrope_600SemiBold', fontSize: 12, color: c.ink },
  headText: { fontFamily: 'Manrope_700Bold', fontSize: 11, color: c.mut },
  cell: { flex: 1, textAlign: 'center' },
  box: { height: 32, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  count: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12 },
}));
