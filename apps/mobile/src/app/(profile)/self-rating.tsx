import { useEffect, useState } from 'react';
import { subjectNames, updateProfile } from '../../api/account';
import { useAuth } from '../../auth/AuthProvider';
import { Button, Chips, Note, Page } from '../../ui/form';
import { back } from '../../ui/nav';

const SCALE = [1, 2, 3, 4, 5].map((n) => [n, String(n)] as const);

export default function SelfRatingScreen() {
  const { user, refreshUser } = useAuth();
  const [subjects, setSubjects] = useState<string[] | null>(null);
  const [ratings, setRatings] = useState<Record<string, number>>(user?.subject_proficiency ?? {});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    subjectNames().then(setSubjects, (e) => setError(e instanceof Error ? e.message : 'Couldn’t load subjects.'));
  }, []);

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      // The server replaces the whole set, so send every rating.
      await updateProfile({ subject_proficiency: ratings });
      await refreshUser();
      back('profile-edit')();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t save your ratings.');
      setSaving(false);
    }
  };

  return (
    <Page
      title="Rate yourself"
      from="profile-edit"
      footer={
        <>
          {error ? <Note tone="bad">{error}</Note> : null}
          <Button label={saving ? 'Saving…' : 'Save ratings'} disabled={saving || !subjects?.length} onPress={save} />
        </>
      }
    >
      <Note>1 = just starting · 5 = confident</Note>
      {subjects && !subjects.length ? <Note>No subjects have been added yet.</Note> : null}
      {subjects?.map((name) => (
        <Chips key={name} equal label={name} options={SCALE} value={ratings[name]} onChange={(n) => setRatings((r) => ({ ...r, [name]: n }))} />
      ))}
    </Page>
  );
}
