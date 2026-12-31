import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { FeedbackCategory, Screenshot, sendFeedback } from '../../api/account';
import { makeStyles } from '../../theme';
import { Button, Chips, Input, Note, Page } from '../../ui/form';
import { back } from '../../ui/nav';
import { Press, T, V } from '../../ui/primitives';

export default function FeedbackScreen() {
  const s = useStyles();
  const [shot, setShot] = useState<Screenshot | null>(null);
  const [category, setCategory] = useState<FeedbackCategory>('BUG');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);

  const attach = async () => {
    setError(null);
    try {
      const picked = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
      if (picked.canceled) return;
      const [image] = picked.assets;
      setShot({ uri: image.uri, name: image.fileName ?? 'screenshot.jpg' });
    } catch {
      setError('Couldn’t open your photos.');
    }
  };

  const send = async () => {
    setState('sending');
    setError(null);
    try {
      await sendFeedback(category, message.trim(), shot);
      setState('sent');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t send your feedback.');
      setState('idle');
    }
  };

  if (state === 'sent') {
    return (
      <Page title="Send feedback" from="settings" footer={<Button label="Done" onPress={back('settings')} />}>
        <Note tone="ok">Thanks. Your feedback has reached us.</Note>
      </Page>
    );
  }
  return (
    <Page
      title="Send feedback"
      from="settings"
      footer={
        <>
          {error ? <Note tone="bad">{error}</Note> : null}
          <Button label={state === 'sending' ? 'Sending…' : 'Send'} disabled={state === 'sending' || message.trim().length < 5} onPress={send} />
        </>
      }
    >
      <Chips<FeedbackCategory>
        label="What’s it about?"
        options={[['BUG', 'Something is broken'], ['CONTENT', 'Question or content'], ['IDEA', 'Suggestion'], ['OTHER', 'Other']]}
        value={category}
        onChange={setCategory}
      />
      <Input label="Tell us more" value={message} onChangeText={setMessage} multiline maxLength={4000} textAlignVertical="top" autoCorrect />
      <V style={s.attach}>
        <V style={s.grow}>
          <T style={s.label}>Attach a screenshot</T>
          {shot ? <T style={s.file} numberOfLines={1}>{shot.name}</T> : null}
        </V>
        <Press style={s.add} onPress={shot ? () => setShot(null) : attach}>
          <T style={s.label}>{shot ? 'Remove' : 'Add'}</T>
        </Press>
      </V>
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  attach: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  grow: { flex: 1 },
  label: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  file: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  add: { minHeight: 40, paddingHorizontal: 18, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
}));
