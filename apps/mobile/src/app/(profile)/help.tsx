import { useState } from 'react';
import { makeStyles } from '../../theme';
import { Button, Page } from '../../ui/form';
import { go } from '../../ui/nav';
import { Press, T, V } from '../../ui/primitives';

// The website's questions and answers that hold for the app as it is today
const FAQ = [
  ['Which exams are covered?', 'UPSC Civil Services Prelims, MPSC Rajyaseva and BPSC CCE, with more state PSCs being added. Every question is from a real previous-year paper.'],
  ['Are the questions available in Hindi and Marathi?', 'Yes. English is always available, and you can add Hindi or Marathi as a second language and switch on any question or solution.'],
  ['Can I use it without signing up?', 'You can try 5 PYQs as a guest in any of the three languages and see your score. Sign up free to save progress.'],
  ['What happens if I miss a day?', 'Nothing dramatic. Your plan offers a short catch-up or spreads the topic over the week. Rest days never break your streak.'],
] as const;

export default function HelpScreen() {
  const s = useStyles();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Page title="Help" from="settings" footer={<Button label="Send us a message" onPress={go('feedback')} />}>
      {FAQ.map(([question, answer], i) => (
        <Press key={question} style={s.card} onPress={() => setOpen(open === i ? null : i)} accessibilityState={{ expanded: open === i }}>
          <V style={s.head}>
            <T style={s.question}>{question}</T>
            <T style={s.sign}>{open === i ? '−' : '+'}</T>
          </V>
          {open === i ? <T style={s.answer}>{answer}</T> : null}
        </Press>
      ))}
    </Page>
  );
}

const useStyles = makeStyles((c) => ({
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, padding: 16, gap: 8 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  question: { flex: 1, fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  sign: { fontFamily: 'Manrope_800ExtraBold', fontSize: 18, color: c.mut },
  answer: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 21 },
}));
