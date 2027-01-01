import { router } from 'expo-router';
import { useState } from 'react';
import { changePassword } from '../../api/account';
import { useAuth } from '../../auth/AuthProvider';
import { Button, Heading, Input, Note, Page, Row } from '../../ui/form';

export default function SecurityScreen() {
  const { user, signOut } = useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);

  const save = async () => {
    if (!user) return;
    setSaving(true);
    setResult(null);
    try {
      await changePassword(user.email, current, next);
      setCurrent('');
      setNext('');
      setResult({ ok: true, text: 'Password updated. Other devices have been signed out.' });
    } catch (e) {
      setResult({ ok: false, text: e instanceof Error ? e.message : 'Couldn’t update your password.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Page title="Security" from="settings">
      <Row title="Signed in as" detail={user?.email} />
      <Heading>Where you’re signed in</Heading>
      <Row title="This phone" detail="Your account stays signed in on one device at a time" />
      <Button label="Sign out" quiet onPress={() => signOut().finally(() => router.replace('/entry-welcome'))} />
      <Heading>Change password</Heading>
      <Note>If you only use Google sign-in, there is no password to change here.</Note>
      <Input label="Current password" value={current} onChangeText={setCurrent} secureTextEntry autoCapitalize="none" />
      <Input label="New password" value={next} onChangeText={setNext} secureTextEntry autoCapitalize="none" />
      <Note>At least 8 characters.</Note>
      {result ? <Note tone={result.ok ? 'ok' : 'bad'}>{result.text}</Note> : null}
      <Button label={saving ? 'Updating…' : 'Update password'} disabled={saving || !current || next.length < 8} onPress={save} />
    </Page>
  );
}
