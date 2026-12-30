import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { sendFeedback, type FeedbackCategory } from '../../../services/feedbackService';

const CHOICES: { value: FeedbackCategory; label: string }[] = [
  { value: 'CONTENT', label: 'Questions' },
  { value: 'TRANSLATION', label: 'Translations' },
  { value: 'PLAN', label: 'Study plan' },
  { value: 'BUG', label: 'Bug' },
  { value: 'IDEA', label: 'Idea' },
  { value: 'OTHER', label: 'Other' },
];

export function FeedbackSettings() {
  const [category, setCategory] = useState<FeedbackCategory>('CONTENT');
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const submit = async () => {
    if (message.trim().length < 5) { setError('Please tell us a little more.'); return; }
    setSending(true); setError(null);
    try {
      await sendFeedback(category, message, file);
      setDone(true); setMessage(''); setFile(null);
    } catch (err: any) {
      setError(err?.message || 'Could not send your feedback.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="u-card">
      <h2 className="st-h2" style={{ marginBottom: 14 }}>Send feedback</h2>
      <div className="u-label" style={{ marginBottom: 8 }}>What's it about?</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {CHOICES.map((c) => (
          <button key={c.value} type="button" className="u-chip" aria-pressed={category === c.value} onClick={() => setCategory(c.value)}>{c.label}</button>
        ))}
      </div>
      <label htmlFor="fb-msg" className="u-label" style={{ display: 'block', marginBottom: 8 }}>Tell us more</label>
      <textarea
        id="fb-msg"
        value={message}
        onChange={(e) => { setMessage(e.target.value); setDone(false); }}
        rows={6}
        maxLength={4000}
        style={{ width: '100%', boxSizing: 'border-box', borderRadius: 14, border: '1px solid #C5D2DA', padding: 14, fontSize: 15, fontFamily: 'inherit', resize: 'vertical' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
        <div>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
          <button type="button" className="u-btn" onClick={() => fileRef.current?.click()}><Plus size={16} /> {file ? file.name : 'Attach screenshot'}</button>
        </div>
        <button type="button" className="u-btn u-btn-primary" disabled={sending} onClick={submit}>{sending ? 'Sending…' : 'Send'}</button>
      </div>
      {error && <div role="alert" className="u-error" style={{ marginTop: 12 }}>{error}</div>}
      {done && <div role="status" style={{ marginTop: 12, color: '#1E7A4C', fontWeight: 700, fontSize: 14 }}>Thanks, we've received your feedback.</div>}
    </div>
  );
}
