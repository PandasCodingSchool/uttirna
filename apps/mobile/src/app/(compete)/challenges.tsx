import { router } from 'expo-router';
import { about, Challenge, isClosed, listChallenges } from '../../api/challenges';
import { Button, Heading, Note, Page, Row } from '../../ui/form';
import { go } from '../../ui/nav';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function ChallengesScreen() {
  const { data, error, reload } = useLoad(listChallenges);
  const open = data?.filter((c) => !c.has_attempted && !isClosed(c)) ?? [];
  const done = data?.filter((c) => c.has_attempted || isClosed(c)) ?? [];

  const row = (c: Challenge, detail: string) => (
    <Row
      key={c.id}
      title={c.title}
      detail={`${detail}\n${about(c)}`}
      onPress={() => router.push({ pathname: c.has_attempted || isClosed(c) ? '/challenge-result' : '/challenge-landing', params: { id: c.id } })}
    />
  );

  return (
    <Page title="Challenges" from="more" footer={<Button label="New challenge" onPress={go('challenge-create')} />}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          {!data.length ? <Note>No challenges yet. Make one and share it with friends.</Note> : null}
          {open.length ? <Heading>To take</Heading> : null}
          {open.map((c) => row(c, c.has_in_progress ? 'In progress' : c.relation === 'CREATED' ? 'Yours' : `From ${c.creator_name ?? 'a friend'}`))}
          {done.length ? <Heading>Finished</Heading> : null}
          {done.map((c) => row(c, c.has_attempted ? `You scored ${c.my_best_score ?? 0}/${c.question_count}` : 'Closed'))}
        </>
      )}
    </Page>
  );
}
