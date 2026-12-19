import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { inProgress } from '../../api/attempts';
import { Exam, listExams } from '../../api/practice';
import type { Language } from '../../api/questions';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles, useTheme } from '../../theme';
import { Art_34f6c7 } from '../../ui/art';
import { back } from '../../ui/nav';
import { Screen, Press, T, V } from '../../ui/primitives';
import { Notice } from '../../ui/state';

const NAMES: Record<Language, string> = { en: 'English', hi: 'हिंदी', mr: 'मराठी' };

export default function TestIntroScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { exam: examId = '' } = useLocalSearchParams<{ exam?: string }>();
  const { user } = useAuth();
  const preferred = user?.preferred_language;
  const [language, setLanguage] = useState<Language>(preferred === 'hi' || preferred === 'mr' ? preferred : 'en');
  const [data, setData] = useState<{ exam: Exam; resume: boolean } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    Promise.all([listExams(), inProgress(examId)]).then(
      ([exams, running]) => {
        const exam = exams.find((e) => String(e.id) === examId);
        if (exam) setData({ exam, resume: !!running.attempt_id });
        else setError('This paper is no longer available.');
      },
      (e) => setError(e instanceof Error ? e.message : 'Couldn’t load this paper.'),
    );
  }, [examId]);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a fetch on mount; state is set after the request starts
  useEffect(load, [load]);

  const exam = data?.exam;

  return (
    <Screen top="bg" bottom="bg">
      <V style={s.screen}>
        <Press style={s.close} onPress={back('practice')} accessibilityLabel="Back">
          <Art_34f6c7 color={c.ink} />
        </Press>
        {!exam ? (
          <Notice message={error} action="Try again" onPress={load} />
        ) : (
          <>
            <ScrollView style={s.screen} contentContainerStyle={s.body}>
              <T style={s.title}>{exam.name}</T>
              <V style={s.row}>
                {[[exam.total_questions, 'questions'], [exam.total_duration_minutes, 'minutes'], [exam.total_marks, 'marks']].map(([v, label]) => (
                  <V key={label} style={s.stat}>
                    <T style={s.value}>{v}</T>
                    <T style={s.sub}>{label}</T>
                  </V>
                ))}
              </V>
              {exam.marks_per_question ? (
                <T style={s.text}>{`Right: +${exam.marks_per_question}. Wrong: −${exam.negative_marks_per_question ?? 0}. Left blank: 0.`}</T>
              ) : null}
              <T style={s.text}>Mark questions for review and come back to them from the palette. You can leave and resume; the clock pauses.</T>
              {data.resume ? (
                <T style={s.text}>You have this test in progress. It resumes in the language you started with.</T>
              ) : (
                <V style={s.row}>
                  {(['en', 'hi', 'mr'] as Language[]).map((l) => (
                    <Press key={l} style={[s.chip, language === l && s.chipOn]} onPress={() => setLanguage(l)} accessibilityState={{ selected: language === l }}>
                      <T style={language === l ? s.chipTextOn : s.chipText}>{NAMES[l]}</T>
                    </Press>
                  ))}
                </V>
              )}
            </ScrollView>
            <V style={s.footer}>
              <Press style={s.button} onPress={() => router.replace({ pathname: '/test-question', params: { exam: examId, language } })}>
                <T style={s.buttonText}>{data.resume ? 'Resume test' : 'Start test'}</T>
              </Press>
            </V>
          </>
        )}
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  close: { width: 44, height: 44, marginLeft: 8, alignItems: 'center', justifyContent: 'center' },
  body: { paddingHorizontal: 24, paddingBottom: 16, gap: 16 },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 24, color: c.ink, lineHeight: 30 },
  row: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, padding: 12 },
  value: { fontFamily: 'Manrope_800ExtraBold', fontSize: 22, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  text: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 21 },
  chip: { flex: 1, height: 44, borderRadius: 12, borderWidth: 1, borderColor: c.ln, backgroundColor: c.sf, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: c.pri, borderColor: c.pri },
  chipText: { fontFamily: 'Mukta_600SemiBold', fontSize: 15, color: c.ink2 },
  chipTextOn: { fontFamily: 'Mukta_700Bold', fontSize: 15, color: c.onPri },
  footer: { padding: 16 },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
