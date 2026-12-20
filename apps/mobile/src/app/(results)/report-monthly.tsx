import { tracker } from '../../api/planner';
import { monthly } from '../../api/reports';
import { Heading, Note, Page, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { Bar, Card, useLoad } from '../../ui/planner';
import { Columns, Stats } from '../../ui/report';
import { Notice } from '../../ui/state';

const load = async () => {
  const [report, month] = await Promise.all([monthly(), tracker('month')]);
  return { report, month };
};

export default function ReportMonthlyScreen() {
  const { data, error, reload } = useLoad(load);
  const r = data?.report;

  return (
    <Page title={r?.period ?? 'This month'} from="analytics">
      {!data || !r ? (
        <Notice message={error?.message ?? null} action="Try again" onPress={reload} />
      ) : (
        <>
          <Stats
            items={[
              [`${data.month.hours} h`, 'studied'],
              [`${data.month.done}/${data.month.total}`, 'tasks done'],
              [r.monthly_growth_curve.at(-1)?.tests ?? 0, 'tests'],
            ]}
          />
          <Row
            title={r.readiness_index === null ? 'Exam readiness' : `Exam readiness: ${r.readiness_index} of 100`}
            detail={r.readiness_status}
            onPress={go('report-readiness')}
          />
          {r.monthly_growth_curve.length > 1 ? (
            <>
              <Heading>Readiness by month</Heading>
              <Card>
                <Columns points={r.monthly_growth_curve.map((p) => ({ label: p.month.slice(0, 3), value: p.readiness_index }))} />
              </Card>
            </>
          ) : null}
          <Heading>Accuracy by subject, all time</Heading>
          <Card>
            {r.subject_benchmark.length === 0 ? <Note>Answer some questions to see this.</Note> : null}
            {r.subject_benchmark.map((s) => (
              <Bar
                key={s.subject}
                label={s.subject}
                done={s.user_accuracy}
                total={100}
                value={`${s.user_accuracy}%${s.national_avg_accuracy === null ? '' : ` · all students ${s.national_avg_accuracy}%`}`}
              />
            ))}
          </Card>
        </>
      )}
    </Page>
  );
}
