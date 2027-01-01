import { monthly } from '../../api/reports';
import { Heading, Note, Page, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { Bar, Card, useLoad } from '../../ui/planner';
import { Gauge } from '../../ui/charts/ring';
import { makeStyles } from '../../theme';
import { T } from '../../ui/primitives';
import { Stats } from '../../ui/report';
import { Notice } from '../../ui/state';

export default function ReportReadinessScreen() {
  const s = useStyles();
  const { data, error, reload } = useLoad(monthly);
  const subjects = [...(data?.subject_benchmark ?? [])].sort((a, b) => b.user_accuracy - a.user_accuracy);

  return (
    <Page title="Exam readiness" from="analytics">
      {!data ? (
        <Notice message={error?.message ?? null} action="Try again" onPress={reload} />
      ) : (
        <>
          <Card>
            <Gauge value={data.readiness_index} label={data.readiness_index === null ? 'Readiness not known yet' : `Exam readiness ${data.readiness_index} of 100`}>
              <T style={s.score}>{data.readiness_index ?? '–'}</T>
              <Note>readiness of 100</Note>
            </Gauge>
          </Card>
          <Stats
            items={[
              [data.overall_accuracy === null ? '–' : `${data.overall_accuracy}%`, 'accuracy'],
              [data.attempts_analyzed, 'recent tests'],
            ]}
          />
          <Note>{data.readiness_status}</Note>
          <Note>This is an estimate from your accuracy and tests so far, not a prediction of your result.</Note>
          {subjects.length ? (
            <>
              <Heading>Strongest to weakest</Heading>
              <Card>
                {subjects.map((s) => (
                  <Bar key={s.subject} label={s.subject} done={s.user_accuracy} total={100} value={`${s.user_accuracy}% of ${s.total_attempted}`} />
                ))}
              </Card>
              <Row title="Practise your weak subjects" onPress={go('planner-revision')} />
            </>
          ) : null}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  score: { fontFamily: 'Manrope_800ExtraBold', fontSize: 40, color: c.ink },
}));
