import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView } from 'react-native';
import { assetUrl, getSolution, inLanguage, Solution } from '../../api/questions';
import { GUEST_SET_SIZE, useGuest } from '../../auth/guest';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_194f3a, Art_32d8b0, Art_e02685 } from '../../ui/art';

const SHORT = { en: 'EN', hi: 'हिं', mr: 'मरा' };

export default function GuestQuestionScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const { language, questions, answers, loading, error, start, answer } = useGuest();
  const [index, setIndex] = useState(0);
  const [inEnglish, setInEnglish] = useState(false);
  const [loaded, setLoaded] = useState<{ key: string; solution: Solution } | null>(null);

  const [broken, setBroken] = useState<string[]>([]);

  const q = questions[index];
  const given = q ? answers[q.question_id] : undefined;
  const lang = inEnglish ? 'en' : language;
  const key = q && given ? `${q.question_id}:${lang}` : '';

  useEffect(() => {
    if (!key) return;
    const [id] = key.split(':');
    // A missing explanation must not block practice: show none.
    getSolution(id, lang).then(
      (solution) => setLoaded({ key, solution }),
      () => setLoaded({ key, solution: {} }),
    );
  }, [key, lang]);

  const next = () => {
    if (index + 1 < questions.length) setIndex(index + 1);
    else router.replace('/guest-score');
  };

  const solution = loaded && loaded.key === key ? loaded.solution.explanation : undefined;
  const subject = (q?.hierarchy?.find((h) => h.is_primary) ?? q?.hierarchy?.[0])?.subject_name;

  return (
    <Screen top="sf" bottom="bg">
      <V style={s.s46}>
        <V style={s.s11}>
          <Press style={s.s0} onPress={back('guest-language')} accessibilityLabel="Exit practice">
            <Art_e02685 color={c.ink} />
          </Press>
          <V style={s.s3}>
            <T style={s.s1}>{q ? `Practice · ${index + 1} of ${questions.length}` : 'Practice'}</T>
            {q ? <T style={s.s2}>{[subject, q.exam_type, q.source_year].filter(Boolean).join(' · ')}</T> : null}
          </V>
          {language !== 'en' ? (
            <V style={s.s10} accessibilityLabel="Question language">
              {([true, false] as const).map((english) => {
                const on = english === inEnglish;
                return (
                  <Press key={String(english)} onPress={() => setInEnglish(english)} style={on ? s.s4 : s.s6} accessibilityState={{ selected: on }}>
                    <T style={on ? s.s8 : s.s9}>{SHORT[english ? 'en' : language]}</T>
                  </Press>
                );
              })}
            </V>
          ) : null}
        </V>
        <V style={s.s17}>
          {Array.from({ length: questions.length || GUEST_SET_SIZE }, (_, i) => (
            <V key={i} style={s.s15}>
              <V style={i === index ? s.s13 : i < index ? s.s12 : s.s14} />
            </V>
          ))}
        </V>

        {!q ? (
          <V style={s.note}>
            {loading ? (
              <ActivityIndicator size="large" color={c.pri} />
            ) : (
              <>
                <T style={s.noteText}>{error ?? 'No practice questions are available yet. Please check back soon.'}</T>
                <Press style={[s.s43, s.retry]} onPress={() => start()}>
                  <T style={s.s44}>Try again</T>
                </Press>
              </>
            )}
          </V>
        ) : (
          <>
            <ScrollView key={q.question_id} showsVerticalScrollIndicator={false} style={s.s3} contentContainerStyle={s.s39}>
              {q.passage_text ? <T style={s.s21}>{inLanguage(lang, q.passage_translations, q.passage_text)}</T> : null}
              <T style={s.s18}>{inLanguage(lang, q.translations, q.question_text)}</T>
              {q.assets?.map((a) =>
                a.table_markdown ? (
                  <T key={a.asset_id} style={s.s21}>{a.table_markdown}</T>
                ) : a.url && !broken.includes(a.asset_id) ? (
                  <Image key={a.asset_id} source={{ uri: assetUrl(a.url) }} style={s.image} resizeMode="contain" accessibilityLabel={a.caption ?? 'Question figure'} onError={() => setBroken((ids) => [...ids, a.asset_id])} />
                ) : a.url ? (
                  <T key={a.asset_id} style={s.s36}>The figure for this question couldn’t load.</T>
                ) : null,
              )}
              <V style={s.s32}>
                {q.options.map((o) => {
                  const picked = given?.optionId === o.option_id;
                  const right = !!given && o.is_correct;
                  const wrong = picked && !o.is_correct;
                  return (
                    <Press
                      key={o.option_id}
                      style={right ? s.s31 : wrong ? s.s27 : s.s22}
                      disabled={!!given}
                      onPress={() => answer(q.question_id, { optionId: o.option_id, correct: o.is_correct })}
                      accessibilityState={{ selected: picked }}
                    >
                      <V style={s.s19}>
                        <T style={right ? s.s28 : wrong ? s.s23 : s.s20}>{`(\u200C${o.option_label.toLowerCase()}\u200C)`}</T>
                      </V>
                      <T style={right ? s.s29 : wrong ? s.s24 : [s.s21, s.s3]}>{inLanguage(lang, o.translations, o.option_text)}</T>
                      {right || wrong ? (
                        <V style={s.s26}>
                          {right ? <Art_194f3a color={c.okInk} /> : <Art_32d8b0 color={c.badInk} />}
                          <T style={right ? s.s30 : s.s25}>{right ? 'Correct' : 'Your answer'}</T>
                        </V>
                      ) : null}
                    </Press>
                  );
                })}
              </V>
              {solution?.detailed_solution || solution?.common_mistake ? (
                <V style={s.s38}>
                  <T style={s.s33}>Explanation</T>
                  {solution.detailed_solution ? <T style={s.s34}>{solution.detailed_solution}</T> : null}
                  {solution.common_mistake ? (
                    <V style={s.s35}>
                      <T style={s.s36}>
                        <T style={s.s37}>Common trap:</T> {solution.common_mistake}
                      </T>
                    </V>
                  ) : null}
                </V>
              ) : null}
            </ScrollView>
            <V style={s.s40}>
              <T style={s.s41}>Guest mode: your answers aren’t saved.</T>
            </V>
            <V style={s.s45}>
              <Press style={[s.s43, !given && s.waiting]} disabled={!given} onPress={next}>
                <T style={s.s44}>{index + 1 < questions.length ? 'Next question' : 'See my score'}</T>
              </Press>
            </V>
          </>
        )}
      </V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1 },
  s4: { height: 34, minWidth: 48, borderRadius: 16, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.onPri, textAlign: 'center' },
  s6: { height: 34, minWidth: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  s7: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s8: { fontFamily: 'Mukta_700Bold', fontSize: 15, color: c.onPri, textAlign: 'center' },
  s9: { fontFamily: 'Mukta_600SemiBold', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s10: { backgroundColor: c.sf2, borderRadius: 18, padding: 3, marginRight: 4, flexDirection: 'row', flexShrink: 1 },
  s11: { gap: 6, paddingTop: 10, paddingRight: 8, paddingBottom: 4, paddingLeft: 8, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s12: { height: 5, borderRadius: 3, backgroundColor: c.pri },
  s13: { height: 5, borderRadius: 3, backgroundColor: c.ink },
  s14: { height: 5, borderRadius: 3, backgroundColor: c.ln },
  s15: { flex: 1, minWidth: 0 },
  s16: { flexDirection: 'row', gap: 4 },
  s17: { gap: 4, paddingRight: 16, paddingBottom: 10, paddingLeft: 16, backgroundColor: c.sf, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row' },
  s18: { fontFamily: 'Mukta_400Regular', fontSize: 19, color: c.ink, lineHeight: 30 },
  s19: { width: 26 },
  s20: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink2 },
  s21: { fontFamily: 'Mukta_400Regular', fontSize: 17, color: c.ink2 },
  s22: { minHeight: 48, gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln, borderRadius: 12, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  s23: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.badInk },
  s24: { fontFamily: 'Mukta_400Regular', fontSize: 17, color: c.ink, flex: 1 },
  s25: { fontFamily: 'Mukta_700Bold', fontSize: 14, color: c.badInk },
  s26: { gap: 4, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s27: { minHeight: 48, gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderWidth: 2, borderColor: c.bad, borderRadius: 12, backgroundColor: c.badT, flexDirection: 'row', alignItems: 'center' },
  s28: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.okInk },
  s29: { fontFamily: 'Mukta_600SemiBold', fontSize: 17, color: c.ink, flex: 1 },
  s30: { fontFamily: 'Mukta_700Bold', fontSize: 14, color: c.okInk },
  s31: { minHeight: 48, gap: 12, paddingVertical: 6, paddingHorizontal: 14, borderWidth: 2, borderColor: c.ok, borderRadius: 12, backgroundColor: c.okT, flexDirection: 'row', alignItems: 'center' },
  s32: { gap: 8 },
  s33: { fontFamily: 'Mukta_700Bold', fontSize: 16, color: c.ink },
  s34: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, lineHeight: 26, marginTop: 4 },
  s35: { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: c.sf2 },
  s36: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s37: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ambInk },
  s38: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16 },
  s39: { paddingTop: 14, paddingRight: 20, paddingBottom: 8, paddingLeft: 20, gap: 10, flexGrow: 1 },
  s40: { paddingTop: 8, paddingRight: 16, paddingLeft: 16 },
  s41: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut, textAlign: 'center' },
  s42: { height: 54, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s43: { flex: 1, height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s44: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
  s45: { gap: 8, paddingTop: 8, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, flexDirection: 'row' },
  s46: { backgroundColor: c.bg, flex: 1 },
  image: { width: '100%', height: 200, borderRadius: 12, backgroundColor: c.sf },
  note: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  noteText: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center', lineHeight: 22 },
  retry: { alignSelf: 'stretch', flex: 0 },
  waiting: { opacity: 0.4 },
}));
