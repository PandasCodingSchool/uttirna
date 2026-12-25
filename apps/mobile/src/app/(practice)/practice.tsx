import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { Exam, examStatuses, ExamStatuses, listExams, listSubjects } from '../../api/practice';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';
import { TabBar } from '../../ui/TabBar';

type Tab = 'year' | 'subject';
type Data = { exams: Exam[]; statuses: ExamStatuses; subjects: { name: string; count: number }[] };

const length = (minutes: number) => (minutes % 60 ? `${minutes} min` : `${minutes / 60} ${minutes === 60 ? 'hour' : 'hours'}`);

export default function PracticeScreen() {
  const s = useStyles();
  const { user } = useAuth();
  const params = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState<Tab>(params.tab === 'subject' ? 'subject' : 'year');
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    Promise.all([listExams(), examStatuses(), listSubjects()]).then(
      ([exams, statuses, subjects]) => setData({ exams, statuses, subjects }),
      (e) => setError(e instanceof Error ? e.message : 'Couldn’t load practice.'),
    );
  }, []);
  useFocusEffect(load);

  return (
    <Screen top="bg" bottom="nav">
      <V style={s.screen}>
        <T style={s.title}>Practice</T>
        <V style={s.tabs}>
          {([['year', 'Year-wise'], ['subject', 'By subject']] as const).map(([key, label]) => (
            <Press key={key} style={[s.tab, tab === key && s.tabOn]} onPress={() => setTab(key)} accessibilityState={{ selected: tab === key }}>
              <T style={tab === key ? s.tabTextOn : s.tabText}>{label}</T>
            </Press>
          ))}
        </V>
        {!data ? (
          <Notice message={error} action="Try again" onPress={load} />
        ) : (
          <ScrollView style={s.screen} contentContainerStyle={s.list}>
            <Press style={s.card} onPress={() => router.push('/mistakes')}>
              <V style={s.grow}>
                <T style={s.name}>Mistake notebook</T>
                <T style={s.sub}>Go back over what you got wrong</T>
              </V>
              {user?.subscription_tier === 'PREMIUM' ? null : <T style={s.badge}>Pro</T>}
            </Press>
            {tab === 'year' ? (
              data.exams.length ? (
                data.exams.map((e) => {
                  const done = data.statuses[String(e.id)];
                  return (
                    <Press
                      key={e.id}
                      style={s.card}
                      onPress={() =>
                        done?.completed_attempt_id
                          ? router.push({ pathname: '/report-summary', params: { attempt: String(done.completed_attempt_id), exam: String(e.id) } })
                          : router.push({ pathname: '/test-intro', params: { exam: String(e.id) } })
                      }
                    >
                      <V style={s.grow}>
                        <T style={s.name}>{e.name}</T>
                        <T style={s.sub}>{`${e.total_questions} questions · ${length(e.total_duration_minutes)}`}</T>
                      </V>
                      <T style={s.badge}>{done?.completed_attempt_id ? String(done.total_score ?? '') : 'Start'}</T>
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
                    <T style={s.sub}>{`${sub.count} ${sub.count === 1 ? 'PYQ' : 'PYQs'}`}</T>
                  </V>
                </Press>
              ))
            ) : (
              <T style={s.sub}>No questions have been published yet.</T>
            )}
          </ScrollView>
        )}
        <TabBar active="practice" />
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  grow: { flex: 1 },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink, paddingHorizontal: 20, paddingTop: 12 },
  tabs: { flexDirection: 'row', gap: 4, margin: 16, padding: 3, borderRadius: 14, backgroundColor: c.sf2 },
  tab: { flex: 1, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: c.sf },
  tabText: { fontFamily: 'Manrope_600SemiBold', fontSize: 14, color: c.ink2 },
  tabTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 10 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16 },
  name: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 2 },
  badge: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
}));
