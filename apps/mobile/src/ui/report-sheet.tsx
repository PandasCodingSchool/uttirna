import { useState } from 'react';
import { ApiError } from '../api/client';
import { reportQuestion, ReportReason } from '../api/questions';
import { makeStyles, useTheme } from '../theme';
import { Field, Press, T, V } from './primitives';
import { Sheet } from './sheet';

/** The design's four choices. Two have no reason of their own on the server, so they go as OTHER with a note. */
const CHOICES: { label: string; reason: ReportReason; note?: boolean }[] = [
  { label: 'The marked answer is wrong', reason: 'WRONG_ANSWER' },
  { label: 'Typo or unclear wording', reason: 'TYPO' },
  { label: 'Translation problem', reason: 'OTHER', note: true },
  { label: 'Image or table missing', reason: 'OTHER', note: true },
];

export function ReportSheet({ questionId, about, onClose }: { questionId: string | null; about: string; onClose: () => void }) {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [choice, setChoice] = useState(0);
  const [details, setDetails] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; done: boolean } | null>(null);

  const close = () => {
    setChoice(0);
    setDetails('');
    setMessage(null);
    onClose();
  };

  const send = async () => {
    if (!questionId) return;
    setBusy(true);
    setMessage(null);
    const { label, reason, note } = CHOICES[choice];
    const description = [note ? label : '', details.trim()].filter(Boolean).join(': ');
    try {
      await reportQuestion(questionId, reason, description || undefined);
      setMessage({ text: 'Thank you. We’ll check this question.', done: true });
    } catch (e) {
      // 409: this student's earlier report is still open.
      const done = e instanceof ApiError && e.status === 409;
      setMessage({ text: e instanceof Error ? e.message : 'Couldn’t send your report.', done });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet
      visible={!!questionId}
      title="Report a problem"
      onClose={close}
      footer={
        <Press style={[s.button, busy && s.off]} disabled={busy} onPress={message?.done ? close : send}>
          <T style={s.buttonText}>{message?.done ? 'Done' : busy ? 'Sending…' : 'Send report'}</T>
        </Press>
      }
    >
      <T style={s.sub}>{`${about ? `${about}. ` : ''}We check every report.`}</T>
      {message?.done ? null : (
        <>
          {CHOICES.map((item, i) => (
            <Press key={item.label} style={[s.choice, i === choice && s.choiceOn]} onPress={() => setChoice(i)} accessibilityRole="radio" accessibilityState={{ checked: i === choice }}>
              <T style={s.choiceText}>{item.label}</T>
              <V style={[s.radio, i === choice && s.radioOn]}>{i === choice ? <V style={s.dot} /> : null}</V>
            </Press>
          ))}
          <T style={s.label}>Details (optional)</T>
          <Field style={s.input} multiline maxLength={1900} value={details} onChangeText={setDetails} placeholder="What’s wrong?" placeholderTextColor={c.mut} accessibilityLabel="Details" />
        </>
      )}
      {message ? <T style={message.done ? s.ok : s.error}>{message.text}</T> : null}
    </Sheet>
  );
}

const useStyles = makeStyles((c) => ({
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  choice: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: c.ln },
  choiceOn: { borderWidth: 2, borderColor: c.pri, backgroundColor: c.mist },
  choiceText: { flex: 1, fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: c.ln2, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: c.pri },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: c.pri },
  label: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  input: { minHeight: 76, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, padding: 14, fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink, textAlignVertical: 'top' },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  off: { opacity: 0.4 },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  ok: { fontFamily: 'Manrope_600SemiBold', fontSize: 14, color: c.okInk },
  error: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.badInk },
}));
