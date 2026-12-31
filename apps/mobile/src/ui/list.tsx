import { ReactNode } from 'react';
import { makeStyles, useTheme } from '../theme';
import { Icon, IconName } from './menu';
import { Press, T, V } from './primitives';

/** A divided list row: optional icon tile or tag, a title, a line of detail, and anything that opens under it. */
export function ListRow({ icon, warm, tag, title, lines, meta, bold = true, dot, chevron, onPress, children }: {
  icon?: IconName;
  warm?: boolean;
  tag?: string | null;
  title: string;
  lines?: number;
  meta?: string;
  bold?: boolean;
  dot?: boolean;
  chevron?: boolean;
  onPress: () => void;
  children?: ReactNode;
}) {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <V style={s.item}>
      <Press style={s.row} onPress={onPress} accessibilityLabel={title}>
        {icon ? (
          <V style={[s.box, warm && s.warm]}>
            <Icon name={icon} color={warm ? c.ambInk : c.priInk} />
          </V>
        ) : null}
        <V style={s.grow}>
          {tag ? <T style={s.tag}>{tag}</T> : null}
          <T style={bold ? s.title : s.plain} numberOfLines={lines}>{title}</T>
          {meta ? <T style={s.meta}>{meta}</T> : null}
        </V>
        {dot ? <V style={s.dot} accessibilityLabel="Unread" /> : null}
        {chevron ? <Icon name="chevron" color={c.mut} size={18} /> : null}
      </Press>
      {children}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  item: { borderBottomWidth: 1, borderBottomColor: c.ln, paddingBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 },
  box: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, alignItems: 'center', justifyContent: 'center' },
  warm: { backgroundColor: c.ambT },
  grow: { flex: 1, gap: 2 },
  tag: { alignSelf: 'flex-start', fontFamily: 'Manrope_800ExtraBold', fontSize: 11, color: c.priInk, backgroundColor: c.mist, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2, overflow: 'hidden' },
  title: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink, lineHeight: 21 },
  plain: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, lineHeight: 21 },
  meta: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: c.amb },
}));
