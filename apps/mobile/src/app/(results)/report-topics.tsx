import { useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { examReport, minutesText } from '../../api/reports';
import { ScrollView } from 'react-native';
import { Chips, Heading, Note } from '../../ui/form';
import { Screen } from '../../ui/primitives';
import { ReportHeader, ReportTabs } from '../../ui/report-header';
import { Bar, Card, useLoad } from '../../ui/planner';
import { Pending } from '../../ui/report';

const LEVELS = [
  ['by_subject', 'Subjects'],
  ['by_topic', 'Topics'],
  ['by_subtopic', 'Subtopics'],
] as const;

export default function ReportTopicsScreen() {
  const { attempt = '' } = useLocalSearchParams<{ attempt?: string }>();
  const load = useCallback(() => examReport(attempt), [attempt]);
  const { data, error, reload } = useLoad(load);
  const [level, setLevel] = useState<(typeof LEVELS)[number][0]>('by_subject');
  const rows = data?.taxonomy_breakdown[level] ?? [];
  const difficulty = data?.matrices_summary.difficulty_breakdown ?? [];

  return (
    <Screen top="bg" bottom="bg">
      <ReportHeader attempt={attempt} />
      <ReportTabs attempt={attempt} tab="Topics" />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      {!data ? (
        <Pending error={error} reload={reload} what="Topic and subject analysis" />
      ) : (
        <>
          <Chips options={LEVELS} value={level} onChange={setLevel} />
          <Card>
            {rows.length === 0 ? <Note>The questions in this test aren’t tagged at this level.</Note> : null}
            {rows.map((r) => (
              <Bar
                key={`${r.subject}-${r.taxonomy_name}`}
                label={r.taxonomy_name}
                done={r.correct}
                total={r.total_questions}
                value={`${r.correct} of ${r.total_questions} right${r.avg_time_per_question ? ` · ${minutesText(r.avg_time_per_question)}` : ''}`}
              />
            ))}
          </Card>
          {difficulty.length ? (
            <>
              <Heading>By difficulty</Heading>
              <Card>
                {difficulty.map((d) => (
                  <Bar key={d.difficulty} label={d.difficulty[0] + d.difficulty.slice(1).toLowerCase()} done={d.correct} total={d.total} value={`${d.correct} of ${d.total} right`} />
                ))}
              </Card>
            </>
          ) : null}
        </>
      )}
      </ScrollView>
    </Screen>
  );
}
