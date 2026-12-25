import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { attemptResult, Result } from '../../api/attempts';
import { examReport } from '../../api/reports';
import { makeStyles } from '../../theme';
import { Heading, Note, Row } from '../../ui/form';
import { Card, useLoad } from '../../ui/planner';
import { Pending } from '../../ui/report';
import { Screen, Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function ReportSummaryScreen() {
  const s = useStyles();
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
  const open = (pathname: '/report-topics' | '/report-behaviour' | '/report-plan') => () => router.push({ pathname, params: { attempt } });

  return (
    <Screen top="bg" bottom="bg">
      <V style={s.screen}>
        {!result ? (
          <Notice message={error} action="Try again" onPress={load} />
        ) : (
          <ScrollView contentContainerStyle={s.body}>
            <T style={s.label}>Your score</T>
            <T style={s.score}>{result.raw_score}</T>
            <T style={s.label}>{`out of ${result.max_score}`}</T>
            <V style={s.row}>
              {[
                [result.correct_count, 'right'],
                [result.incorrect_count, 'wrong'],
                [result.unattempted_count, 'blank'],
                [answered ? `${Math.round((result.correct_count * 100) / answered)}%` : '–', 'accuracy'],
              ].map(([value, label]) => (
                <V key={label} style={s.stat}>
                  <T style={s.value}>{value}</T>
                  <T style={s.sub}>{label}</T>
                </V>
              ))}
            </V>
            <V style={s.analysis}>
              {!report.data ? (
                <Pending error={report.error} reload={report.reload} what="Detailed analysis" />
              ) : (
                <>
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
                  <Row title="Subjects and topics" onPress={open('/report-topics')} />
                  <Row title="Time and answer changes" onPress={open('/report-behaviour')} />
                  <Row title="Study plan from this test" onPress={open('/report-plan')} />
                </>
              )}
            </V>
          </ScrollView>
        )}
        <V style={s.footer}>
          {result ? (
            <Press style={s.again} onPress={() => router.push({ pathname: '/report-questions', params: { attempt } })}>
              <T style={s.againText}>Review answers</T>
            </Press>
          ) : null}
          {result && exam ? (
            <Press style={s.again} onPress={() => router.replace({ pathname: '/test-intro', params: { exam } })}>
              <T style={s.againText}>Retake test</T>
            </Press>
          ) : null}
          <Press style={s.button} onPress={() => router.dismissTo('/practice')}>
            <T style={s.buttonText}>Back to practice</T>
          </Press>
        </V>
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  body: { alignItems: 'center', padding: 24, gap: 6 },
  label: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2 },
  score: { fontFamily: 'Manrope_800ExtraBold', fontSize: 56, color: c.ink },
  row: { flexDirection: 'row', gap: 8, marginTop: 24, alignSelf: 'stretch' },
  stat: { flex: 1, alignItems: 'center', backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, paddingVertical: 12 },
  value: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  analysis: { alignSelf: 'stretch', gap: 10, marginTop: 16 },
  footer: { padding: 16, gap: 8 },
  again: { height: 48, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  againText: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
