import { useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { examReport, minutesText } from '../../api/reports';
import { Heading, Note, Page } from '../../ui/form';
import { Bar, Card, useLoad } from '../../ui/planner';
import { Pending, Stats } from '../../ui/report';

export default function ReportBehaviourScreen() {
  const { attempt = '' } = useLocalSearchParams<{ attempt?: string }>();
  const load = useCallback(() => examReport(attempt), [attempt]);
  const { data, error, reload } = useLoad(load);
  const m = data?.matrices_summary;
  const quarters = m?.cognitive_stamina?.quartile_fatigue_curve ?? [];
  const rounds = m?.answer_rounds;

  return (
    <Page title="Time and answer changes" from="analytics">
      {!m ? (
        <Pending error={error} reload={reload} what="Guessing and answer changes" />
      ) : (
        <>
          {m.pacing ? (
            <>
              <Heading>Time</Heading>
              <Stats
                items={[
                  [minutesText(m.pacing.total_time_spent_sec), `of ${Math.round(m.pacing.total_allocated_sec / 60)} min`],
                  [minutesText(m.pacing.avg_time_per_question_sec), 'per question'],
                  [minutesText(m.pacing.ideal_time_per_q_sec), 'available each'],
                ]}
              />
            </>
          ) : null}
          {quarters.some((q) => q.attempted_count) ? (
            <>
              <Heading>Accuracy through the paper</Heading>
              <Card>
                {quarters.map((q, i) => (
                  <Bar
                    key={q.quartile}
                    label={`Quarter ${i + 1}`}
                    done={q.accuracy_pct}
                    total={100}
                    value={q.attempted_count ? `${Math.round(q.accuracy_pct)}% · ${minutesText(q.avg_time_sec)}` : 'Not attempted'}
                  />
                ))}
              </Card>
            </>
          ) : null}
          {m.switch_regret ? (
            <>
              <Heading>Answer changes</Heading>
              <Stats
                items={[
                  [m.switch_regret.total_switches, 'changes'],
                  [m.switch_regret.positive_switches, 'helped'],
                  [m.switch_regret.negative_regret_switches, 'hurt'],
                ]}
              />
            </>
          ) : null}
          {rounds && rounds.tracked_count > 0 ? (
            <>
              <Heading>First pass and second pass</Heading>
              <Card>
                {[rounds.round_1, rounds.round_2].map((r, i) => (
                  <Note key={i}>{`${i ? 'Second' : 'First'} pass: ${r.correct} right, ${r.wrong} wrong, ${r.net_marks} net marks`}</Note>
                ))}
              </Card>
            </>
          ) : null}
          {m.unattempted_summary ? (
            <>
              <Heading>Left blank</Heading>
              <Stats
                items={[
                  [m.unattempted_summary.total_unattempted, 'questions'],
                  [m.unattempted_summary.missed_easy_questions_count, 'of them easy'],
                  [m.unattempted_summary.potential_marks_left_on_table, 'marks possible'],
                ]}
              />
            </>
          ) : null}
        </>
      )}
    </Page>
  );
}
