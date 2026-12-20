import { router, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { about, getChallenge, isClosed, standings } from '../../api/challenges';
import { Button, Heading, Note, Page, Row } from '../../ui/form';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

const time = (seconds: number) => `${Math.floor(seconds / 60)}m ${Math.round(seconds % 60)}s`;

export default function ChallengeResultScreen() {
  const { id = '' } = useLocalSearchParams<{ id?: string }>();
  const load = useCallback(async () => ({ challenge: await getChallenge(id), board: await standings(id) }), [id]);
  const { data, error, reload } = useLoad(load);
  const place = data?.board.findIndex((e) => e.is_current_user) ?? -1;

  return (
    <Page
      title="Results"
      from="challenges"
      footer={data && !isClosed(data.challenge) ? <Button label="Invite friends" onPress={() => router.push({ pathname: '/challenge-share', params: { id } })} /> : null}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Heading>{data.challenge.title}</Heading>
          <Note>{about(data.challenge)}</Note>
          {place >= 0 ? <Note tone="ok">{`You scored ${data.board[place].total_correct}/${data.challenge.question_count} and placed #${place + 1} of ${data.board.length}.`}</Note> : null}
          {data.board.map((e, i) => (
            <Row
              key={e.user_id}
              title={`#${i + 1} ${e.is_current_user ? 'You' : e.user_name}`}
              detail={`${e.total_correct}/${data.challenge.question_count} correct · ${time(e.time_spent_seconds)}`}
            />
          ))}
          {!data.board.length ? <Note>Nobody has finished it yet.</Note> : null}
        </>
      )}
    </Page>
  );
}
