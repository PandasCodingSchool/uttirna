import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { ApiError } from '../../api/client';
import { listMistakes, Mistake } from '../../api/practice';
import { makeStyles, useTheme } from '../../theme';
import { Art_34f6c7 } from '../../ui/art';
import { Chips, Segment } from '../../ui/choices';
import { Icon } from '../../ui/menu';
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

  const loaded = data?.view === view ? data.items : null;
  const [subject, setSubject] = useState('');
  const subjects = [...new Set(loaded?.map((m) => m.subject).filter((x): x is string => !!x))];
  const items = loaded && (subject && subjects.includes(subject) ? loaded.filter((m) => m.subject === subject) : loaded);

  return (
    <Screen top="bg" bottom="bg">
      <V style={s.screen}>
        <V style={s.header}>
          <Press style={s.close} onPress={back('practice')} accessibilityLabel="Back">
            <Art_34f6c7 color={c.ink} />
          </Press>
          <V style={s.grow}>
            <T style={s.title}>Mistake notebook</T>
            {data ? <T style={s.sub}>{`${data.open} question${data.open === 1 ? '' : 's'}`}</T> : null}
          </V>
          <Press style={s.close} onPress={go('search')} accessibilityLabel="Search">
            <Icon name="search" color={c.ink} size={22} />
          </Press>
        </V>
        {locked ? (
          <Notice message={locked} action="See Pro plans" onPress={go('plans')} />
        ) : !items ? (
          <Notice message={error} action="Try again" onPress={load} />
        ) : (
          <>
            <V style={s.filters}>
              <Segment<View> items={[{ label: `All · ${data?.open ?? 0}`, value: 'all' }, { label: `Missed 2+ · ${data?.frequent ?? 0}`, value: 'frequent' }]} value={view} onChange={setView} />
              {subjects.length > 1 ? (
                <Chips items={[{ label: 'All subjects', value: '' }, ...subjects.map((x) => ({ label: x, value: x }))]} selected={[subject]} onPress={setSubject} />
              ) : null}
            </V>
            <ScrollView style={s.screen} contentContainerStyle={s.list}>
              {items?.length ? (
                items.map((m) => (
                  <V key={m.question_id} style={s.item}>
                    <V style={s.itemHead}>
                      <T style={s.meta}>{[m.subject, m.exam_name, m.source_year].filter(Boolean).join(' · ')}</T>
                      <T style={[s.badge, m.wrong_count > 1 && s.badgeBad]}>{`Missed ${m.wrong_count}×`}</T>
                    </V>
                    <T style={s.question} numberOfLines={3}>{m.question_text}</T>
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
  grow: { flex: 1 },
  filters: { paddingHorizontal: 16, paddingTop: 8, gap: 10 },
  list: { paddingHorizontal: 16, paddingBottom: 16 },
  item: { paddingVertical: 14, gap: 6, borderBottomWidth: 1, borderBottomColor: c.ln },
  itemHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  meta: { flex: 1, fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut },
  badge: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.ink2, backgroundColor: c.sf2, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, overflow: 'hidden' },
  badgeBad: { color: c.badInk, backgroundColor: c.sf },
  question: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, lineHeight: 24 },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  footer: { padding: 16 },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
