import Svg, { Path } from 'react-native-svg';
import { makeStyles, useTheme } from '../theme';
import { Press, T, V } from './primitives';

/** The design's 24×24 line icons, used by menu rows. */
const PATHS = {
  mistakes: 'M17 2l3 3-3 3M4 11V9a4 4 0 014-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 01-4 4H4',
  bookmarks: 'M6 3h12v18l-6-4-6 4z',
  challenges: 'M8 4h8v5a4 4 0 01-8 0zM8 6H4v2a3 3 0 003 3M16 6h4v2a3 3 0 01-3 3M12 13v4M8 21h8M9 17h6',
  leaderboard: 'M9 4.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5M16 4.5a3.5 3.5 0 010 7M18 15c2 .6 3.4 2.2 4 5',
  milestones: 'M12 10a5 5 0 100 10 5 5 0 000-10zM8 3l2 7M16 3l-2 7M8 3h8',
  affairs: 'M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2zM8 8h8M8 12h8M8 16h5',
  announcements: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  settings: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1',
  textSize: 'M4 7V5h16v2M12 5v14M9 19h6',
  language: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
  bell: 'M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20.5a2 2 0 004 0',
  shield: 'M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z',
  card: 'M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2zM3 10h18M7 15h3',
  feedback: 'M4 5h16v11H9l-5 4z',
  signOut: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  chevron: 'M9 5l7 7-7 7',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4',
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, color, size = 20 }: { name: IconName; color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <Path d={PATHS[name]} />
    </Svg>
  );
}

export function Section({ title }: { title: string }) {
  const s = useStyles();
  return <T style={s.section}>{title}</T>;
}

/** An icon, a title with an optional second line, and a chevron. `plain` gives the grey tile used outside study features. */
export function MenuRow({ icon, title, detail, plain, onPress }: { icon: IconName; title: string; detail?: string; plain?: boolean; onPress: () => void }) {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Press style={s.row} onPress={onPress}>
      <V style={[s.box, plain && s.plain]}>
        <Icon name={icon} color={plain ? c.ink2 : c.priInk} />
      </V>
      <V style={s.grow}>
        <T style={s.name}>{title}</T>
        {detail ? <T style={s.sub}>{detail}</T> : null}
      </V>
      <Icon name="chevron" color={c.mut} size={18} />
    </Press>
  );
}

const useStyles = makeStyles((c) => ({
  section: { fontFamily: 'Manrope_800ExtraBold', fontSize: 12, color: c.mut, letterSpacing: 0.7, textTransform: 'uppercase', marginBottom: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, borderBottomWidth: 1, borderBottomColor: c.ln },
  box: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, alignItems: 'center', justifyContent: 'center' },
  plain: { backgroundColor: c.sf2 },
  grow: { flex: 1 },
  name: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
}));
