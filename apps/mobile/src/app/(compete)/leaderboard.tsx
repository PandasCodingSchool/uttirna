import { useCallback, useState } from 'react';
import { leaderboard, Rank } from '../../api/library';
import { makeStyles } from '../../theme';
import { Button, Chips, Note, Page } from '../../ui/form';
import { go } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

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
          {data.rows.map((r, i) => row(r, `${r.rank}-${i}`, r.is_me ? `You · ${r.name}` : r.name))}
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
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf },
  mine: { borderColor: c.pri, backgroundColor: c.mist },
  place: { width: 48 },
  rank: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  up: { fontFamily: 'Manrope_700Bold', fontSize: 11, color: c.okInk },
  down: { fontFamily: 'Manrope_700Bold', fontSize: 11, color: c.badInk },
  name: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  xp: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
}));
