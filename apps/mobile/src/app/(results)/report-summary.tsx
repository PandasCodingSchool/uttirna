import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { attemptResult, Result } from '../../api/attempts';
import { examReport } from '../../api/reports';
import { makeStyles, useTheme } from '../../theme';
import { CountUp } from '../../ui/charts/count-up';
import { Donut } from '../../ui/charts/ring';
import { Heading, Note, Row } from '../../ui/form';
import { Card, useLoad } from '../../ui/planner';
import { Pending } from '../../ui/report';
import { ReportHeader, ReportTabs } from '../../ui/report-header';
import { Screen, Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function ReportSummaryScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { attempt = '', exam } = useLocalSearchParams<{ attempt?: string; exam?: string }>();
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    attemptResult(attempt).then(setResult, (e) => setError(e instanceof Error ? e.message : 'Couldn’t load the result.'));
  }, [attempt]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a fetch on mount; state is set after the request starts
  useEffect(load, [load]);
  const loadReport = useCallback(() => examReport(attempt), [attempt]);
  const report = useLoad(loadReport);
  // Of the questions answered, as on the Progress screens
  const answered = result ? result.correct_count + result.incorrect_count : 0;
  const insight = report.data?.matrices_summary.llm_insight;
  const steps = report.data?.matrices_summary.actionable_tasks?.slice(0, 3) ?? [];
  const go = (pathname: '/report-questions' | '/report-behaviour' | '/report-plan' | '/report-readiness', params: Record<string, string> = {}) => () =>
    router.push({ pathname, params: { attempt, ...params } });

  return (
    <Screen top="bg" bottom="bg">
      <V style={s.screen}>
        <ReportHeader attempt={attempt} />
        {!result ? (
          <Notice message={error} action="Try again" onPress={load} />
        ) : (
          <ScrollView contentContainerStyle={s.scroll}>
            <V style={s.top}>
              <V style={s.hero}>
                <V style={s.screen}>
                  <CountUp value={result.raw_score} style={s.score} />
                  <T style={s.sub}>{`out of ${result.max_score}${answered ? ` · ${Math.round((result.correct_count * 100) / answered)}% accuracy` : ''}`}</T>
                </V>
                <Donut
                  size={96}
                  stroke={12}
                  label={`${result.correct_count} right, ${result.incorrect_count} wrong, ${result.unattempted_count} skipped`}
                  slices={[
                    { label: 'Right', value: result.correct_count, color: c.ok },
                    { label: 'Wrong', value: result.incorrect_count, color: c.bad },
                    { label: 'Skipped', value: result.unattempted_count, color: c.faint },
                  ]}>
                  <T style={s.value}>{result.correct_count + result.incorrect_count + result.unattempted_count}</T>
                  <T style={s.sub}>questions</T>
                </Donut>
              </V>
              <V style={s.row}>
                {(
                  [
                    ['✓ Right', result.correct_count],
                    ['✕ Wrong', result.incorrect_count],
                    ['– Skipped', result.unattempted_count],
                  ] as const
                ).map(([label, value]) => (
                  <V key={label} style={s.stat}>
                    <T style={s.sub}>{label}</T>
                    <T style={s.value}>{value}</T>
                  </V>
                ))}
              </V>
            </V>
            <ReportTabs attempt={attempt} tab="Summary" />
            <V style={s.body}>
              {!report.data ? (
                <Pending error={report.error} reload={report.reload} what="Detailed analysis" />
              ) : (
                <>
                  {steps.length ? <Heading>Your next steps</Heading> : null}
                  {steps.map((t, i) => (
                    <Press key={t.task_id ?? t.title} style={s.step} onPress={go('/report-plan')}>
                      <T style={s.number}>{i + 1}</T>
                      <V style={s.screen}>
                        <T style={s.stepTitle}>{t.title}</T>
                        {t.reasoning ? <T style={s.sub} numberOfLines={2}>{t.reasoning}</T> : null}
                      </V>
                      <T style={s.sub}>›</T>
                    </Press>
                  ))}
                  {(
                    [
                      ['What went well', insight?.strengths],
                      ['What to work on', insight?.weaknesses],
                    ] as const
                  ).map(([title, lines]) =>
                    lines?.length ? (
                      <Card key={title}>
                        <Heading>{title}</Heading>
                        {lines.map((line) => (
                          <Note key={line}>{line}</Note>
                        ))}
                      </Card>
                    ) : null,
                  )}
                  <Row title="Time and answer changes" onPress={go('/report-behaviour')} />
                  <Row title="Exam readiness" onPress={go('/report-readiness')} />
                </>
              )}
              {/* A custom test has no intro page: starting its id again draws the same questions. */}
              {exam ? (
                <Row title="Retake this test" onPress={() => router.replace({ pathname: exam.startsWith('DYN_') ? '/test-question' : '/test-intro', params: { exam } })} />
              ) : null}
            </V>
          </ScrollView>
        )}
        {result ? (
          <V style={s.footer}>
            <Press style={s.button} onPress={go('/report-questions', result.incorrect_count ? { filter: 'wrong' } : {})}>
              <T style={s.buttonText}>
                {result.incorrect_count ? `Review ${result.incorrect_count} mistake${result.incorrect_count === 1 ? '' : 's'}` : 'Review answers'}
              </T>
            </Press>
          </V>
        ) : null}
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1 },
  scroll: { paddingBottom: 16 },
  top: { paddingHorizontal: 16, paddingBottom: 12, gap: 2 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  score: { fontFamily: 'Manrope_800ExtraBold', fontSize: 48, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  row: { flexDirection: 'row', gap: 8, marginTop: 10 },
  stat: { flex: 1, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, padding: 10 },
  value: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  body: { padding: 16, gap: 10 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, padding: 12 },
  number: { width: 32, height: 32, borderRadius: 10, backgroundColor: c.ambT, color: c.ambInk, textAlign: 'center', lineHeight: 32, fontFamily: 'Manrope_800ExtraBold', overflow: 'hidden' },
  stepTitle: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  footer: { padding: 16 },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
