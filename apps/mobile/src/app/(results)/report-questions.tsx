import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { attemptQuestions, attemptState, savedResponse, TestQuestion } from '../../api/attempts';
import { solutionFor } from '../../api/practice';
import type { Language, Solution } from '../../api/questions';
import { makeStyles, useTheme } from '../../theme';
import { Art_34f6c7 } from '../../ui/art';
import { back } from '../../ui/nav';
import { Screen, Press, T, V } from '../../ui/primitives';
import { BookmarkButton } from '../../ui/bookmark';
import { LanguageToggle, Options, QuestionBody } from '../../ui/question';
import { Notice } from '../../ui/state';

type Answer = { id: string; picked: string | null; correct: string | null; solution: Solution };

/** A submitted test, one question at a time: what was picked, the right answer and why. */
export default function ReportQuestionsScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { attempt = '' } = useLocalSearchParams<{ attempt?: string }>();
  const [test, setTest] = useState<{ questions: TestQuestion[]; language: Language } | null>(null);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState<Language | null>(null);
  const [loaded, setLoaded] = useState<{ key: string; answer: Answer } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

  const load = useCallback(() => {
    setError(null);
    Promise.all([attemptState(attempt), attemptQuestions(attempt)]).then(
      ([state, { questions }]) => setTest({ questions, language: state.language ?? 'en' }),
      (e) => setError(e instanceof Error ? e.message : 'Couldn’t load your answers.'),
    );
  }, [attempt]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a fetch on mount; state is set after the request starts
  useEffect(load, [load]);

  const q = test?.questions[index];
  const second = test?.language ?? 'en';
  const lang = shown ?? second;
  const key = q ? `${q.question_id}:${q.question_number}:${lang}` : '';

  useEffect(() => {
    if (!key) return;
    const [id, number, language] = key.split(':');
    let live = true;
    Promise.all([savedResponse(attempt, Number(number)), solutionFor(id, language as Language)]).then(
      ([{ response_state: r }, solution]) => {
        if (!live) return;
        const correct = (solution as { correct_option_id?: string | number | null }).correct_option_id;
        setLoaded({
          key,
          answer: {
            id,
            picked: r.selected_option_id == null ? null : String(r.selected_option_id),
            correct: correct == null ? null : String(correct),
            solution,
          },
        });
      },
      (e) => live && setError(e instanceof Error ? e.message : 'Couldn’t load this answer.'),
    );
    return () => {
      live = false;
    };
  }, [attempt, key, retry]);

  const answer = loaded?.key === key ? loaded.answer : null;
  const verdict = !answer ? '' : answer.picked === null ? 'Left blank' : answer.picked === answer.correct ? 'Right' : 'Wrong';
  const explanation = answer?.solution.explanation;
  const move = (to: number) => {
    setError(null);
    setIndex(to);
  };

  return (
    <Screen top="sf" bottom="bg">
      <V style={s.screen}>
        <V style={s.header}>
          <Press style={s.close} onPress={back('practice')} accessibilityLabel="Back">
            <Art_34f6c7 color={c.ink} />
          </Press>
          <V style={s.screen0}>
            <T style={s.title}>{q ? `Question ${index + 1} of ${test.questions.length}` : 'Review'}</T>
            <T style={[s.sub, verdict === 'Right' && s.right, verdict === 'Wrong' && s.wrong]}>{verdict}</T>
          </V>
          {q ? <BookmarkButton questionId={String(q.question_id)} /> : null}
          <LanguageToggle second={second} value={lang} onChange={setShown} />
        </V>
        {!q || error ? (
          <Notice
            message={error}
            action="Try again"
            onPress={() => {
              setError(null);
              if (test) setRetry((n) => n + 1);
              else load();
            }}
          />
        ) : (
          <ScrollView key={q.question_id} style={s.screen0} contentContainerStyle={s.body}>
            <QuestionBody q={q} lang={lang} />
            <Options
              options={q.options.map((o) => ({ ...o, option_id: String(o.option_id) }))}
              lang={lang}
              picked={answer?.picked}
              // Until the answer arrives the choices stay inert.
              correctId={answer?.correct ?? 'pending'}
              onPick={() => {}}
            />
            {explanation?.detailed_solution || explanation?.common_mistake ? (
              <V style={s.card}>
                <T style={s.title}>Explanation</T>
                {explanation.detailed_solution ? <T style={s.explain}>{explanation.detailed_solution.replace(/\*/g, '')}</T> : null}
                {explanation.common_mistake ? <T style={s.sub}>{`Common trap: ${explanation.common_mistake}`}</T> : null}
              </V>
            ) : null}
          </ScrollView>
        )}
        {test ? (
          <V style={s.footer}>
            <Press style={[s.side, index === 0 && s.off]} disabled={index === 0} onPress={() => move(index - 1)}>
              <T style={s.sideText}>Previous</T>
            </Press>
            <Press
              style={[s.button, index + 1 >= test.questions.length && s.off]}
              disabled={index + 1 >= test.questions.length}
              onPress={() => move(index + 1)}
            >
              <T style={s.buttonText}>Next</T>
            </Press>
          </V>
        ) : null}
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  screen0: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 8, backgroundColor: c.sf, borderBottomWidth: 1, borderBottomColor: c.ln },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  right: { color: c.okInk },
  wrong: { color: c.badInk },
  body: { padding: 20, gap: 12 },
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, padding: 16, gap: 8 },
  explain: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, lineHeight: 26 },
  footer: { flexDirection: 'row', gap: 8, padding: 12 },
  side: { height: 52, paddingHorizontal: 18, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  sideText: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  button: { flex: 1, height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
  off: { opacity: 0.4 },
}));
