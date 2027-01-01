import { router } from 'expo-router';
import { useCallback } from 'react';
import { attemptState } from '../api/attempts';
import { makeStyles, useTheme } from '../theme';
import { Art_34f6c7 } from './art';
import { useLoad } from './planner';
import { Press, T, V } from './primitives';

const TABS = [
  ['Summary', '/report-summary'],
  ['Questions', '/report-questions'],
  ['Topics', '/report-topics'],
  ['Study plan', '/report-plan'],
] as const;

export type ReportTab = (typeof TABS)[number][0];

/** The top of every page of one test's report: the paper's name, and the four tabs. */
export function ReportHeader({ attempt }: { attempt: string }) {
  const s = useStyles();
  const { colors: c } = useTheme();
  const load = useCallback(() => attemptState(attempt), [attempt]);
  const { data } = useLoad(load);
  return (
    <V style={s.header}>
      <Press style={s.close} onPress={() => router.dismissTo('/practice')} accessibilityLabel="Back">
        <Art_34f6c7 color={c.ink} />
      </Press>
      <T style={s.title} numberOfLines={1}>{data?.exam_name ?? 'Test report'}</T>
    </V>
  );
}

export function ReportTabs({ attempt, tab }: { attempt: string; tab: ReportTab }) {
  const s = useStyles();
  return (
    <V style={s.tabs}>
      {TABS.map(([name, pathname]) => (
        <Press
          key={name}
          style={[s.tab, name === tab && s.tabOn]}
          onPress={() => name !== tab && router.replace({ pathname, params: { attempt } })}
          accessibilityRole="tab"
          accessibilityState={{ selected: name === tab }}
        >
          <T style={name === tab ? s.textOn : s.text}>{name}</T>
        </Press>
      ))}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  tabs: { flexDirection: 'row', paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: c.ln },
  tab: { minHeight: 44, paddingHorizontal: 10, justifyContent: 'center', borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabOn: { borderBottomColor: c.pri },
  text: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2 },
  textOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
}));
