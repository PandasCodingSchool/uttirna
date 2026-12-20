import { router } from 'expo-router';
import { tracker } from '../../api/planner';
import { finishedTests, shortDate } from '../../api/reports';
import { Heading, Note, Page, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { Bar, Card, useLoad } from '../../ui/planner';
import { Stats } from '../../ui/report';
import { Notice } from '../../ui/state';

const load = async () => {
  const [week, tests] = await Promise.all([tracker('week'), finishedTests()]);
  const since = Date.now() - 7 * 864e5;
  return { week, tests: tests.filter((t) => Date.parse(t.submitted_at!) >= since) };
};

export default function ReportWeeklyScreen() {
  const { data, error, reload } = useLoad(load);

  return (
    <Page title="This week" from="analytics">
      {!data ? (
        <Notice message={error?.message ?? null} action="Try again" onPress={reload} />
      ) : (
        <>
          <Stats
            items={[
              [`${data.week.hours} h`, 'studied'],
              [`${data.week.done}/${data.week.total}`, 'tasks done'],
              [data.week.streak, 'day streak'],
            ]}
          />
          {data.week.subjects.length ? (
            <>
              <Heading>Planned tasks by subject</Heading>
              <Card>
                {data.week.subjects.map((r) => (
                  <Bar key={r.name} label={r.name} done={r.done} total={r.total} />
                ))}
              </Card>
            </>
          ) : null}
          {data.week.tips.map((tip) => (
            <Note key={tip}>{tip.replaceAll('**', '')}</Note>
          ))}
          <Heading>Tests in the last 7 days</Heading>
          {data.tests.length === 0 ? <Note>No tests this week.</Note> : null}
          {data.tests.map((t) => (
            <Row
              key={t.attempt_id}
              title={t.exam_name}
              detail={`${shortDate(t.submitted_at!)} · ${t.total_score ?? 0} of ${t.max_possible_score}`}
              onPress={() => router.push({ pathname: '/report-summary', params: { attempt: t.attempt_id } })}
            />
          ))}
          <Row title="Monthly report" onPress={go('report-monthly')} />
        </>
      )}
    </Page>
  );
}
