import { useState } from 'react';
import { FeedbackCategory, sendFeedback } from '../../api/account';
import { Button, Chips, Input, Note, Page } from '../../ui/form';
import { back } from '../../ui/nav';

export default function FeedbackScreen() {
  const [category, setCategory] = useState<FeedbackCategory>('BUG');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);

  const send = async () => {
    setState('sending');
    setError(null);
    try {
      await sendFeedback(category, message.trim());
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
    </Page>
  );
}
