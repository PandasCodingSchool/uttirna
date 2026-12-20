import { makeStyles } from '../theme';
import { T, V } from './primitives';

const plain = (line: string) => line.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/`/g, '');

/** Bold runs inside a line; other emphasis marks are dropped. */
function Inline({ text }: { text: string }) {
  const s = useStyles();
  return (
    <>
      {plain(text)
        .split(/\*\*(.+?)\*\*/g)
        .map((part, i) => (i % 2 ? <T key={i} style={s.bold}>{part}</T> : part.replace(/(^|\s)[*_](?=\S)|(?<=\S)[*_](?=\s|[.,;:]|$)/g, '$1')))}
    </>
  );
}

/** Enough markdown for articles: headings, lists, bold, and tables shown row by row. */
export function Markdown({ children }: { children: string }) {
  const s = useStyles();
  return (
    <V style={s.wrap}>
      {children.split('\n').map((raw, i) => {
        const line = raw.trim();
        // Blank lines, rules and the dashes under a table's header say nothing by themselves
        if (!line || /^[-|:\s]+$/.test(line)) return null;
        const heading = line.match(/^#{1,6}\s+(.*)/);
        if (heading) return <T key={i} style={s.heading}>{plain(heading[1]).replace(/\*/g, '')}</T>;
        const item = line.match(/^(?:[-*+]|(\d+\.))\s+(.*)/);
        if (item) {
          return (
            <V key={i} style={s.item}>
              <T style={s.mark}>{item[1] ?? '•'}</T>
              <T style={[s.text, s.grow]}><Inline text={item[2]} /></T>
            </V>
          );
        }
        const body = line.startsWith('|') ? line.split('|').map((x) => x.trim()).filter(Boolean).join(' · ') : line.replace(/^>\s*/, '');
        return <T key={i} style={s.text}><Inline text={body} /></T>;
      })}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  wrap: { gap: 10 },
  grow: { flex: 1 },
  heading: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink, marginTop: 8 },
  text: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, lineHeight: 26 },
  bold: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  item: { flexDirection: 'row', gap: 8 },
  mark: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.mut, lineHeight: 26, minWidth: 14 },
}));
