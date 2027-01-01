import { router } from 'expo-router';
import { useState } from 'react';
import { about, Challenge, isClosed, listChallenges } from '../../api/challenges';
import { Segment } from '../../ui/choices';
import { Button, Note, Page } from '../../ui/form';
import { ListRow } from '../../ui/list';
import { go } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function ChallengesScreen() {
  const { data, error, reload } = useLoad(listChallenges);
  const [tab, setTab] = useState<'open' | 'invites' | 'past'>('open');
  const past = data?.filter((c) => c.has_attempted || isClosed(c)) ?? [];
  const live = data?.filter((c) => !c.has_attempted && !isClosed(c)) ?? [];
  const invites = live.filter((c) => c.relation === 'INVITED' && !c.has_in_progress);
  const open = live.filter((c) => !invites.includes(c));
  const shown = { open, invites, past }[tab];

  const status = (c: Challenge) =>
    c.has_attempted ? `You scored ${c.my_best_score ?? 0}/${c.question_count}` : isClosed(c) ? 'Closed' : c.has_in_progress ? 'In progress' : c.relation === 'CREATED' ? 'Yours' : `From ${c.creator_name ?? 'a friend'}`;

  return (
    <Page title="Challenges" from="more" footer={<Button label="Create a challenge" onPress={go('challenge-create')} />}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Segment
            items={[{ label: 'Open', value: 'open' as const }, { label: invites.length ? `Invites · ${invites.length}` : 'Invites', value: 'invites' as const }, { label: 'Past', value: 'past' as const }]}
            value={tab}
            onChange={setTab}
          />
          {shown.map((c) => (
            <ListRow
              key={c.id}
              icon="challenges"
              warm
              title={c.title}
              meta={`${status(c)} · ${about(c)}`}
              chevron
              onPress={() => router.push({ pathname: c.has_attempted || isClosed(c) ? '/challenge-result' : '/challenge-landing', params: { id: c.id } })}
            />
          ))}
          {!shown.length ? (
            <Note>{{ open: 'No open challenges. Make one and share it with friends.', invites: 'No invitations waiting.', past: 'Finished challenges will show here.' }[tab]}</Note>
          ) : null}
        </>
      )}
    </Page>
  );
}
