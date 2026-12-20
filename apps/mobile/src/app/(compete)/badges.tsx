import { useCallback } from 'react';
import { fetchMe } from '../../api/auth';
import { Badge, listBadges } from '../../api/pro';
import { makeStyles } from '../../theme';
import { Heading, Note, Page } from '../../ui/form';
import { Bar, useLoad } from '../../ui/planner';
import { T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

export default function BadgesScreen() {
  const s = useStyles();
  const load = useCallback(async () => {
    const [badges, me] = await Promise.all([listBadges(), fetchMe()]);
    return { ...badges, me };
  }, []);
  const { data, error, reload } = useLoad(load);

  const card = (b: Badge, earned: boolean) => (
    <V key={b.id} style={[s.card, earned && s.earned]}>
      <T style={s.name}>{`${earned ? '✓ ' : ''}${b.name}`}</T>
      {b.description ? <Note>{b.description}</Note> : null}
      {!earned && b.milestone?.threshold ? (
        <Bar label={b.milestone.criteria_label} done={b.milestone.progress} total={b.milestone.threshold} />
      ) : null}
      {earned && b.unlocked_at ? <Note tone="ok">{`Unlocked ${new Date(b.unlocked_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`}</Note> : null}
    </V>
  );

  return (
    <Page title="Milestones" from="more">
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <V style={s.tiles}>
            {[
              [String(data.me.current_streak ?? 0), 'day streak'],
              [String(data.me.total_xp ?? 0), `XP · level ${data.me.level ?? 1}`],
              [String(data.unlocked.length), `of ${data.unlocked.length + data.locked.length} badges`],
            ].map(([big, small]) => (
              <V key={small} style={s.tile}>
                <T style={s.big}>{big}</T>
                <Note>{small}</Note>
              </V>
            ))}
          </V>
          {data.unlocked.length ? <Heading>Earned</Heading> : null}
          {data.unlocked.map((b) => card(b, true))}
          {data.locked.length ? <Heading>To earn</Heading> : null}
          {data.locked.map((b) => card(b, false))}
          {!data.unlocked.length && !data.locked.length ? <Note>No badges have been set up yet.</Note> : null}
        </>
      )}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  tiles: { flexDirection: 'row', gap: 8 },
  tile: { flex: 1, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, padding: 12 },
  big: { fontFamily: 'Manrope_800ExtraBold', fontSize: 20, color: c.ink },
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 14, gap: 4 },
  earned: { borderColor: c.pri, backgroundColor: c.mist },
  name: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
}));
