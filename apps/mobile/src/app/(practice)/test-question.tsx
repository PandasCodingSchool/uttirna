import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Modal, ScrollView } from 'react-native';
import type { Language } from '../../api/questions';
import { useAttempt } from '../../auth/attempt';
import { makeStyles, useTheme } from '../../theme';
import { Art_e02685 } from '../../ui/art';
import { back } from '../../ui/nav';
import { Screen, Press, T, V } from '../../ui/primitives';
import { LanguageToggle, Options, QuestionBody } from '../../ui/question';
import { Notice } from '../../ui/state';

const clock = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = String(Math.floor(seconds / 60) % 60).padStart(2, '0');
  const sec = String(seconds % 60).padStart(2, '0');
  return h ? `${h}:${m}:${sec}` : `${m}:${sec}`;
};

export default function TestQuestionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { exam = '', language } = useLocalSearchParams<{ exam?: string; language?: string }>();
  const onSubmitted = useCallback((id: string) => router.replace({ pathname: '/report-summary', params: { attempt: id, exam } }), [exam]);
  const t = useAttempt(exam, language as Language | undefined, onSubmitted);
  const [sheet, setSheet] = useState(false);
  const [shown, setShown] = useState<Language | null>(null);

  const q = t.attempt?.questions[t.index];
  const second = t.attempt?.language ?? 'en';
  const lang = shown ?? second;
  const mine = q ? t.answers[String(q.question_id)] : undefined;
  const total = t.attempt?.questions.length ?? 0;
  const answered = Object.values(t.answers).filter((a) => a.optionId).length;
  const marked = Object.values(t.answers).filter((a) => a.marked).length;

  return (
    <Screen top="sf" bottom="bg">
      <V style={s.screen}>
        <V style={s.header}>
          <Press style={s.close} onPress={back('practice')} accessibilityLabel="Pause and leave">
            <Art_e02685 color={c.ink} />
          </Press>
          <V style={s.grow}>
            <T style={s.title}>{q ? `Question ${t.index + 1} of ${total}` : 'Test'}</T>
            <T style={s.sub} numberOfLines={1}>{q?.subject ?? ''}</T>
          </V>
          {t.attempt ? (
            <T style={[s.clock, t.remaining < 60 && s.urgent]} accessibilityLabel={`Time left ${clock(t.remaining)}`}>{clock(t.remaining)}</T>
          ) : null}
          <LanguageToggle second={second} value={lang} onChange={setShown} />
        </V>

        {!q ? (
          <Notice message={t.error} action="Try again" onPress={t.load} />
        ) : (
          <>
            <ScrollView key={q.question_id} style={s.grow} contentContainerStyle={s.body}>
              <QuestionBody q={q} lang={lang} />
              <Options
                options={q.options.map((o) => ({ ...o, option_id: String(o.option_id) }))}
                lang={lang}
                picked={mine?.optionId}
                onPick={(id) => t.pick(mine?.optionId === id ? null : id)}
              />
            </ScrollView>
            {t.notice ? <T style={s.warning}>{t.notice}</T> : null}
            <V style={s.footer}>
              <Press style={[s.side, t.index === 0 && s.off]} disabled={t.index === 0} onPress={() => t.setIndex(t.index - 1)}>
                <T style={s.sideText}>Previous</T>
              </Press>
              <Press style={s.side} onPress={t.toggleMark}>
                <T style={[s.sideText, mine?.marked && s.markedText]}>{mine?.marked ? 'Marked' : 'Mark'}</T>
              </Press>
              <Press style={s.side} onPress={() => setSheet(true)}>
                <T style={s.sideText}>All</T>
              </Press>
              <Press style={s.button} onPress={() => (t.index + 1 < total ? t.setIndex(t.index + 1) : setSheet(true))}>
                <T style={s.buttonText}>{t.index + 1 < total ? 'Next' : 'Finish'}</T>
              </Press>
            </V>
          </>
        )}

        <Modal visible={sheet} transparent animationType="fade" onRequestClose={() => setSheet(false)}>
          <V style={s.scrim}>
            <V style={s.sheet}>
              <T style={s.heading}>{`${answered} answered · ${total - answered} blank · ${marked} marked`}</T>
              <ScrollView style={s.palette} contentContainerStyle={s.grid}>
                {t.attempt?.questions.map((item, i) => {
                  const a = t.answers[String(item.question_id)];
                  return (
                    <Press
                      key={item.question_id}
                      style={[s.cell, a?.optionId && s.cellDone, a?.marked && s.cellMarked, i === t.index && s.cellNow]}
                      onPress={() => {
                        t.setIndex(i);
                        setSheet(false);
                      }}
                      accessibilityLabel={`Question ${i + 1}, ${a?.optionId ? 'answered' : 'blank'}${a?.marked ? ', marked' : ''}`}
                    >
                      <T style={a?.optionId ? s.cellTextDone : s.cellText}>{i + 1}</T>
                    </Press>
                  );
                })}
              </ScrollView>
              <Press style={[s.submit, t.submitting && s.off]} disabled={t.submitting} onPress={() => t.submit()}>
                <T style={s.buttonText}>{t.submitting ? 'Submitting…' : 'Submit test'}</T>
              </Press>
              {t.notice ? <T style={s.warning}>{t.notice}</T> : null}
              <Press style={s.keep} onPress={() => setSheet(false)}>
                <T style={s.sideText}>Keep going</T>
              </Press>
            </V>
          </V>
        </Modal>
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  grow: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 8, backgroundColor: c.sf, borderBottomWidth: 1, borderBottomColor: c.ln },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  clock: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, marginRight: 4 },
  urgent: { color: c.badInk },
  body: { padding: 20, gap: 12 },
  warning: { fontFamily: 'Manrope_600SemiBold', fontSize: 12, color: c.ambInk, textAlign: 'center', paddingHorizontal: 16 },
  footer: { flexDirection: 'row', gap: 8, padding: 12 },
  side: { height: 52, paddingHorizontal: 10, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  sideText: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  markedText: { color: c.ambInk },
  off: { opacity: 0.4 },
  button: { flex: 1, height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
  scrim: { flex: 1, justifyContent: 'flex-end', backgroundColor: c.shadow },
  sheet: { maxHeight: '80%', backgroundColor: c.bg, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, gap: 14 },
  heading: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  palette: { flexGrow: 0 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: { width: 44, height: 44, borderRadius: 12, borderWidth: 2, borderColor: c.ln, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  cellDone: { backgroundColor: c.pri, borderColor: c.pri },
  cellMarked: { borderColor: c.amb },
  cellNow: { borderColor: c.ink },
  cellText: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  cellTextDone: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.onPri },
  submit: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  keep: { height: 40, alignItems: 'center', justifyContent: 'center' },
}));
