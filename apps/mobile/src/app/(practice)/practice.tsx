import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { Exam, examStatuses, ExamStatuses, ExamType, listExams, listExamTypes, listSubjects, practiceProgress } from '../../api/practice';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';
import { TabBar } from '../../ui/TabBar';
import { Art_f524ca, Art_ff5d78 } from '../../ui/art';
import { Chips } from '../../ui/choices';
import { CustomTest } from '../../ui/custom-test';
import { FilterSheet } from '../../ui/filter-sheet';
import { go } from '../../ui/nav';

type Tab = 'year' | 'subject' | 'custom';
type Data = { exams: Exam[]; types: ExamType[]; statuses: ExamStatuses; subjects: { name: string; count: number }[] };

const length = (minutes: number) => (minutes % 60 ? `${minutes} min` : `${minutes / 60} ${minutes === 60 ? 'hour' : 'hours'}`);

export default function PracticeScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { user } = useAuth();
  const [type, setType] = useState(0);
  const [filtering, setFiltering] = useState(false);
  const params = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<Tab>(params.tab === 'subject' ? 'subject' : 'year');
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [progress, setProgress] = useState<Record<string, number>>({});

  const load = useCallback(() => {
    setError(null);
    // An extra: the list works without it
    practiceProgress().then((rows) => setProgress(Object.fromEntries(rows.map((r) => [r.name, r.total ? Math.round((r.attempted * 100) / r.total) : 0]))), () => {});
    // Exam types only drive the chips, so the screen still works without them.
    Promise.all([listExams(), examStatuses(), listSubjects(), listExamTypes().catch(() => [])]).then(
      ([exams, statuses, subjects, types]) => setData({ exams, statuses, subjects, types }),
      (e) => setError(e instanceof Error ? e.message : 'Couldn’t load practice.'),
    );
  }, []);
  useFocusEffect(load);

  const years = [...new Set((data?.exams ?? []).flatMap((e) => (e.source_year ? [e.source_year] : [])))].sort((a, b) => b - a);
  const types = (data?.types ?? []).filter((t) => data?.exams.some((e) => e.exam_type_id === t.id));
  const papers = (data?.exams ?? []).filter((e) => !type || e.exam_type_id === type);

  return (
    <Screen top="bg" bottom="nav">
      <V style={s.screen}>
        <V style={s.header}>
          <T style={s.title}>Practice</T>
          <Press style={s.icon} onPress={go('search')} accessibilityLabel="Search">
            <Art_f524ca color={c.ink} />
          </Press>
          <Press style={s.icon} onPress={go('notifications')} accessibilityLabel="Notifications">
            <Art_ff5d78 color={c.ink} />
          </Press>
        </V>
        <V style={s.tabs}>
          {([['year', 'Year-wise'], ['subject', 'By subject'], ['custom', 'Custom test']] as const).map(([key, label]) => (
            <Press key={key} style={[s.tab, tab === key && s.tabOn]} onPress={() => setTab(key)} accessibilityState={{ selected: tab === key }}>
              <T style={tab === key ? s.tabTextOn : s.tabText}>{label}</T>
            </Press>
          ))}
        </V>
        {!data ? (
          <Notice message={error} action="Try again" onPress={load} />
        ) : tab === 'custom' ? (
          <CustomTest subjects={data.subjects} years={years} />
        ) : (
          <ScrollView style={s.screen} contentContainerStyle={s.list}>
            {tab === 'year' ? (
              <V style={s.chipRow}>
                <Press style={s.filters} onPress={() => setFiltering(true)}>
                  <T style={s.filtersText}>Filters</T>
                </Press>
                {types.length > 1 ? (
                  <Chips items={types.map((t) => ({ label: t.name, value: t.id }))} selected={[type]} onPress={(id) => setType(type === id ? 0 : id)} />
                ) : null}
              </V>
            ) : null}
            {tab === 'subject' ? (
              <Press style={s.card} onPress={go('practice-frequency')}>
                <V style={s.grow}>
                  <T style={s.name}>Which topics come up most</T>
                  <T style={s.sub}>Past-paper questions per topic, by year</T>
                </V>
              </Press>
            ) : null}
            <Press style={s.card} onPress={() => router.push('/mistakes')}>
              <V style={s.grow}>
                <T style={s.name}>Mistake notebook</T>
                <T style={s.sub}>Go back over what you got wrong</T>
              </V>
              {user?.subscription_tier === 'PREMIUM' ? null : <T style={s.badge}>Pro</T>}
            </Press>
            {tab === 'year' ? (
              papers.length ? (
                papers.map((e) => {
                  const st = data.statuses[String(e.id)];
                  const running = st?.in_progress_attempt_id;
                  const done = !running && st?.completed_attempt_id;
                  return (
                    <Press
                      key={e.id}
                      style={s.card}
                      onPress={() =>
                        running
                          ? router.push({ pathname: '/test-question', params: { exam: String(e.id) } })
                          : done
                            ? router.push({ pathname: '/report-summary', params: { attempt: String(done), exam: String(e.id) } })
                            : router.push({ pathname: '/test-intro', params: { exam: String(e.id) } })
                      }
                    >
                      <V style={s.grow}>
                        <T style={s.name}>{e.name}</T>
                        <T style={s.sub}>{`${e.total_questions} questions · ${length(e.total_duration_minutes)}`}</T>
                      </V>
                      <T style={[s.badge, running ? s.resume : null]}>
                        {running ? `${st?.in_progress_answered ?? 0} of ${st?.in_progress_total ?? 0} · Resume` : done ? String(st?.total_score ?? '') : 'Start'}
                      </T>
                    </Press>
                  );
                })
              ) : (
                <T style={s.sub}>No papers have been published yet.</T>
              )
            ) : data.subjects.length ? (
              data.subjects.map((sub) => (
                <Press key={sub.name} style={s.card} onPress={() => router.push({ pathname: '/practice-question', params: { subject: sub.name } })}>
                  <V style={s.grow}>
                    <T style={s.name}>{sub.name}</T>
                    <T style={s.sub}>{`${sub.count} ${sub.count === 1 ? 'PYQ' : 'PYQs'}${progress[sub.name] === undefined ? '' : ` · ${progress[sub.name]}% done`}`}</T>
                    <V style={s.track}>
                      <V style={[s.fill, { width: `${progress[sub.name] ?? 0}%` }]} />
                    </V>
                  </V>
                </Press>
              ))
            ) : (
              <T style={s.sub}>No questions have been published yet.</T>
            )}
          </ScrollView>
        )}
        <FilterSheet visible={filtering} onClose={() => setFiltering(false)} years={years} />
        <TabBar active="practice" />
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  grow: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingLeft: 20, paddingRight: 12, paddingTop: 8 },
  title: { flex: 1, fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filters: { minHeight: 36, paddingHorizontal: 16, borderRadius: 18, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  filtersText: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  resume: { color: c.ambInk },
  tabs: { flexDirection: 'row', gap: 4, margin: 16, padding: 3, borderRadius: 14, backgroundColor: c.sf2 },
  tab: { flex: 1, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: c.sf },
  tabText: { fontFamily: 'Manrope_600SemiBold', fontSize: 14, color: c.ink2 },
  tabTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 10 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16 },
  name: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 2 },
  track: { height: 4, borderRadius: 2, backgroundColor: c.sf2, marginTop: 8, overflow: 'hidden' },
  fill: { height: 4, borderRadius: 2, backgroundColor: c.pri },
  badge: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
}));
