import { useCallback, useState } from 'react';
import { leaderboard, Rank } from '../../api/library';
import { makeStyles } from '../../theme';
import { Button, Chips, Note, Page } from '../../ui/form';
import { go } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

/** The top three on steps: second, first, third. */
function Podium({ top }: { top: Rank[] }) {
  const s = useStyles();
  return (
    <V style={s.podium}>
      {[1, 0, 2].map((i) => {
        const r = top[i];
        return (
          <V key={i} style={s.stand} accessible accessibilityLabel={`Rank ${r.rank}, ${r.is_me ? 'you' : r.name}, ${r.xp} XP`}>
            <V style={[s.medal, i === 0 && s.gold, r.is_me && s.medalMine]}>
              <T style={s.initial}>{r.name.trim().charAt(0).toUpperCase() || '?'}</T>
            </V>
            <T style={s.name} numberOfLines={1}>{r.is_me ? 'You' : r.name}</T>
            <T style={s.xp}>{`${r.xp} XP`}</T>
            <V style={[s.step, i === 0 ? s.first : i === 1 ? s.second : s.third]}>
              <T style={s.rank}>{`#${r.rank}`}</T>
            </V>
          </V>
        );
      })}
    </V>
  );
}

export default function LeaderboardScreen() {
  const s = useStyles();
  const [scope, setScope] = useState<'national' | 'state'>('national');
  const [exam, setExam] = useState<string | null>(null);
  const [size, setSize] = useState(25);
  const load = useCallback(() => leaderboard(scope, exam, size), [scope, exam, size]);
  const { data, error, reload } = useLoad(load);

  const row = (r: Rank, key: string, label: string) => (
    <V key={key} style={[s.row, r.is_me && s.mine]}>
      <V style={s.place}>
        <T style={s.rank}>{`#${r.rank}`}</T>
        {r.rank_change ? <T style={r.rank_change > 0 ? s.up : s.down}>{`${r.rank_change > 0 ? '▲' : '▼'}${Math.abs(r.rank_change)}`}</T> : null}
      </V>
      <V style={s.grow}>
        <T style={s.name} numberOfLines={1}>{label}</T>
        <Note>{[r.state, `${r.correct_answers} correct`].filter(Boolean).join(' · ')}</Note>
      </V>
      <T style={s.xp}>{`${r.xp} XP`}</T>
    </V>
  );

  return (
    <Page title="Leaderboard" from="more">
      <Chips options={[['national', 'National'], ['state', data?.state ?? 'My state']]} value={scope} onChange={setScope} />
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {data.exams.some((e) => e !== data.exam) ? <Chips label="Exam" options={data.exams.map((e) => [e, e] as const)} value={data.exam} onChange={setExam} /> : null}
          {data.profile_incomplete.state || data.profile_incomplete.username ? (
            <>
              <Note>
                {data.profile_incomplete.state ? 'Set your state to see your state ranking.' : 'Pick a username to choose how you appear.'}
              </Note>
              <Button label="Edit profile" quiet onPress={go('profile-edit')} />
            </>
          ) : null}
          {/* Pinned on top only when your own row isn't in the list below */}
          {data.me ? data.rows.some((r) => r.is_me) ? null : row(data.me, 'me', `You · ${data.me.name}`) : <Note>Answer a question correctly to join this leaderboard. It updates once a day.</Note>}
          {data.rows.length >= 3 ? <Podium top={data.rows.slice(0, 3)} /> : null}
          {data.rows.map((r, i) => (i < 3 && data.rows.length >= 3 ? null : row(r, `${r.rank}-${i}`, r.is_me ? `You · ${r.name}` : r.name)))}
          {!data.rows.length ? <Note>{scope === 'state' && !data.state ? 'No state set yet.' : 'Nobody is ranked here yet.'}</Note> : null}
          {data.rows.length < data.total && size < 100 ? <Button label="Show more" quiet onPress={() => setSize(size + 25)} /> : null}
          {data.snapshot_date ? <Note>{`${data.exam ?? ''} · as of ${data.snapshot_date} · updates once a day`}</Note> : null}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  grow: { flex: 1 },
  podium: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, paddingTop: 8 },
  stand: { flex: 1, alignItems: 'center', gap: 3 },
  medal: { width: 48, height: 48, borderRadius: 24, backgroundColor: c.mist, alignItems: 'center', justifyContent: 'center' },
  gold: { width: 60, height: 60, borderRadius: 30, backgroundColor: c.ambT, borderWidth: 2, borderColor: c.amb },
  medalMine: { borderWidth: 2, borderColor: c.pri },
  initial: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  step: { alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  first: { height: 72, backgroundColor: c.sun },
  second: { height: 52, backgroundColor: c.stair },
  third: { height: 38, backgroundColor: c.stair },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf },
  mine: { borderColor: c.pri, backgroundColor: c.mist },
  place: { width: 48 },
  rank: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  up: { fontFamily: 'Manrope_700Bold', fontSize: 11, color: c.okInk },
  down: { fontFamily: 'Manrope_700Bold', fontSize: 11, color: c.badInk },
  name: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  xp: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
}));
