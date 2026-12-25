import { router } from 'expo-router';
import { tracker } from '../../api/planner';
import { practiceHistory } from '../../api/practice';
import { finishedTests, shortDate } from '../../api/reports';
import { Heading, Note, Page, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { Bar, Card, useLoad } from '../../ui/planner';
import { Stats } from '../../ui/report';
import { Notice } from '../../ui/state';

const load = async () => {
  const [week, tests, practice] = await Promise.all([tracker('week'), finishedTests(), practiceHistory(7)]);
  const since = Date.now() - 7 * 864e5;
  const answered = practice.days.reduce((n, d) => n + d.answered, 0);
  const correct = practice.days.reduce((n, d) => n + d.correct, 0);
  return { week, answered, correct, tests: tests.filter((t) => Date.parse(t.submitted_at!) >= since) };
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
              [`${data.week.hours} h`, 'planned study'],
              [data.week.focus_minutes, 'focus min'],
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
          <Heading>Practice in the last 7 days</Heading>
          {data.answered ? (
            <Row
              title={`${data.answered} answered · ${Math.round((data.correct * 100) / data.answered)}% right`}
              onPress={go('analytics?tab=practice')}
            />
          ) : (
            <Note>No practice this week.</Note>
          )}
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
