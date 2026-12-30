import { useEffect, useMemo, useRef, useState } from 'react';
import { useUser } from '@clerk/react';
import { Check, Lock, Upload } from 'lucide-react';
import { updateUserProfile } from '../../../services/authService';
import { checkUsername, fetchLeaderboard } from '../../../services/leaderboardService';
import { fetchActiveExamTypes } from '../../../services/examTypeService';
import { fetchSubjectNames } from '../../../services/challengeService';
import { SUPPORTED_LANGUAGES } from '../../../constants/languages';
import { INDIAN_STATES } from '../../../constants/indianStates';
import { FALLBACK_SUBJECTS, PROFICIENCY_LABELS, TARGET_YEAR_OPTIONS, WEEKLY_HOURS_OPTIONS } from '../../../constants/onboarding';
import { UserAvatar } from '../../common/UserAvatar';
import { AVATAR_PREFIX, PRESET_AVATARS } from '../../common/presetAvatars';
import { dedupeSubjectNames } from '../SubjectRatingEditor';

type Target = { exam: string; year: string };

const MAX_BACKUPS = 3;
const MOTTO_MAX = 120;
const MOTTO_IDEAS = ['One more step today', 'Steady every day', 'Accuracy over speed'];

/** Everything on this screen that is saved together by the "Save changes" bar. */
function formFrom(u: any) {
  return {
    full_name: u.full_name || '',
    profile_image: u.profile_image || '',
    username: u.username || '',
    phone: u.phone || '',
    state: u.state || '',
    leaderboard_display: (u.leaderboard_display === 'NAME' ? 'NAME' : 'USERNAME') as 'NAME' | 'USERNAME',
    preferred_language: u.preferred_language || 'en',
    bio: u.bio || '',
    target_exam: u.target_exam || '',
    target_year: u.target_year || '',
    weekly_hours: u.weekly_hours || '',
    extra_targets: (u.extra_targets || []) as Target[],
    subject_proficiency: (u.subject_proficiency || {}) as Record<string, number>,
  };
}
type Form = ReturnType<typeof formFrom>;

/** Uploaded photos are cropped square and shrunk in the browser, so only a few KB are stored. */
async function toAvatarDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 192;
  canvas.getContext('2d')!.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 192, 192);
  return canvas.toDataURL('image/jpeg', 0.85);
}

export function ProfileSettings({ user, onSaved }: { user: any; onSaved: (u: any) => void }) {
  const { user: clerkUser } = useUser();
  const saved = useMemo(() => formFrom(user), [user]);
  const [edits, setEdits] = useState<Partial<Form>>({});
  const form: Form = { ...saved, ...edits };
  const changed = (Object.keys(edits) as (keyof Form)[]).filter((k) => JSON.stringify(edits[k]) !== JSON.stringify(saved[k]));
  const dirty = changed.length > 0;
  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setEdits((e) => ({ ...e, [key]: value }));
    setDone(false);
  };

  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [exams, setExams] = useState<string[]>([]);
  const [subjects, setSubjects] = useState<string[]>([]);
  const [rank, setRank] = useState<number | null>(null);
  useEffect(() => {
    fetchActiveExamTypes()
      .then((types) => setExams(types.filter((t) => t.is_active !== false).map((t) => t.name)))
      .catch(() => setExams([]));
    fetchSubjectNames()
      .then((names) => setSubjects(names.length ? names : FALLBACK_SUBJECTS))
      .catch(() => setSubjects(FALLBACK_SUBJECTS));
    fetchLeaderboard({ scope: 'national', pageSize: 1 })
      .then((r) => setRank(r.me?.rank ?? null))
      .catch(() => setRank(null));
  }, []);
  // Rated names win over other spellings of the same subject in the taxonomy.
  const subjectRows = useMemo(
    () => dedupeSubjectNames(subjects, Object.keys(saved.subject_proficiency)),
    [subjects, saved.subject_proficiency],
  );

  const username = form.username.trim().toLowerCase();
  const [usernameStatus, setUsernameStatus] = useState<{ ok: boolean; text: string } | null>(null);
  useEffect(() => {
    if (!username || username === saved.username) { setUsernameStatus(null); return; }
    setUsernameStatus({ ok: true, text: 'Checking…' });
    const timer = setTimeout(() => {
      checkUsername(username).then((r) => setUsernameStatus({ ok: r.available, text: r.available ? 'Available · shown on leaderboards' : r.reason || 'Not available' }));
    }, 400);
    return () => clearTimeout(timer);
  }, [username, saved.username]);

  const pickPhoto = async (file?: File) => {
    if (!file) return;
    try {
      set('profile_image', await toAvatarDataUrl(file));
      setError(null);
    } catch {
      setError('That file could not be read as a photo.');
    }
  };

  const save = async () => {
    setSaving(true);
    setError(null);
    const payload: Record<string, unknown> = {};
    changed.forEach((k) => { payload[k] = form[k]; });
    if (changed.includes('username')) payload.username = username;
    try {
      const fresh = await updateUserProfile(payload);
      if (changed.includes('preferred_language')) localStorage.setItem('preferred_language', form.preferred_language);
      setEdits({});
      onSaved(fresh);
      setDone(true);
    } catch (err: any) {
      setError(err?.message || 'Could not save your changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const email = clerkUser?.primaryEmailAddress?.emailAddress || user.email || '';
  const memberSince = user.created_at ? new Date(user.created_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : '';
  const summary = [
    user.username && `@${user.username}`,
    [saved.target_exam, saved.target_year].filter(Boolean).join(' '),
    saved.state,
    memberSince && `member since ${memberSince}`,
  ].filter(Boolean).join(' · ');
  const publicName = form.leaderboard_display === 'NAME' ? form.full_name : username || 'your username';
  const examOptions = (current: string) => (current && !exams.includes(current) ? [current, ...exams] : exams);
  const yearOptions = (current: string) => (current && !TARGET_YEAR_OPTIONS.includes(current) ? [current, ...TARGET_YEAR_OPTIONS] : TARGET_YEAR_OPTIONS);
  const unusedExam = exams.find((e) => e !== form.target_exam && !form.extra_targets.some((t) => t.exam === e));

  const setBackup = (i: number, patch: Partial<Target>) =>
    set('extra_targets', form.extra_targets.map((t, j) => (j === i ? { ...t, ...patch } : t)));
  const makeMain = (i: number) => {
    const next = form.extra_targets[i];
    const rest = form.extra_targets.filter((_, j) => j !== i);
    if (form.target_exam && form.target_year) rest.unshift({ exam: form.target_exam, year: form.target_year });
    setEdits((e) => ({ ...e, target_exam: next.exam, target_year: next.year, extra_targets: rest }));
    setDone(false);
  };
  const rate = (subject: string, n: number) => {
    const next = { ...form.subject_proficiency };
    if (next[subject] === n) delete next[subject];
    else next[subject] = n;
    set('subject_proficiency', next);
  };

  const avatarUser = { full_name: form.full_name, profile_image: form.profile_image || clerkUser?.imageUrl };
  const isUpload = form.profile_image.startsWith('data:');

  return (
    <>
      <section className="u-card st-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
          <UserAvatar userOrImage={avatarUser} size={72} fullName={form.full_name} />
          <div style={{ flex: '1 1 220px', minWidth: 0 }}>
            <div style={{ fontSize: 22, fontWeight: 800, overflowWrap: 'anywhere' }}>{form.full_name || 'Aspirant'}</div>
            <div className="st-hint" style={{ fontSize: 14 }}>{summary}</div>
            {form.bio && <div className="u-badge amber" style={{ marginTop: 8, whiteSpace: 'normal', fontStyle: 'italic' }}>“{form.bio}”</div>}
          </div>
          <div style={{ flex: '0 1 250px', border: '1px solid var(--border-color)', borderRadius: 14, padding: '10px 12px' }}>
            <div className="st-hint" style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>How others see you on leaderboards</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <UserAvatar userOrImage={avatarUser} size={32} fullName={publicName} />
              <strong style={{ flex: 1, minWidth: 0, fontSize: 14, overflowWrap: 'anywhere' }}>{publicName}</strong>
              {rank != null && <strong style={{ fontSize: 13 }}>#{rank.toLocaleString('en-IN')}</strong>}
            </div>
          </div>
        </div>
      </section>

      <section className="u-card st-card">
        <div className="st-head"><h2 className="st-h2">Avatar</h2><span className="st-hint">Pick one, or upload a photo</span></div>
        <div className="st-avatars" role="radiogroup" aria-label="Profile avatar">
          <button type="button" role="radio" aria-checked={!form.profile_image.startsWith(AVATAR_PREFIX) && !isUpload} aria-label="Initials or account photo" className="st-avatar"
            onClick={() => set('profile_image', clerkUser?.imageUrl || '')}>
            <UserAvatar userOrImage={{ full_name: form.full_name, profile_image: clerkUser?.imageUrl }} size={56} fullName={form.full_name} />
          </button>
          {PRESET_AVATARS.map((a) => (
            <button key={a.id} type="button" role="radio" aria-checked={form.profile_image === AVATAR_PREFIX + a.id} aria-label={a.label} className="st-avatar"
              style={{ background: a.bg }} onClick={() => set('profile_image', AVATAR_PREFIX + a.id)}>
              {a.icon}
            </button>
          ))}
          {isUpload && (
            <button type="button" role="radio" aria-checked="true" aria-label="Uploaded photo" className="st-avatar">
              <UserAvatar userOrImage={form.profile_image} size={56} />
            </button>
          )}
          <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={(e) => { void pickPhoto(e.target.files?.[0]); e.target.value = ''; }} />
          <button type="button" className="st-avatar st-upload" aria-label="Upload a photo" onClick={() => fileRef.current?.click()}><Upload size={20} /></button>
        </div>
      </section>

      <section className="u-card st-card">
        <h2 className="st-h2">Personal info</h2>
        <div className="st-grid">
          <div className="st-field">
            <label htmlFor="st-name">Full name</label>
            <input id="st-name" className="st-input" value={form.full_name} onChange={(e) => set('full_name', e.target.value)} />
          </div>
          <div className="st-field">
            <label htmlFor="profile-username">Username</label>
            <input id="profile-username" className="st-input" value={form.username} maxLength={20} autoComplete="off" placeholder="e.g. aspirant_2027" onChange={(e) => set('username', e.target.value)} />
            <span className="st-hint" style={usernameStatus && !usernameStatus.ok ? { color: '#B3261E' } : undefined}>
              {usernameStatus?.text || '3-20 characters: lowercase letters, numbers or underscores'}
            </span>
          </div>
          <div className="st-field">
            <span className="st-label">Email address</span>
            <div className="st-input st-locked"><Lock size={15} aria-hidden="true" /><span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{email}</span></div>
            <span className="st-hint">Used to sign in.</span>
          </div>
          <div className="st-field">
            <label htmlFor="st-phone">Phone number <span style={{ fontWeight: 500, color: 'var(--text-muted)' }}>· optional</span></label>
            <input id="st-phone" type="tel" className="st-input" value={form.phone} maxLength={32} placeholder="+91 98765 43210" onChange={(e) => set('phone', e.target.value)} />
            <span className="st-hint">Never shown to others.</span>
          </div>
          <div className="st-field">
            <label htmlFor="profile-state">State</label>
            <select id="profile-state" className="st-input" value={form.state} onChange={(e) => set('state', e.target.value)}>
              <option value="">Select state…</option>
              {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="st-field">
            <span className="st-label">On leaderboards, show</span>
            <div className="u-seg" role="group" aria-label="On leaderboards, show">
              <button type="button" aria-pressed={form.leaderboard_display === 'USERNAME'} onClick={() => set('leaderboard_display', 'USERNAME')}>Username</button>
              <button type="button" aria-pressed={form.leaderboard_display === 'NAME'} onClick={() => set('leaderboard_display', 'NAME')}>Full name</button>
            </div>
          </div>
        </div>
      </section>

      <section className="u-card st-card">
        <h2 className="st-h2">Languages</h2>
        <div className="st-field">
          <span className="st-label">Primary language</span>
          <div className="st-input st-locked" data-testid="primary-language"><Lock size={15} aria-hidden="true" />English</div>
          <span className="st-hint">Every test and practice session opens in English.</span>
        </div>
        <div className="st-field">
          <span className="st-label">Second language</span>
          <div className="st-choices" role="radiogroup" aria-label="Second language" data-testid="secondary-language">
            {SUPPORTED_LANGUAGES.map((l) => (
              <button key={l.code} type="button" role="radio" aria-checked={form.preferred_language === l.code} className="st-choice" onClick={() => set('preferred_language', l.code)}>
                <strong>{l.code === 'en' ? 'None' : l.nativeName}</strong>
                <span>{l.code === 'en' ? 'English only' : l.name}</span>
              </button>
            ))}
          </div>
          <span className="st-hint">Switch questions and solutions to it from the header during a test or practice.</span>
        </div>
      </section>

      <section className="u-card st-card">
        <div className="st-head"><h2 className="st-h2">Your goal</h2></div>
        <div className="st-field">
          <label htmlFor="st-motto">Personal goal or motto</label>
          <textarea id="st-motto" className="st-input" maxLength={MOTTO_MAX} value={form.bio} onChange={(e) => set('bio', e.target.value)} />
          <div className="st-head st-hint"><span>Keep it short and yours.</span><span>{form.bio.length} / {MOTTO_MAX}</span></div>
        </div>
        <div className="st-choices" style={{ alignItems: 'center', gap: 8 }}>
          <span className="st-hint">Ideas:</span>
          {MOTTO_IDEAS.map((idea) => <button key={idea} type="button" className="u-chip" onClick={() => set('bio', idea)}>{idea}</button>)}
        </div>
      </section>

      <section className="u-card st-card" id="exam-targets">
        <div className="st-head">
          <h2 className="st-h2">Exam targets</h2>
          {form.extra_targets.length < MAX_BACKUPS && unusedExam && (
            <button type="button" className="u-link" onClick={() => set('extra_targets', [...form.extra_targets, { exam: unusedExam, year: form.target_year || TARGET_YEAR_OPTIONS[0] }])}>+ Add target</button>
          )}
        </div>
        {[{ exam: form.target_exam, year: form.target_year }, ...form.extra_targets].map((target, i) => (
          <div key={i} className="st-row">
            <div className="st-row-main" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <select id={i === 0 ? 'profile-target-exam' : undefined} aria-label={i === 0 ? 'Main target exam' : `Backup exam ${i}`} className="st-input" style={{ flex: '2 1 180px', height: 44 }} value={target.exam}
                onChange={(e) => (i === 0 ? set('target_exam', e.target.value) : setBackup(i - 1, { exam: e.target.value }))}>
                {!target.exam && <option value="">Select exam…</option>}
                {examOptions(target.exam).map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
              <select id={i === 0 ? 'profile-target-year' : undefined} aria-label={i === 0 ? 'Main target year' : `Backup year ${i}`} className="st-input" style={{ flex: '1 1 100px', height: 44 }} value={target.year}
                onChange={(e) => (i === 0 ? set('target_year', e.target.value) : setBackup(i - 1, { year: e.target.value }))}>
                {!target.year && <option value="">Select year…</option>}
                {yearOptions(target.year).map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            {i === 0 ? (
              <span className="u-badge teal">Main</span>
            ) : (
              <>
                <button type="button" className="u-link" onClick={() => makeMain(i - 1)}>Make main</button>
                <button type="button" className="u-link" style={{ color: '#B3261E' }} onClick={() => set('extra_targets', form.extra_targets.filter((_, j) => j !== i - 1))}>Remove</button>
              </>
            )}
          </div>
        ))}
        <div className="st-field">
          <label htmlFor="st-hours">Weekly study goal</label>
          <select id="st-hours" className="st-input" value={form.weekly_hours} onChange={(e) => set('weekly_hours', e.target.value)}>
            {!form.weekly_hours && <option value="">Select hours…</option>}
            {WEEKLY_HOURS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        {user.optional_subject && <div className="st-kv"><span>Optional subject (set at sign-up)</span><strong>{user.optional_subject}</strong></div>}
      </section>

      <section className="u-card st-card" style={{ gap: 2 }}>
        <div className="st-head"><h2 className="st-h2">Rate yourself by subject</h2><span className="st-hint">1 = {PROFICIENCY_LABELS[1]} · 5 = {PROFICIENCY_LABELS[5]}</span></div>
        <div className="st-hint">Used to put weak topics first in your plan until your tests tell us more.</div>
        {!subjects.length && <div className="st-hint" style={{ padding: 12 }}>Loading subjects…</div>}
        {subjectRows.map((subject) => (
          <div key={subject} className="st-row">
            <span className="st-row-main">{subject}</span>
            <div className="st-rate" role="radiogroup" aria-label={`${subject} rating`}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={form.subject_proficiency[subject] === n} aria-label={`${subject}: ${n} of 5`} title={PROFICIENCY_LABELS[n]} onClick={() => rate(subject, n)}>{n}</button>
              ))}
            </div>
          </div>
        ))}
      </section>

      {error && <div role="alert" className="u-error">{error}</div>}
      {done && !dirty && <div role="status" className="st-ok"><Check size={16} style={{ verticalAlign: -3 }} /> Changes saved</div>}
      {dirty && (
        <div className="st-unsaved">
          <span>You have unsaved changes</span>
          <button type="button" className="u-btn" style={{ background: 'transparent', color: '#fff', borderColor: 'transparent' }} disabled={saving} onClick={() => { setEdits({}); setError(null); }}>Discard</button>
          <button type="button" className="u-btn u-btn-amber" disabled={saving} onClick={save}>{saving ? 'Saving…' : 'Save changes'}</button>
        </div>
      )}
    </>
  );
}
