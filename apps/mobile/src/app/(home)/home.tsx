import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';
import { fetchHome, HomeData } from '../../api/home';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { TabBar } from '../../ui/TabBar';
import { Art_3c1371, Art_46ed66, Art_634a1c, Art_68e8b5, Art_9dec00, Art_a792db, Art_f524ca, Art_ff5d78 } from '../../ui/art';

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};
const num = (n: number) => n.toLocaleString('en-IN');

export default function HomeScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { user: session } = useAuth();
  const [data, setData] = useState<HomeData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    return fetchHome().then(setData, (e) => setError(e instanceof Error ? e.message : 'Couldn’t load your home screen.'));
  }, []);
  // Reload whenever Home comes back into view, so the numbers follow what was just done.
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  // Never show one student's numbers to another after switching accounts.
  const mine = data && data.user.id === session?.id ? data : null;
  const user = mine?.user ?? session;
  const name = user?.full_name?.trim().split(/\s+/)[0];
  const weeks = mine?.weeksToGo;
  const exam = [
    [user?.target_exam, user?.target_year].filter(Boolean).join(' '),
    weeks ? `${weeks} week${weeks === 1 ? '' : 's'} to go` : '',
  ].filter(Boolean).join(' · ');
  const tasks = mine?.tasks ?? [];
  const done = tasks.filter((t) => t.done).length;
  const solved = mine?.stats.totalQuestionsAttempted ?? 0;
  const fresh = !!mine && !solved && !mine.stats.totalExams;
  const resume = mine?.resume;

  return (
    <Screen top="mist" bottom="nav">
      <V style={s.s57}>
        <LinearGradient colors={[c.mist, c.bg]} start={{ x: 0, y: 0 }} end={{ x: 0.35, y: 1.25 }} style={s.s22}>
          <V style={s.s0}>
            <Art_9dec00 />
          </V>
          <V style={s.s6}>
            <V style={s.s2}>
              <Art_46ed66 />
              <T style={s.s1}>uttirna</T>
            </V>
            <V style={s.s5}>
              <Press style={s.s3} onPress={go('search')} accessibilityLabel="Search">
                <Art_f524ca color={c.ink} />
              </Press>
              <Press style={s.s3} onPress={go('notifications')} accessibilityLabel={mine?.unread ? `Notifications, ${mine.unread} new` : 'Notifications'}>
                <Art_ff5d78 color={c.ink} />
                {mine?.unread ? <V style={s.s4} /> : null}
              </Press>
            </V>
          </V>
          <V style={s.s7}>
            <T style={s.s8}>{[fresh ? 'Welcome' : greeting(), name].filter(Boolean).join(', ')}</T>
          </V>
          {exam ? (
            <V style={s.s9}>
              <T style={s.s10}>{exam}</T>
            </V>
          ) : null}
          {mine && !fresh ? (
            <>
              <V style={s.s16}>
                <V style={s.s15}>
                  {[
                    [num(solved), 'solved'],
                    [solved ? `${Math.round(mine.stats.overallAccuracy)}%` : '–', 'accuracy'],
                    [num(mine.stats.totalExams), 'tests done'],
                  ].map(([value, label]) => (
                    <V key={label} style={s.s13}>
                      <V>
                        <T style={s.s11}>{value}</T>
                        <T style={s.s12}>{label}</T>
                      </V>
                    </V>
                  ))}
                </V>
              </V>
              <Press style={s.s21} onPress={go('badges')}>
                <V style={s.s18}>
                  <Art_634a1c />
                  <T style={s.s17}>{`${user?.current_streak ?? 0}-day streak`}</T>
                </V>
                <V style={s.s19}>
                  <T style={s.s20}>{`${num(user?.total_xp ?? 0)} XP`}</T>
                </V>
                {mine.rank ? (
                  <V style={s.s19}>
                    <T style={s.s20}>{`Rank #${num(mine.rank)}`}</T>
                  </V>
                ) : null}
              </Press>
            </>
          ) : null}
        </LinearGradient>
        <ScrollView showsVerticalScrollIndicator={false} style={s.s53} contentContainerStyle={s.s54}>
          {!mine ? (
            <V style={s.note}>
              {error ? (
                <>
                  <T style={s.noteText}>{error}</T>
                  <Press style={s.retry} onPress={load}>
                    <T style={s.retryText}>Try again</T>
                  </Press>
                </>
              ) : (
                <ActivityIndicator size="large" color={c.pri} />
              )}
            </V>
          ) : (
            <>
              {resume ? (
                <Press style={[s.s47, s.s28]} onPress={() => router.push({ pathname: '/test-question', params: { exam: resume.exam } })} accessibilityLabel={`Resume ${resume.name}`}>
                  <V style={s.s26}>
                    <T style={s.s23}>Resume test</T>
                    <T style={s.s24}>{resume.name}</T>
                    <T style={s.s25}>{`Q ${resume.question} of ${resume.total} · ${resume.minutes} min left`}</T>
                  </V>
                  <V style={s.s27}>
                    <T style={s.play}>▶</T>
                  </V>
                </Press>
              ) : null}
              {fresh && tasks.length ? (
                <Press style={s.s47} onPress={go('planner-today')}>
                  <T style={s.s45}>Your first week is ready</T>
                  <T style={s.s46}>{`Day 1 has ${tasks.length} task${tasks.length === 1 ? '' : 's'}. Tap to start.`}</T>
                </Press>
              ) : null}
              {tasks.length ? (
                <V>
                  <V style={s.s32}>
                    <T style={s.s30}>Today’s climb</T>
                    <T style={s.s31}>{`${done} of ${tasks.length} done`}</T>
                  </V>
                  <V style={s.s36}>
                    {tasks.map((t, i) => (
                      <V key={t.id} style={s.s13}>
                        <V style={i < done ? s.s33 : s.s34} />
                      </V>
                    ))}
                  </V>
                  {tasks.map((t) => (
                    <Press key={t.id} style={s.s40} onPress={go('planner-today')}>
                      {t.done ? (
                        <V style={s.s37} accessibilityLabel="Done">
                          <Art_a792db />
                        </V>
                      ) : (
                        <V style={s.s41} accessibilityLabel="Not done" />
                      )}
                      <T style={t.done ? s.s38 : s.s43}>{t.title}</T>
                      <T style={s.s39}>{t.done ? 'Done' : t.minutes ? `${t.minutes} min` : ''}</T>
                    </Press>
                  ))}
                </V>
              ) : fresh ? (
                <>
                  <T style={s.s30}>Your numbers</T>
                  <V style={[s.s47, s.centre]}>
                    <T style={s.s45}>Nothing here yet, and that’s fine</T>
                    <T style={[s.s46, s.centreText]}>Solve a few questions and your accuracy, streak and rank will show up here.</T>
                  </V>
                  <Press style={s.warmup} onPress={() => router.push({ pathname: '/practice-question', params: { count: '10', name: 'Warm-up' } })}>
                    <T style={s.s24}>Try a 10-question warm-up</T>
                  </Press>
                </>
              ) : (
                <Press style={s.s47} onPress={go('practice')}>
                  <T style={s.s45}>Nothing planned for today</T>
                  <T style={s.s46}>Practise a few questions to keep your streak going.</T>
                </Press>
              )}
              {mine.revisionDue ? (
                <Press style={s.s47} onPress={go('srs-session')}>
                  <V style={s.s28}>
                    <T style={s.s44}>{mine.revisionDue}</T>
                    <V style={s.s26}>
                      <T style={s.s45}>{mine.revisionDue === 1 ? 'Question due for revision' : 'Questions due for revision'}</T>
                      <T style={s.s46}>From your earlier mistakes</T>
                    </V>
                    <Art_68e8b5 />
                  </V>
                </Press>
              ) : null}
              {mine.usage?.limited ? (
                <V style={s.s52}>
                  <T style={s.s48}>
                    <T style={s.s49}>{`${mine.usage.remaining} of ${mine.usage.limit}`}</T> free questions left today
                  </T>
                  <Press style={s.s50} onPress={go('plans')}>
                    <T style={s.s51}>Go Pro</T>
                  </Press>
                </V>
              ) : null}
            </>
          )}
        </ScrollView>
        <Press style={s.s56} onPress={go('home-log')}>
          <Art_3c1371 />
          <T style={s.s55}>Log session</T>
        </Press>
        <TabBar active="home" />
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { position: 'absolute', right: 6, top: 70 },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 21, color: c.ink, letterSpacing: -0.63 },
  s2: { gap: 8, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s3: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s4: { position: 'absolute', top: 10, right: 11, width: 8, height: 8, borderRadius: 999, backgroundColor: c.amb },
  s5: { flexDirection: 'row', flexShrink: 1 },
  s6: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s7: { marginTop: 8 },
  s8: { fontFamily: 'Manrope_800ExtraBold', fontSize: 25, color: c.ink, letterSpacing: -0.25 },
  s9: { marginTop: 2 },
  s10: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2 },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 27, color: c.ink, lineHeight: 30, letterSpacing: -0.27 },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, marginTop: 2 },
  s13: { flex: 1, minWidth: 0 },
  s14: { flexDirection: 'row', gap: 10 },
  s15: { gap: 10, flexDirection: 'row' },
  s16: { marginTop: 14 },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ambInk },
  s18: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 14, backgroundColor: c.ambT, gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s19: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 14, backgroundColor: c.sf, flexShrink: 1 },
  s20: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink },
  s21: { gap: 6, marginTop: 14, flexDirection: 'row' },
  s22: { flexShrink: 0, backgroundColor: c.mist, paddingTop: 12, paddingRight: 12, paddingBottom: 18, paddingLeft: 20, borderBottomWidth: 1, borderColor: c.ln, borderBottomRightRadius: 24, borderBottomLeftRadius: 24, overflow: 'hidden' },
  s23: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut },
  s24: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s25: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s26: { flex: 1 },
  s27: { width: 44, height: 44, borderRadius: 22, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s28: { gap: 12, flexDirection: 'row', alignItems: 'center' },
  s29: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, gap: 8 },
  s30: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink, flexShrink: 1 },
  s31: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s32: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s33: { height: 6, borderRadius: 3, backgroundColor: c.pri },
  s34: { height: 6, borderRadius: 3, backgroundColor: c.ln },
  s35: { flexDirection: 'row', gap: 4 },
  s36: { gap: 4, marginTop: 10, marginBottom: 2, flexDirection: 'row' },
  s37: { width: 22, height: 22, borderRadius: 6, backgroundColor: c.pri, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s38: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut, textDecorationLine: 'line-through', flex: 1 },
  s39: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, flexShrink: 1 },
  s40: { gap: 12, minHeight: 48, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s41: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: c.faint, flexShrink: 0 },
  s42: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, flex: 1 },
  s43: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink, flex: 1 },
  s44: { fontFamily: 'Manrope_800ExtraBold', fontSize: 28, color: c.priInk, lineHeight: 28, flexShrink: 1 },
  s45: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s46: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s47: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s48: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink, flex: 1 },
  s49: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  s50: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s51: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
  s52: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s53: { flex: 1, minHeight: 0 },
  s54: { paddingTop: 16, paddingRight: 20, paddingBottom: 70, paddingLeft: 20, gap: 16, flexGrow: 1 },
  s55: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.onAmb },
  s56: { position: 'absolute', right: 16, bottom: 84, height: 50, paddingHorizontal: 18, borderRadius: 25, backgroundColor: c.amb, gap: 8, boxShadow: `0px 4px 14px ${c.shadow}`, flexDirection: 'row', alignItems: 'center' },
  s57: { backgroundColor: c.bg, flex: 1 },
  play: { fontSize: 14, color: c.onPri },
  centre: { alignItems: 'center', paddingVertical: 24 },
  centreText: { textAlign: 'center' },
  warmup: { minHeight: 48, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  note: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  noteText: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center', lineHeight: 22 },
  retry: { height: 48, paddingHorizontal: 28, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  retryText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
