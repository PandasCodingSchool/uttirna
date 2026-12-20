import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Share } from 'react-native';
import { about, getChallenge, invite, listInvitees } from '../../api/challenges';
import { WEB_URL } from '../../api/config';
import { Button, Heading, Input, Note, Page, Row } from '../../ui/form';
import { useLoad } from '../../ui/planner';
import { Notice } from '../../ui/state';

export default function ChallengeShareScreen() {
  const { id = '' } = useLocalSearchParams<{ id?: string }>();
  const load = useCallback(async () => {
    const challenge = await getChallenge(id);
    // Only the creator may see who is invited
    return { challenge, invited: challenge.relation === 'CREATED' ? await listInvitees(id) : null };
  }, [id]);
  const { data, error, reload } = useLoad(load);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ text: string; tone: 'ok' | 'bad' } | null>(null);
  const [busy, setBusy] = useState(false);
  const link = data ? `${WEB_URL}/challenge/${data.challenge.share_token}` : '';

  const send = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const sent = await invite(id, email.trim());
      setStatus({ text: `Invited ${sent.name}.`, tone: 'ok' });
      setEmail('');
      await reload();
    } catch (e) {
      setStatus({ text: e instanceof Error ? e.message : 'Couldn’t send the invite.', tone: 'bad' });
    }
    setBusy(false);
  };

  return (
    <Page
      title="Invite friends"
      from="challenges"
      footer={data && !data.challenge.has_attempted ? <Button label="Take it now" onPress={() => router.replace({ pathname: '/challenge-landing', params: { id } })} /> : null}>
      {!data ? (
        <Notice message={error?.message} action="Try again" onPress={reload} />
      ) : (
        <>
          <Heading>{data.challenge.title}</Heading>
          <Note>{about(data.challenge)}</Note>
          <Note>{data.challenge.visibility === 'PUBLIC' ? 'Anyone with this link can take it:' : 'Only people you invite can open this link:'}</Note>
          <Input label="Link" value={link} editable={false} selectTextOnFocus />
          <Button label="Share link" quiet onPress={() => Share.share({ message: `Take my Uttirna challenge: ${link}` }).catch(() => setStatus({ text: 'Copy the link above to share it.', tone: 'bad' }))} />
          {data.invited ? (
            <>
              <Input label="Invite by email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholder="friend@example.com" />
              <Button label="Send invite" disabled={busy || !email.includes('@')} onPress={send} />
              {data.invited.map((p) => <Row key={p.user_id} title={p.name} detail={p.has_attempted ? `Scored ${p.score ?? 0}` : 'Not taken yet'} />)}
            </>
          ) : null}
          {status ? <Note tone={status.tone}>{status.text}</Note> : null}
        </>
      )}
    </Page>
  );
}
