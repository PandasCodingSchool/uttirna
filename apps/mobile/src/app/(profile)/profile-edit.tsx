import { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { ProfileChanges, STATES, updateProfile, usernameAvailable } from '../../api/account';
import { fetchExamTypes } from '../../api/auth';
import { useAuth } from '../../auth/AuthProvider';
import { Button, Chips, Input, Note, Page, Row } from '../../ui/form';
import { back, go } from '../../ui/nav';
import { makeStyles } from '../../theme';
import { Avatar, AVATARS } from '../../ui/avatar';
import { Press, T, V } from '../../ui/primitives';

const year = new Date().getFullYear();
const YEARS = [0, 1, 2, 3].map((n) => [String(year + n), String(year + n)] as const);

export default function ProfileEditScreen() {
  const s = useStyles();
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    full_name: user?.full_name ?? '',
    username: user?.username ?? '',
    state: user?.state ?? '',
    target_exam: user?.target_exam ?? '',
    target_year: user?.target_year ?? '',
    preferred_language: user?.preferred_language ?? 'en',
    leaderboard_display: user?.leaderboard_display ?? 'USERNAME',
    profile_image: user?.profile_image ?? '',
    phone: user?.phone ?? '',
    bio: user?.bio ?? '',
  });
  const [exams, setExams] = useState<string[]>([]);
  const [pickingState, setPickingState] = useState(false);
  const [name, setName] = useState<{ for: string; available: boolean; reason?: string | null } | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  useEffect(() => {
    fetchExamTypes().then((list) => setExams(list.map((e) => e.name)), () => {});
  }, []);

  const username = form.username.trim().toLowerCase();
  const newName = username !== (user?.username ?? '') ? username : '';
  useEffect(() => {
    if (!newName) return;
    // Wait for a pause in typing before asking.
    const timer = setTimeout(() => {
      usernameAvailable(newName).then((r) => setName({ for: newName, ...r }), () => {});
    }, 400);
    return () => clearTimeout(timer);
  }, [newName]);
  const checked = name?.for === newName ? name : null;

  const save = async () => {
    setSaving(true);
    setError(null);
    // Only send what changed: a student's empty fields must not overwrite stored ones.
    const changes: ProfileChanges = {};
    if (form.full_name.trim() && form.full_name.trim() !== user?.full_name) changes.full_name = form.full_name.trim();
    if (newName) changes.username = newName;
    if (form.state !== (user?.state ?? '')) changes.state = form.state;
    if (form.target_exam.trim() && form.target_exam !== user?.target_exam) changes.target_exam = form.target_exam.trim();
    if (form.target_year && form.target_year !== user?.target_year) changes.target_year = form.target_year;
    if (form.preferred_language !== user?.preferred_language) changes.preferred_language = form.preferred_language;
    if (form.leaderboard_display !== user?.leaderboard_display) changes.leaderboard_display = form.leaderboard_display;
    if (form.profile_image !== (user?.profile_image ?? '')) changes.profile_image = form.profile_image;
    if (form.phone.trim() !== (user?.phone ?? '')) changes.phone = form.phone.trim();
    if (form.bio.trim() !== (user?.bio ?? '')) changes.bio = form.bio.trim();
    try {
      if (Object.keys(changes).length) {
        await updateProfile(changes);
        await refreshUser();
      }
      back('more')();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Couldn’t save your profile.');
      setSaving(false);
    }
  };

  return (
    <Page
      title="Profile"
      from="more"
      footer={
        <>
          {error ? <Note tone="bad">{error}</Note> : null}
          <Button label={saving ? 'Saving…' : 'Save'} disabled={saving || checked?.available === false} onPress={save} />
        </>
      }
    >
      <V style={s.me}>
        <Avatar image={form.profile_image} name={form.full_name} size={64} />
        <V style={s.grow}>
          <T style={s.name}>{user?.full_name}</T>
          <T style={s.sub}>{user?.email}</T>
        </V>
      </V>
      <T style={s.label}>Avatar</T>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.avatars}>
        {['', ...AVATARS.map((a) => `avatar:${a.id}`)].map((value) => (
          <Press
            key={value || 'initials'}
            style={[s.pick, form.profile_image === value && s.pickOn]}
            onPress={() => set({ profile_image: value })}
            accessibilityLabel={value ? `${value.slice(7)} avatar` : 'Initials'}
            accessibilityState={{ selected: form.profile_image === value }}
          >
            <Avatar image={value} name={form.full_name} size={48} />
          </Press>
        ))}
      </ScrollView>
      <Input label="Full name" value={form.full_name} onChangeText={(full_name) => set({ full_name })} autoCapitalize="words" />
      <Input label="Username" value={form.username} onChangeText={(v) => set({ username: v })} autoCapitalize="none" placeholder="Shown on leaderboards" />
      {checked ? <Note tone={checked.available ? 'ok' : 'bad'}>{checked.available ? 'Available' : checked.reason}</Note> : null}
      <Row title="State" detail={form.state || 'Choose for the state leaderboard'} onPress={() => setPickingState((v) => !v)} />
      {pickingState ? (
        <Chips
          options={STATES.map((st) => [st, st] as const)}
          value={form.state}
          onChange={(state) => {
            set({ state });
            setPickingState(false);
          }}
        />
      ) : null}
      <Input label="Email address" value={user?.email ?? ''} editable={false} />
      <Input label="Phone number (optional)" value={form.phone} onChangeText={(phone) => set({ phone })} keyboardType="phone-pad" maxLength={20} />
      <Input label="Your goal or motto (optional)" value={form.bio} onChangeText={(bio) => set({ bio })} maxLength={120} />
      {exams.length ? (
        <Chips label="Target exam" options={[...new Set([user?.target_exam, ...exams].filter((e): e is string => !!e))].map((e) => [e, e] as const)} value={form.target_exam} onChange={(target_exam) => set({ target_exam })} />
      ) : (
        <Input label="Target exam" value={form.target_exam} onChangeText={(target_exam) => set({ target_exam })} placeholder="e.g. UPSC CSE" />
      )}
      <Chips label="Target year" options={YEARS} value={form.target_year} onChange={(target_year) => set({ target_year })} />
      <Chips
        label="Second language"
        options={[['en', 'English only'], ['hi', 'हिंदी'], ['mr', 'मराठी']]}
        value={form.preferred_language}
        onChange={(preferred_language) => set({ preferred_language })}
      />
      <Chips
        label="On leaderboards, show"
        options={[['USERNAME', 'Username'], ['NAME', 'Full name']]}
        value={form.leaderboard_display}
        onChange={(leaderboard_display) => set({ leaderboard_display })}
      />
      <Row title="Rate yourself by subject" detail="Helps us put weak topics first" onPress={go('self-rating')} />
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  me: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  grow: { flex: 1 },
  name: { fontFamily: 'Manrope_800ExtraBold', fontSize: 17, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  label: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  avatars: { gap: 8 },
  pick: { padding: 3, borderRadius: 30, borderWidth: 2, borderColor: 'transparent' },
  pickOn: { borderColor: c.pri },
}));
