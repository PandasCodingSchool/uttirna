import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Modal, ScrollView } from 'react-native';
import type { Confidence } from '../../api/attempts';
import type { Language } from '../../api/questions';
import { useAttempt } from '../../auth/attempt';
import { makeStyles, useTheme } from '../../theme';
import { Art_54b76e, Art_55226a, Art_88a6d4, Art_f1e90e } from '../../ui/art';
import { BookmarkButton } from '../../ui/bookmark';
import { back } from '../../ui/nav';
import { useHardwareBack } from '../../ui/practice-summary';
import { Screen, Press, T, V } from '../../ui/primitives';
import { LanguageToggle, Options, QuestionBody, SHORT_NAME } from '../../ui/question';
import { ReadingSheet } from '../../ui/reading';
import { ReportSheet } from '../../ui/report-sheet';
import { Sheet } from '../../ui/sheet';
import { Notice } from '../../ui/state';

const clock = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = String(Math.floor(seconds / 60) % 60).padStart(2, '0');
  const sec = String(seconds % 60).padStart(2, '0');
  return h ? `${h}:${m}:${sec}` : `${m}:${sec}`;
};

const SURE: [Confidence, string][] = [['SURE', 'Sure'], ['FIFTY_FIFTY', '50-50'], ['GUESS', 'Guess']];

export default function TestQuestionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { exam = '', language } = useLocalSearchParams<{ exam?: string; language?: string }>();
  const onSubmitted = useCallback((id: string) => router.replace({ pathname: '/report-summary', params: { attempt: id, exam } }), [exam]);
  const t = useAttempt(exam, language as Language | undefined, onSubmitted);
  const [sheet, setSheet] = useState<'palette' | 'pause' | 'submit' | null>(null);
  const [focus, setFocus] = useState(false);
  const [subject, setSubject] = useState('');
  const [shown, setShown] = useState<Language | null>(null);
  const [reading, setReading] = useState(false);
  const [reporting, setReporting] = useState<string | null>(null);

  const questions = t.attempt?.questions ?? [];
  const q = questions[t.index];
  const second = t.attempt?.language ?? 'en';
  const lang = shown ?? second;
  const of = (id: string | number) => t.answers[String(id)];
  const mine = q ? of(q.question_id) : undefined;
  const total = questions.length;
  const answered = Object.values(t.answers).filter((a) => a.optionId).length;
  const marked = Object.values(t.answers).filter((a) => a.marked).length;
  const last = t.index + 1 >= total;
  const subjects = [...new Set(questions.flatMap((x) => (x.subject ? [x.subject] : [])))];

  const pause = () => {
    t.pause(true);
    setSheet('pause');
  };
  const resume = () => {
    t.pause(false);
    setSheet(null);
  };
  const jump = (i: number) => {
    t.setIndex(i);
    setSheet(null);
  };
  useHardwareBack(!!q && sheet === null, focus ? () => setFocus(false) : pause);

  /** Seven question numbers around the current one. */
  const first = Math.max(0, Math.min(t.index - 3, total - 7));
  const cell = (i: number, style: object) => {
    const a = of(questions[i].question_id);
    return (
      <Press
        key={questions[i].question_id}
        style={[style, a?.optionId && s.cellDone, a?.marked && s.cellMarked, i === t.index && s.cellNow]}
        onPress={() => jump(i)}
        accessibilityLabel={`Question ${i + 1}, ${a?.optionId ? 'answered' : 'not answered'}${a?.marked ? ', marked for review' : ''}`}
      >
        <T style={a?.optionId && !a.marked && i !== t.index ? s.cellTextDone : s.cellText}>{i + 1}</T>
      </Press>
    );
  };
  const timer = t.attempt ? (
    <V style={[s.clock, t.remaining < 60 && s.urgent]}>
      <T style={[s.clockText, t.remaining < 60 && s.urgentText]} accessibilityLabel={`Time left ${clock(t.remaining)}`}>{clock(t.remaining)}</T>
    </V>
  ) : null;

  return (
    <Screen top="sf" bottom="sf">
      <V style={s.screen}>
        {focus && q ? (
          <V style={s.header}>
            <T style={[s.position, s.grow, s.indent]}>{`Q ${t.index + 1} of ${total}`}</T>
            {timer}
            <Press style={s.icon} onPress={() => setFocus(false)} accessibilityLabel="Leave focus mode">
              <Art_55226a color={c.ink} />
            </Press>
          </V>
        ) : (
          <V style={s.header}>
            <Press style={s.icon} onPress={q ? pause : back('practice')} accessibilityLabel={q ? 'Pause test' : 'Back'}>
              <Art_88a6d4 color={c.ink} />
            </Press>
            <T style={[s.title, s.grow]} numberOfLines={1}>{t.attempt?.name ?? 'Test'}</T>
            {timer}
            {q ? (
              <Press style={s.icon} onPress={() => setFocus(true)} accessibilityLabel="Focus mode">
                <Art_55226a color={c.ink} />
              </Press>
            ) : null}
          </V>
        )}

        {!q ? (
          <Notice message={t.error} action="Try again" onPress={t.load} />
        ) : (
          <>
            {focus ? null : (
              <>
                <V style={s.strip}>
                  {Array.from({ length: Math.min(7, total) }, (_, i) => cell(first + i, s.small))}
                  <Press style={s.all} onPress={() => setSheet('palette')}>
                    <T style={s.cellText}>All</T>
                  </Press>
                </V>
                <V style={s.tools}>
                  <T style={[s.position, s.grow]} numberOfLines={1}>{[q.subject, `Q ${t.index + 1} of ${total}`].filter(Boolean).join(' · ')}</T>
                  <LanguageToggle second={second} value={lang} onChange={setShown} />
                  <Press style={s.icon} onPress={() => setReading(true)} accessibilityLabel="Text size">
                    <Art_54b76e color={c.ink} />
                  </Press>
                  <BookmarkButton questionId={String(q.question_id)} />
                </V>
              </>
            )}
            <ScrollView key={q.question_id} style={s.body} contentContainerStyle={s.content}>
              <QuestionBody q={q} lang={lang} second={second} />
              <Options
                options={q.options.map((o) => ({ ...o, option_id: String(o.option_id) }))}
                lang={lang}
                picked={mine?.optionId}
                onPick={(id) => t.pick(mine?.optionId === id ? null : id)}
              />
              <V style={s.sureRow} accessibilityLabel="How sure are you?">
                <T style={s.position}>How sure?</T>
                {SURE.map(([value, label]) => {
                  const on = mine?.confidence === value;
                  return (
                    <Press key={value} style={[s.sure, on && s.sureOn, !mine?.optionId && s.off]} disabled={!mine?.optionId} onPress={() => t.rate(value)} accessibilityState={{ selected: on }}>
                      <T style={on ? s.sureTextOn : s.sureText}>{on ? `✓ ${label}` : label}</T>
                    </Press>
                  );
                })}
              </V>
              {focus ? null : (
                <Press style={s.report} onPress={() => setReporting(String(q.question_id))}>
                  <Art_f1e90e color={c.mut} />
                  <T style={s.position}>Report a problem</T>
                </Press>
              )}
            </ScrollView>
            {t.notice ? <T style={s.warning}>{t.notice}</T> : null}
            <V style={s.footer}>
              {focus ? (
                <Press style={[s.side, t.index === 0 && s.off]} disabled={t.index === 0} onPress={() => t.setIndex(t.index - 1)}>
                  <T style={s.sideText}>Previous</T>
                </Press>
              ) : (
                <>
                  <Press style={[s.side, mine?.marked && s.flagged]} onPress={t.toggleMark} accessibilityLabel={mine?.marked ? 'Unmark for review' : 'Mark for review'}>
                    <Art_f1e90e color={c.ambInk} />
                  </Press>
                  <Press style={[s.side, !mine?.optionId && s.off]} disabled={!mine?.optionId} onPress={() => t.pick(null)}>
                    <T style={s.sideText}>Clear</T>
                  </Press>
                </>
              )}
              <Press style={s.button} onPress={() => (last ? setSheet('submit') : t.setIndex(t.index + 1))}>
                <T style={s.buttonText}>{last ? 'Finish' : 'Save & next'}</T>
              </Press>
            </V>
          </>
        )}

        <Sheet
          visible={sheet === 'palette'}
          title="Questions"
          onClose={() => setSheet(null)}
          footer={
            <V style={s.row}>
              <Press style={[s.secondary, s.grow]} onPress={() => setSheet(null)}>
                <T style={s.secondaryText}>{`Back to Q ${t.index + 1}`}</T>
              </Press>
              <Press style={[s.button]} onPress={() => setSheet('submit')}>
                <T style={s.buttonText}>Submit test</T>
              </Press>
            </V>
          }
        >
          {subjects.length > 1 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.tabs}>
              {['', ...subjects].map((name) => (
                <Press key={name} style={[s.tab, subject === name && s.tabOn]} onPress={() => setSubject(name)} accessibilityState={{ selected: subject === name }}>
                  <T style={subject === name ? s.tabTextOn : s.tabText}>{name || `All ${total}`}</T>
                </Press>
              ))}
            </ScrollView>
          ) : null}
          <T style={s.position}>{`Answered ${answered} · Not answered ${total - answered} · For review ${marked}`}</T>
          <V style={s.grid}>{questions.map((x, i) => (!subject || x.subject === subject ? cell(i, s.big) : null))}</V>
        </Sheet>

        <Sheet visible={sheet === 'pause'} title="Test paused" onClose={resume}>
          <T style={s.note}>{`Your answers are saved and the timer is stopped at ${clock(t.remaining)}. Resume whenever you’re ready.`}</T>
          <Press style={s.primary} onPress={resume}>
            <T style={s.buttonText}>Resume now</T>
          </Press>
          <Press
            style={s.secondary}
            onPress={() => {
              setSheet(null);
              back('practice')();
            }}
          >
            <T style={s.secondaryText}>Resume later</T>
          </Press>
          <Press
            style={s.quiet}
            onPress={() => {
              t.pause(false);
              setSheet('submit');
            }}
          >
            <T style={s.quietText}>Submit now</T>
          </Press>
        </Sheet>

        <Modal visible={sheet === 'submit'} transparent animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={() => setSheet(null)}>
          <V style={s.scrim}>
            <V style={s.dialog}>
              <T style={s.heading}>Submit your test?</T>
              <T style={s.note}>{`You still have ${clock(t.remaining)}. You can’t change answers after submitting.`}</T>
              <V style={s.row}>
                {([[answered, 'answered'], [total - answered, 'not answered'], [marked, 'for review']] as const).map(([n, label]) => (
                  <V key={label} style={[s.count, label === 'answered' && s.countDone, label === 'for review' && s.countMarked]}>
                    <T style={s.countNumber}>{n}</T>
                    <T style={s.position}>{label}</T>
                  </V>
                ))}
              </V>
              {marked ? (
                <Press style={s.secondary} onPress={() => jump(questions.findIndex((x) => of(x.question_id)?.marked))}>
                  <T style={s.secondaryText}>{`Review ${marked} marked`}</T>
                </Press>
              ) : null}
              <Press style={[s.primary, t.submitting && s.off]} disabled={t.submitting} onPress={() => t.submit()}>
                <T style={s.buttonText}>{t.submitting ? 'Submitting…' : 'Submit test'}</T>
              </Press>
              {t.notice ? <T style={s.warning}>{t.notice}</T> : null}
              <Press style={s.quiet} onPress={() => setSheet(null)}>
                <T style={s.quietText}>Keep going</T>
              </Press>
            </V>
          </V>
        </Modal>

        <ReadingSheet visible={reading} onClose={() => setReading(false)} secondName={second === 'en' ? null : SHORT_NAME[second]} />
        <ReportSheet questionId={reporting} about={`Question ${t.index + 1}`} onClose={() => setReporting(null)} />
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  grow: { flex: 1 },
  indent: { paddingLeft: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 6, backgroundColor: c.sf },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  clock: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, backgroundColor: c.ambT },
  clockText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ambInk },
  urgent: { backgroundColor: c.badT },
  urgentText: { color: c.badInk },
  strip: { flexDirection: 'row', gap: 6, paddingHorizontal: 16, paddingBottom: 10, backgroundColor: c.sf, borderBottomWidth: 1, borderBottomColor: c.ln },
  small: { flex: 1, height: 36, borderRadius: 10, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  big: { width: 46, height: 44, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  all: { paddingHorizontal: 12, height: 36, borderRadius: 10, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  cellDone: { backgroundColor: c.pri, borderColor: c.pri },
  cellMarked: { backgroundColor: c.ambT, borderColor: c.ambLine, borderStyle: 'dashed' },
  cellNow: { backgroundColor: c.sf, borderWidth: 2, borderColor: c.ink, borderStyle: 'solid' },
  cellText: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  cellTextDone: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.onPri },
  tools: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingLeft: 16, paddingRight: 8, backgroundColor: c.sf, borderBottomWidth: 1, borderBottomColor: c.ln },
  position: { fontFamily: 'Manrope_600SemiBold', fontSize: 12, color: c.mut },
  body: { flex: 1 },
  content: { padding: 20, gap: 12 },
  sureRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sure: { height: 38, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  sureOn: { borderColor: c.pri, backgroundColor: c.mist },
  sureText: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2 },
  sureTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.priInk },
  report: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 36, alignSelf: 'flex-start' },
  warning: { fontFamily: 'Manrope_600SemiBold', fontSize: 12, color: c.ambInk, textAlign: 'center', paddingHorizontal: 16 },
  footer: { flexDirection: 'row', gap: 8, padding: 12, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln },
  side: { height: 52, minWidth: 52, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  flagged: { borderColor: c.ambLine, backgroundColor: c.ambT },
  sideText: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  off: { opacity: 0.4 },
  button: { flex: 1, height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
  primary: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  secondary: { height: 52, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  quiet: { height: 44, alignItems: 'center', justifyContent: 'center' },
  quietText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
  row: { flexDirection: 'row', gap: 8 },
  tabs: { gap: 16, borderBottomWidth: 1, borderBottomColor: c.ln },
  tab: { paddingVertical: 8, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabOn: { borderBottomColor: c.pri },
  tabText: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.mut },
  tabTextOn: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  note: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 21 },
  scrim: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: c.scrim },
  dialog: { backgroundColor: c.sf, borderRadius: 22, padding: 20, gap: 14 },
  heading: { fontFamily: 'Manrope_800ExtraBold', fontSize: 19, color: c.ink },
  count: { flex: 1, borderRadius: 14, backgroundColor: c.sf2, alignItems: 'center', paddingVertical: 12 },
  countDone: { backgroundColor: c.mist },
  countMarked: { backgroundColor: c.ambT },
  countNumber: { fontFamily: 'Manrope_800ExtraBold', fontSize: 21, color: c.ink },
}));
