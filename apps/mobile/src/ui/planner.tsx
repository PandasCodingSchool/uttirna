import { useFocusEffect } from 'expo-router';
import { ReactNode, useCallback, useRef, useState } from 'react';
import { ScrollView } from 'react-native';
import type { PlanRequest, PlannerSettings } from '../api/planner';
import { makeStyles, useTheme } from '../theme';
import { Art_f524ca, Art_ff5d78 } from './art';
import { go, switchTab } from './nav';
import { Press, Screen, T, V } from './primitives';
import { TabBar } from './TabBar';

const TABS = [
  ['planner-today', 'Today'],
  ['planner-myplan', 'My plan'],
  ['planner-progress', 'Progress'],
  ['planner-syllabus', 'Syllabus'],
  ['planner-revision', 'Revision'],
] as const;

export function PlannerShell({ tab, footer, children }: { tab: (typeof TABS)[number][0]; footer?: ReactNode; children: ReactNode }) {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="nav">
      <V style={s.screen}>
        <V style={s.header}>
          <T style={s.title}>Planner</T>
          <Press style={s.icon} onPress={go('search')} accessibilityLabel="Search">
            <Art_f524ca color={c.ink} />
          </Press>
          <Press style={s.icon} onPress={go('notifications')} accessibilityLabel="Notifications">
            <Art_ff5d78 color={c.ink} />
          </Press>
        </V>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.tabs} contentContainerStyle={s.tabsRow}>
          {TABS.map(([screen, label]) => (
            <Press key={screen} style={[s.tab, screen === tab && s.tabOn]} onPress={screen === tab ? undefined : switchTab(screen)} accessibilityState={{ selected: screen === tab }}>
              <T style={screen === tab ? s.tabTextOn : s.tabText}>{label}</T>
            </Press>
          ))}
        </ScrollView>
        <ScrollView style={s.screen} contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
        {footer ? <V style={s.footer}>{footer}</V> : null}
        <TabBar active="planner" />
      </V>
    </Screen>
  );
}

/** Loads when the screen is shown (again), so work done elsewhere appears on return. `load` must be stable. */
export function useLoad<R>(load: () => Promise<R>) {
  const [data, setData] = useState<R | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const latest = useRef(0);
  const reload = useCallback(async () => {
    const mine = ++latest.current;
    try {
      const result = await load();
      if (mine !== latest.current) return;
      setData(result);
      setError(null);
    } catch (e) {
      if (mine === latest.current) setError(e instanceof Error ? e : new Error('Something went wrong.'));
    }
  }, [load]);
  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );
  return { data, error, reload };
}

export function Card({ children }: { children: ReactNode }) {
  const s = useStyles();
  return <V style={s.card}>{children}</V>;
}

export function Bar({ label, done, total, value }: { label: string; done: number; total: number; value?: string }) {
  const s = useStyles();
  return (
    <V style={s.barRow}>
      <V style={s.barHead}>
        <T style={s.barLabel}>{label}</T>
        <T style={s.muted}>{value ?? `${done}/${total}`}</T>
      </V>
      <V style={s.track}>
        <V style={[s.fill, { width: `${total ? Math.min(100, (done * 100) / total) : 0}%` }]} />
      </V>
    </V>
  );
}

export function Check({ on, label, onPress }: { on: boolean; label: string; onPress: () => void }) {
  const s = useStyles();
  return (
    <Press style={s.checkTap} onPress={onPress} accessibilityRole="checkbox" accessibilityState={{ checked: on }} accessibilityLabel={label}>
      <V style={[s.box, on && s.boxOn]}>{on ? <T style={s.tick}>✓</T> : null}</V>
    </Press>
  );
}

/** The plan being set up, shared by the three create steps. */
export const draft: { req: PlanRequest | null; settings: PlannerSettings | null } = { req: null, settings: null };

export function useDraft() {
  const [req, setReq] = useState(draft.req);
  const update = useCallback((patch: Partial<PlanRequest>) => {
    if (!draft.req) return;
    draft.req = { ...draft.req, ...patch };
    setReq(draft.req);
  }, []);
  return [req, update] as const;
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  header: { paddingTop: 12, paddingRight: 8, paddingBottom: 4, paddingLeft: 20, flexDirection: 'row', alignItems: 'center' },
  title: { flex: 1, fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, letterSpacing: -0.48 },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  tabs: { flexGrow: 0, flexShrink: 0, borderBottomWidth: 1, borderBottomColor: c.ln },
  tabsRow: { gap: 12, paddingHorizontal: 16 },
  tab: { paddingTop: 12, paddingBottom: 10, paddingHorizontal: 2, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabOn: { borderBottomColor: c.pri },
  tabText: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.mut },
  tabTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink },
  body: { paddingVertical: 12, paddingHorizontal: 20, gap: 10, flexGrow: 1 },
  footer: { flexDirection: 'row', gap: 8, paddingVertical: 10, paddingHorizontal: 16 },
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  barRow: { gap: 5, paddingVertical: 4 },
  barHead: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  barLabel: { flex: 1, fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  muted: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  track: { height: 8, borderRadius: 4, backgroundColor: c.sf2, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4, backgroundColor: c.pri },
  checkTap: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: c.faint, alignItems: 'center', justifyContent: 'center' },
  boxOn: { backgroundColor: c.pri, borderColor: c.pri },
  tick: { fontSize: 13, color: c.onPri, fontFamily: 'Manrope_800ExtraBold' },
}));
