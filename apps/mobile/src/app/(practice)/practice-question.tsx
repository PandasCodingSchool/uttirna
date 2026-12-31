import { useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { ApiError } from '../../api/client';
import { recordAnswer, reviewQuestions, solutionFor, subjectQuestions, ReviewSource } from '../../api/practice';
import type { Language, Question, Solution } from '../../api/questions';
import { useAuth } from '../../auth/AuthProvider';
import { makeStyles, useTheme } from '../../theme';
import { Art_54b76e, Art_e02685, Art_f1e90e } from '../../ui/art';
import { back, go } from '../../ui/nav';
import { Screen, Press, T, V } from '../../ui/primitives';
import { BookmarkButton } from '../../ui/bookmark';
import { LanguageToggle, Options, QuestionBody, SHORT_NAME } from '../../ui/question';
import { Answered, PracticeSummary, useHardwareBack } from '../../ui/practice-summary';
import { Notice } from '../../ui/state';
import { ReadingSheet } from '../../ui/reading';
import { ReportSheet } from '../../ui/report-sheet';

export default function PracticeQuestionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { subject = '', topic = '', subtopic = '', years = '', difficulty = '', count = '', name = '', source, q: query = '', start = '' } = useLocalSearchParams<{
    subject?: string; topic?: string; subtopic?: string; years?: string; difficulty?: string; count?: string; name?: string;
    source?: ReviewSource; q?: string; start?: string;
  }>();
  // A custom practice stops at the number asked for.
  const cap = Number(count) || Infinity;
  const title = source === 'mistakes' ? 'Your mistakes' : source === 'revision' ? 'Due for revision' : source === 'bookmarks' ? 'Your bookmarks' : source === 'search' ? `Results for “${query}”` : name || subject || topic;
  const { user } = useAuth();
  const second = (['hi', 'mr'].includes(user?.preferred_language ?? '') ? user!.preferred_language : 'en') as Language;

  const [set, setSet] = useState<{ items: Question[]; page: number; pages: number; total: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [lang, setLang] = useState<Language>('en');
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState<{ key: string; solution: Solution } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [limit, setLimit] = useState<string | null>(null);
  const [reading, setReading] = useState(false);
  const [reporting, setReporting] = useState<string | null>(null);
  // This sitting's answers, for the report shown on finishing or leaving
  const [answers, setAnswers] = useState<Answered[]>([]);
  const [report, setReport] = useState<'left' | 'finished' | null>(null);

  const load = useCallback(
    (page: number) => {
      setError(null);
      setSet(null);
      (source ? reviewQuestions(source, source === 'search' ? `?q=${encodeURIComponent(query)}&start=${start}` : '') : subjectQuestions({ subject, topic, subtopic, years, difficulty }, page)).then(
        (res) => {
          // Pages hold 20, so a capped practice may end part-way through one.
          const total = Math.min(res.total, cap);
          setSet({ items: res.items.slice(0, total - (page - 1) * 20), page, pages: Math.min(res.pages, Math.ceil(total / 20)), total });
          setIndex(0);
          setPicked(null);
          setChecked(false);
        },
        (e) => setError(e instanceof Error ? e.message : 'Couldn’t load questions.'),
      );
    },
    [subject, topic, subtopic, years, difficulty, cap, source, query, start],
  );
  // eslint-disable-next-line react-hooks/set-state-in-effect -- a fetch on mount; state is set after the request starts
  useEffect(() => load(1), [load]);

  const q = set?.items[index];
  const questionId = q?.question_id;

  const key = checked && questionId ? `${questionId}:${lang}` : '';
  useEffect(() => {
    if (!key) return;
    const [id] = key.split(':');
    // A missing explanation must not block practice.
    solutionFor(id, lang).then((solution) => setLoaded({ key, solution }), () => {});
  }, [key, lang]);

  const check = async () => {
    if (!q || !picked) return;
    setSaving(true);
    setError(null);
    try {
      await recordAnswer(q.question_id, picked);
      setChecked(true);
      setAnswers((all) => [...all, { id: q.question_id, text: q.question_text, right: !!q.options.find((o) => o.option_id === picked)?.is_correct }]);
    } catch (e) {
      // Over the free limit the answer is not revealed.
      if (e instanceof ApiError && e.status === 403) setLimit(e.message);
      else setError(e instanceof Error ? e.message : 'Couldn’t save your answer.');
    } finally {
      setSaving(false);
    }
  };

  const last = !!set && index === set.items.length - 1;
  const next = () => {
    if (!set) return;
    if (!last) {
      setIndex(index + 1);
      setPicked(null);
      setChecked(false);
    } else if (set.page < set.pages) load(set.page + 1);
    else setReport('finished');
  };

  const leave = back('practice');
  const showReport = useCallback(() => setReport('left'), []);
  const unreported = answers.length > 0 && !report;
  useHardwareBack(unreported, showReport);

  const explanation = loaded && loaded.key === key ? loaded.solution.explanation : undefined;

  return (
    <Screen top="sf" bottom="bg">
      <V style={s.screen}>
        <V style={s.header}>
          <Press style={s.close} onPress={unreported ? showReport : leave} accessibilityLabel="Close">
            <Art_e02685 color={c.ink} />
          </Press>
          <V style={s.grow}>
            <T style={s.title} numberOfLines={1}>{title}</T>
            {q && set && !report ? (
              <T style={s.sub} numberOfLines={1}>
                {[q.source_year, `${(set.page - 1) * 20 + index + 1} of ${set.total}`].filter(Boolean).join(' · ')}
              </T>
            ) : null}
          </V>
          {report ? null : <T style={s.untimed}>Untimed</T>}
        </V>
        {report || !q ? null : (
          <V style={s.tools}>
            <LanguageToggle second={second} value={lang} onChange={setLang} />
            <V style={s.grow} />
            <Press style={s.close} onPress={() => setReading(true)} accessibilityLabel="Text size">
              <Art_54b76e color={c.ink} />
            </Press>
            <BookmarkButton questionId={q.question_id} />
            <Press style={s.close} onPress={() => setReporting(q.question_id)} accessibilityLabel="Report a problem">
              <Art_f1e90e color={c.ink} />
            </Press>
          </V>
        )}

        {report ? (
          <PracticeSummary answers={answers} onMore={report === 'left' && !limit ? () => setReport(null) : undefined} onDone={leave} />
        ) : limit ? (
          <Notice message={limit} action="See Pro plans" onPress={go('plans')} />
        ) : !set ? (
          <Notice message={error} action="Try again" onPress={() => load(1)} />
        ) : !q ? (
          <Notice message={source ? 'Nothing to go over right now.' : 'No questions for this subject yet.'} action="Back" onPress={back('practice')} />
        ) : (
          <>
            <ScrollView key={q.question_id} style={s.grow} contentContainerStyle={s.body}>
              <QuestionBody q={{ ...q, text: q.question_text }} lang={lang} second={second} />
              <Options
                options={q.options.map((o) => ({ ...o, text: o.option_text }))}
                lang={lang}
                picked={picked}
                correctId={checked ? q.options.find((o) => o.is_correct)?.option_id : null}
                onPick={setPicked}
              />
              {explanation?.detailed_solution || explanation?.common_mistake ? (
                <V style={s.card}>
                  <T style={s.title}>Explanation</T>
                  {explanation.detailed_solution ? <T style={s.explain}>{explanation.detailed_solution}</T> : null}
                  {explanation.common_mistake ? <T style={s.sub}>{`Common trap: ${explanation.common_mistake}`}</T> : null}
                </V>
              ) : null}
            </ScrollView>
            {error ? <T style={s.error}>{error}</T> : null}
            <V style={s.footer}>
              <Press
                style={[s.button, (saving || (!checked && !picked)) && s.off]}
                disabled={saving || (!checked && !picked)}
                onPress={checked ? next : check}
              >
                <T style={s.buttonText}>{!checked ? 'Check answer' : last && set.page >= set.pages ? 'Finish' : 'Next question'}</T>
              </Press>
            </V>
          </>
        )}
        <ReadingSheet visible={reading} onClose={() => setReading(false)} secondName={second === 'en' ? null : SHORT_NAME[second]} />
        <ReportSheet questionId={reporting} about={[title, q?.source_year].filter(Boolean).join(' · ')} onClose={() => setReporting(null)} />
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  grow: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 8, backgroundColor: c.sf },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  sub: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  untimed: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.mut, marginRight: 8 },
  tools: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 6, backgroundColor: c.sf, borderBottomWidth: 1, borderBottomColor: c.ln },
  body: { padding: 20, gap: 12 },
  card: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, padding: 16, gap: 8 },
  explain: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, lineHeight: 26 },
  error: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.badInk, textAlign: 'center', paddingHorizontal: 16 },
  footer: { padding: 16 },
  button: { height: 52, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  off: { opacity: 0.4 },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
