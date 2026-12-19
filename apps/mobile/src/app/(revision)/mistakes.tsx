import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { ApiError } from '../../api/client';
import { listMistakes, Mistake } from '../../api/practice';
import { makeStyles, useTheme } from '../../theme';
import { Art_34f6c7 } from '../../ui/art';
import { back, go } from '../../ui/nav';
import { Screen, Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

type View = 'all' | 'frequent';

export default function MistakesScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [view, setView] = useState<View>('all');
  const [data, setData] = useState<{ view: View; items: Mistake[]; open: number; frequent: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [locked, setLocked] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    setLocked(null);
    listMistakes(view).then(
      (r) => setData({ view, items: r.items, open: r.counts.open, frequent: r.counts.frequent }),
      (e) => {
        if (e instanceof ApiError && e.status === 403) setLocked(e.message);
        else setError(e instanceof Error ? e.message : 'Couldn’t load your mistakes.');
      },
    );
  }, [view]);
  useFocusEffect(load);

  const items = data?.view === view ? data.items : null;

  return (
    <Screen top="bg" bottom="bg">
      <V style={s.screen}>
        <V style={s.header}>
          <Press style={s.close} onPress={back('practice')} accessibilityLabel="Back">
            <Art_34f6c7 color={c.ink} />
          </Press>
          <T style={s.title}>Mistake notebook</T>
        </V>
        {locked ? (
          <Notice message={locked} action="See Pro plans" onPress={go('plans')} />
        ) : !items ? (
          <Notice message={error} action="Try again" onPress={load} />
        ) : (
          <>
            <V style={s.tabs}>
              {([['all', `All · ${data?.open ?? 0}`], ['frequent', `Missed often · ${data?.frequent ?? 0}`]] as const).map(([key, label]) => (
                <Press key={key} style={[s.tab, view === key && s.tabOn]} onPress={() => setView(key)} accessibilityState={{ selected: view === key }}>
                  <T style={view === key ? s.tabTextOn : s.tabText}>{label}</T>
                </Press>
              ))}
            </V>
            <ScrollView style={s.screen} contentContainerStyle={s.list}>
              {items.length ? (
                items.map((m) => (
                  <V key={m.question_id} style={s.card}>
                    <T style={s.question} numberOfLines={3}>{m.question_text}</T>
                    <T style={s.sub}>{[m.subject, m.exam_name, m.source_year, `missed ${m.wrong_count}×`].filter(Boolean).join(' · ')}</T>
                  </V>
                ))
              ) : (
                <T style={s.sub}>No open mistakes here. Questions you get wrong will collect in this list.</T>
              )}
            </ScrollView>
            {data?.open ? (
              <V style={s.footer}>
                <Press style={s.button} onPress={() => router.push({ pathname: '/practice-question', params: { source: 'mistakes' } })}>
                  <T style={s.buttonText}>Practise my mistakes</T>
                </Press>
              </V>
            ) : null}
          </>
        )}
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  tabs: { flexDirection: 'row', gap: 4, margin: 16, padding: 3, borderRadius: 14, backgroundColor: c.sf2 },
  tab: { flex: 1, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: c.sf },
  tabText: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2 },
  tabTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  list: { paddingHorizontal: 16, paddingBottom: 16, gap: 10 },
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, padding: 14, gap: 6 },
  question: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, lineHeight: 24 },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  footer: { padding: 16 },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
