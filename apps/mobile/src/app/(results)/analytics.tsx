import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView } from 'react-native';
import { tracker } from '../../api/planner';
import { practiceHistory } from '../../api/practice';
import { finishedTests, isLocked, shortDate, SubjectAccuracy, subjectAccuracy, trends } from '../../api/reports';
import { makeStyles, useTheme } from '../../theme';
import { Art_f524ca, Art_ff5d78 } from '../../ui/art';
import { Trend } from '../../ui/charts/trend';
import { Chips, Heading, Note, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { Bar, Card, useLoad } from '../../ui/planner';
import { Press, Screen, T, V } from '../../ui/primitives';
import { Columns, Locked, Stats } from '../../ui/report';
import { Notice } from '../../ui/state';
import { TabBar } from '../../ui/TabBar';

const TABS = [
  ['tests', 'Tests'],
  ['practice', 'Practice'],
  ['study', 'Study'],
  ['reports', 'Reports'],
] as const;

// Trends are Pro-only; the list of past tests is not.
const loadTests = async () => {
  const [tests, trend] = await Promise.all([
    finishedTests(),
    trends().catch((e) => {
      if (isLocked(e)) return null;
      throw e;
    }),
  ]);
  return { tests, trend };
};

const loadPractice = async () => {
  const [history, subjects] = await Promise.all([practiceHistory(30), subjectAccuracy()]);
  return { history, subjects: subjects.filter((s) => s.total_attempted > 0) };
};

const loadStudy = async () => {
  const [month, subjects] = await Promise.all([tracker('month'), subjectAccuracy()]);
  return { month, subjects: subjects.filter((s) => s.total_attempted > 0) };
};

const percent = (correct: number, answered: number) => Math.round((correct * 100) / answered);

function SubjectBars({ subjects }: { subjects: SubjectAccuracy[] }) {
  return (
    <>
      <Heading>Accuracy by subject, all time</Heading>
      <Card>
        {subjects.length === 0 ? <Note>Answer some questions to see this.</Note> : null}
        {subjects.map((s) => (
          <Bar key={s.subject} label={s.subject} done={s.total_correct} total={s.total_attempted} value={`${s.accuracy}% of ${s.total_attempted}`} />
        ))}
      </Card>
    </>
  );
}

function Practice() {
  const { data, error, reload } = useLoad(loadPractice);
  if (!data) return <Notice message={error?.message ?? null} action="Try again" onPress={reload} />;
  const { answered, correct, days } = data.history;
  if (!answered) {
    return (
      <>
        <Heading>Practice</Heading>
        <Note>Your practice results appear here after your first question.</Note>
        <Row title="Practise by subject" onPress={go('practice?tab=subject')} />
      </>
    );
  }
  const recent = days.slice(0, 7).reverse();
  return (
    <>
      <Heading>Practice so far</Heading>
      <Stats
        items={[
          [answered, 'answered'],
          [correct, 'right'],
          [answered - correct, 'wrong'],
          [`${percent(correct, answered)}%`, 'accuracy'],
        ]}
      />
      {recent.length > 1 ? (
        <Card>
          <Heading>Accuracy by day</Heading>
          <Note>percent right, on days you practised</Note>
          <Columns points={recent.map((d) => ({ label: shortDate(d.date), value: percent(d.correct, d.answered) }))} />
        </Card>
      ) : null}
      <SubjectBars subjects={data.subjects} />
      {days.length ? <Heading>Last 30 days</Heading> : null}
      {days.map((d) => (
        <Row key={d.date} title={shortDate(d.date)} detail={`${d.answered} answered · ${d.correct} right · ${percent(d.correct, d.answered)}%`} />
      ))}
      <Row title="Practise more" onPress={go('practice?tab=subject')} />
    </>
  );
}

function Tests() {
  const { data, error, reload } = useLoad(loadTests);
  if (!data) return <Notice message={error?.message ?? null} action="Try again" onPress={reload} />;
  if (data.tests.length === 0) {
    return (
      <>
        <Note>Your scores and trends appear here after your first test.</Note>
        <Row title="Take a test" onPress={go('practice')} />
        <Practice />
      </>
    );
  }
  const points = data.trend?.tests ?? [];
  const chart = (title: string, detail: string, tone: 'pri' | 'ambLine' | 'bad', unit: string, value: (p: (typeof points)[number]) => number | null) => (
    <Card>
      <Heading>{title}</Heading>
      <Note>{detail}</Note>
      <Trend label={title} tone={tone} unit={unit} points={points.map((p) => ({ label: shortDate(p.date), value: value(p) }))} />
    </Card>
  );
  const scored = points.filter((p) => p.accuracy !== null);
  const change = scored.length > 1 ? Math.round(scored[scored.length - 1].accuracy! - scored[0].accuracy!) : null;
  return (
    <>
      {data.trend ? (
        <>
          {chart(
            'Accuracy',
            change === null ? 'percent of answered questions, by test' : `${change >= 0 ? '+' : ''}${change} pts in ${scored.length} tests`,
            'pri',
            '%',
            (p) => (p.accuracy === null ? null : Math.round(p.accuracy)),
          )}
          {chart('Speed', 'seconds per question', 'ambLine', 's', (p) => (p.seconds_per_question === null ? null : Math.round(p.seconds_per_question)))}
          {chart('Marks lost to wrong answers', 'per test', 'bad', '', (p) => p.negative_marks)}
        </>
      ) : (
        <Locked what="Accuracy, speed and negative-marking trends" />
      )}
      <Heading>Past tests</Heading>
      {data.tests.map((t) => (
        <Row
          key={t.attempt_id}
          title={t.exam_name}
          detail={`${shortDate(t.submitted_at!)} · ${t.total_score ?? 0} of ${t.max_possible_score}`}
          onPress={() => router.push({ pathname: '/report-summary', params: { attempt: t.attempt_id } })}
        />
      ))}
    </>
  );
}

function Study() {
  const { data, error, reload } = useLoad(loadStudy);
  if (!data) return <Notice message={error?.message ?? null} action="Try again" onPress={reload} />;
  const { month, subjects } = data;
  return (
    <>
      <Heading>This month</Heading>
      <Stats
        items={[
          [`${month.hours} h`, 'planned study'],
          [month.focus_minutes, 'focus min'],
          [`${month.done}/${month.total}`, 'tasks done'],
          [month.streak, 'day streak'],
        ]}
      />
      <SubjectBars subjects={subjects} />
    </>
  );
}

export default function AnalyticsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const params = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<(typeof TABS)[number][0]>(TABS.find(([key]) => key === params.tab)?.[0] ?? 'tests');
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.screen}>
        <V style={s.header}>
          <T style={s.title}>Progress</T>
          <Press style={s.icon} onPress={go('search')} accessibilityLabel="Search">
            <Art_f524ca color={c.ink} />
          </Press>
          <Press style={s.icon} onPress={go('notifications')} accessibilityLabel="Notifications">
            <Art_ff5d78 color={c.ink} />
          </Press>
        </V>
        <V style={s.tabs}>
          <Chips options={TABS} value={tab} onChange={setTab} />
        </V>
        <ScrollView style={s.screen} contentContainerStyle={s.body}>
          {tab === 'tests' ? <Tests /> : null}
          {tab === 'practice' ? <Practice /> : null}
          {tab === 'study' ? <Study /> : null}
          {tab === 'reports' ? (
            <>
              <Row title="This week" detail="Hours, tasks and tests" onPress={go('report-weekly')} />
              <Row title="This month" detail="Progress and accuracy by subject" onPress={go('report-monthly')} />
              <Row title="Exam readiness" detail="Where you stand today" onPress={go('report-readiness')} />
            </>
          ) : null}
        </ScrollView>
        <TabBar active="progress" />
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  header: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexDirection: 'row', alignItems: 'center' },
  title: { flex: 1, fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48 },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  tabs: { paddingHorizontal: 20, paddingVertical: 8 },
  body: { paddingHorizontal: 20, paddingBottom: 12, gap: 10, flexGrow: 1 },
}));
