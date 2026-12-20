import { router, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { about, challengePreview, getChallenge, isClosed } from '../../api/challenges';
import { Button, Heading, Note, Page } from '../../ui/form';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function ChallengeLandingScreen() {
  const { id, token } = useLocalSearchParams<{ id?: string; token?: string }>();
  const load = useCallback(async () => getChallenge(id ?? String((await challengePreview(token ?? '')).id)), [id, token]);
  const { data, error, reload } = useLoad(load);
  const closed = !!data && isClosed(data);

  return (
    <Page
      title="Challenge"
      from="challenges"
      footer={
        data ? (
          <>
            {data.has_attempted || closed ? (
              <Button label="See results" onPress={() => router.replace({ pathname: '/challenge-result', params: { id: data.id } })} />
            ) : (
              <Button label={data.has_in_progress ? 'Resume' : 'Start challenge'} onPress={() => router.push({ pathname: '/challenge-attempt', params: { id: data.id } })} />
            )}
            {!closed ? <Button label="Invite friends" quiet onPress={() => router.push({ pathname: '/challenge-share', params: { id: data.id } })} /> : null}
          </>
        ) : null
      }>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Heading>{data.title}</Heading>
          <Note>{`${data.relation === 'CREATED' ? 'Your challenge' : `From ${data.creator_name ?? 'a friend'}`} · ${data.attempt_count} taken`}</Note>
          <Note>{about(data)}</Note>
          <Note>{closed ? 'This challenge has closed.' : 'You get one attempt. The clock starts when you do.'}</Note>
        </>
      )}
    </Page>
  );
}
