import Svg, { Circle, Path } from 'react-native-svg';
import { Text, View } from 'react-native';
import { makeStyles, useTheme } from '../theme';
import { switchTab } from './nav';
import { Press } from './primitives';

const TABS = [
  { key: 'home', label: 'Home', screen: 'home', d: 'M4 11l8-6 8 6v8h-5v-5H9v5H4z' },
  { key: 'practice', label: 'Practice', screen: 'practice', d: 'M5 6h14M5 12h14M5 18h9' },
  { key: 'planner', label: 'Planner', screen: 'planner-today', d: 'M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2zM4 10h16M9 3v4M15 3v4' },
  { key: 'progress', label: 'Progress', screen: 'analytics', d: 'M4 18h5v-5h5V8h6' },
  { key: 'more', label: 'More', screen: 'more', d: '' },
] as const;

export type TabKey = (typeof TABS)[number]['key'];

export function TabBar({ active }: { active: TabKey }) {
  const { colors: c } = useTheme();
  const s = useStyles();
  return (
    <View style={s.bar} accessibilityRole="tablist">
      {TABS.map((t) => {
        const on = t.key === active;
        const tint = on ? c.priInk : c.mut;
        return (
          <Press key={t.key} style={s.tab} onPress={on ? undefined : switchTab(t.screen)} accessibilityRole="tab" accessibilityState={{ selected: on }}>
            <View style={[s.pill, on && s.pillOn]}>
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={tint} strokeWidth={on ? 2 : 1.8} strokeLinecap="round" strokeLinejoin="round">
                {t.d ? <Path d={t.d} /> : [5, 12, 19].map((x) => <Circle key={x} cx={x} cy={12} r={1.4} fill={tint} />)}
              </Svg>
            </View>
            <Text style={[s.label, { color: tint }, on && s.labelOn]}>{t.label}</Text>
          </Press>
        );
      })}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  bar: { flexDirection: 'row', backgroundColor: c.nav, borderTopWidth: 1, borderTopColor: c.ln, height: 72 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  pill: { width: 56, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  pillOn: { backgroundColor: c.mist },
  label: { fontSize: 11, fontFamily: 'Manrope_600SemiBold' },
  labelOn: { fontFamily: 'Manrope_800ExtraBold' },
}));
