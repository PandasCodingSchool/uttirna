import { useEffect } from 'react';
import { BackHandler, ScrollView } from 'react-native';
import { makeStyles } from '../theme';
import { Button, Heading, Note } from './form';
import { go } from './nav';
import { T, V } from './primitives';
import { Stats } from './report';

export type Answered = { id: string; text: string; right: boolean };

/** The report after a practice session: how it went, and what was right or wrong. */
export function PracticeSummary({ answers, onMore, onDone }: { answers: Answered[]; onMore?: () => void; onDone: () => void }) {
  const s = useStyles();
  const right = answers.filter((a) => a.right).length;
  const wrong = answers.length - right;
  return (
    <>
      <ScrollView style={s.grow} contentContainerStyle={s.body}>
        <Heading>How this practice went</Heading>
        <Stats
          items={[
            [answers.length, 'answered'],
            [right, 'right'],
            [wrong, 'wrong'],
            [`${Math.round((right * 100) / answers.length)}%`, 'accuracy'],
          ]}
        />
        <Button label="See your progress" quiet onPress={go('analytics?tab=practice')} />
        {wrong ? <Button label="Go over your mistakes" quiet onPress={go('mistakes')} /> : null}
        <Heading>Your answers</Heading>
        {answers.map((a, i) => (
          <V key={`${a.id}-${i}`} style={s.row}>
            <T style={s.text} numberOfLines={2}>{a.text}</T>
            <T style={a.right ? s.right : s.wrong}>{a.right ? 'Right' : 'Wrong'}</T>
          </V>
        ))}
        <Note>These answers count towards your accuracy, streak and revision.</Note>
      </ScrollView>
      <V style={s.footer}>
        {onMore ? <Button label="Keep practising" quiet onPress={onMore} /> : null}
        <Button label="Done" onPress={onDone} />
      </V>
    </>
  );
}

/** Runs `onBack` instead of leaving the screen when Android's back button is pressed. */
export function useHardwareBack(active: boolean, onBack: () => void) {
  useEffect(() => {
    if (!active) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => sub.remove();
  }, [active, onBack]);
}

const useStyles = makeStyles((c) => ({
  grow: { flex: 1 },
  body: { padding: 20, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 14 },
  text: { flex: 1, fontFamily: 'Mukta_400Regular', fontSize: 15, color: c.ink, lineHeight: 22 },
  right: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.okInk },
  wrong: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.badInk },
  footer: { padding: 16, gap: 8 },
}));
