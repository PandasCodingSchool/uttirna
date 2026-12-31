import { useState } from 'react';
import { Image } from 'react-native';
import { assetUrl, inLanguage, Language, Question } from '../api/questions';
import { makeStyles, useTheme } from '../theme';
import { Art_194f3a, Art_32d8b0 } from './art';
import { tapFeedback } from './haptics';
import { Press, T, V } from './primitives';
import { SPACING, useReading } from './reading';

type Body = Pick<Question, 'passage_text' | 'passage_translations' | 'translations' | 'assets'> & { text: string };
type Choice = { option_id: string; option_label: string; text: string; translations?: Record<string, string> };

export const SHORT_NAME: Record<Language, string> = { en: 'EN', hi: 'हिं', mr: 'मरा' };

/** Switches between English and the student's other language. */
export function LanguageToggle({ second, value, onChange }: { second: Language; value: Language; onChange: (l: Language) => void }) {
  const s = useStyles();
  if (second === 'en') return null;
  return (
    <V style={s.toggle} accessibilityLabel="Question language">
      {(['en', second] as Language[]).map((l) => (
        <Press key={l} onPress={() => onChange(l)} style={[s.lang, value === l && s.langOn]} accessibilityState={{ selected: value === l }}>
          <T style={value === l ? s.langTextOn : s.langText}>{SHORT_NAME[l]}</T>
        </Press>
      ))}
    </V>
  );
}

/** Passage, question text and figures. */
export function QuestionBody({ q, lang, second = 'en' }: { q: Body; lang: Language; second?: Language }) {
  const s = useStyles();
  const r = useReading();
  const sized = (size: number) => ({ fontSize: size * r.scale, lineHeight: size * r.scale * SPACING[r.spacing] });
  // "Show both languages": the student's own language sits under the English.
  const under = r.both && lang === 'en' && second !== 'en' ? inLanguage(second, q.translations, q.text) : q.text;
  const [broken, setBroken] = useState<string[]>([]);
  return (
    <>
      {q.passage_text ? <T style={[s.passage, sized(16)]}>{inLanguage(lang, q.passage_translations, q.passage_text)}</T> : null}
      <T style={[s.text, sized(19)]}>{inLanguage(lang, q.translations, q.text)}</T>
      {under !== q.text ? <T style={[s.passage, sized(17)]}>{under}</T> : null}
      {q.assets?.map((a) =>
        a.table_markdown ? (
          <T key={a.asset_id} style={s.passage}>{a.table_markdown}</T>
        ) : a.url && !broken.includes(a.asset_id) ? (
          <Image
            key={a.asset_id}
            source={{ uri: assetUrl(a.url) }}
            style={s.image}
            resizeMode="contain"
            accessibilityLabel={a.caption ?? 'Question figure'}
            onError={() => setBroken((ids) => [...ids, a.asset_id])}
          />
        ) : a.url ? (
          <T key={a.asset_id} style={s.passage}>The figure for this question couldn’t load.</T>
        ) : null,
      )}
    </>
  );
}

/** `correctId` is set once the answer may be shown; until then the choice is only highlighted. */
export function Options({ options, lang, picked, correctId, onPick }: {
  options: Choice[];
  lang: Language;
  picked?: string | null;
  correctId?: string | null;
  onPick: (optionId: string) => void;
}) {
  const s = useStyles();
  const { colors: c } = useTheme();
  const r = useReading();
  const sized = { fontSize: 17 * r.scale, lineHeight: 17 * r.scale * SPACING[r.spacing] };
  return (
    <V style={s.options}>
      {options.map((o) => {
        const chosen = picked === o.option_id;
        const right = !!correctId && o.option_id === correctId;
        const wrong = !!correctId && chosen && !right;
        return (
          <Press
            key={o.option_id}
            style={[s.option, chosen && s.chosen, right && s.right, wrong && s.wrong]}
            disabled={!!correctId}
            onPress={() => {
              tapFeedback();
              onPick(o.option_id);
            }}
            accessibilityRole="radio"
            accessibilityState={{ checked: chosen }}
          >
            <T style={s.label}>{`(\u200C${o.option_label.toLowerCase()}\u200C)`}</T>
            <T style={[s.optionText, sized]}>{inLanguage(lang, o.translations, o.text)}</T>
            {right ? <Art_194f3a color={c.okInk} /> : null}
            {wrong ? <Art_32d8b0 color={c.badInk} /> : null}
          </Press>
        );
      })}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  toggle: { backgroundColor: c.sf2, borderRadius: 18, padding: 3, flexDirection: 'row' },
  lang: { height: 34, minWidth: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  langOn: { backgroundColor: c.pri },
  langText: { fontFamily: 'Mukta_600SemiBold', fontSize: 13, color: c.ink2 },
  langTextOn: { fontFamily: 'Mukta_700Bold', fontSize: 14, color: c.onPri },
  passage: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink2, lineHeight: 26 },
  text: { fontFamily: 'Mukta_400Regular', fontSize: 19, color: c.ink, lineHeight: 30 },
  image: { width: '100%', height: 200, borderRadius: 12, backgroundColor: c.sf },
  options: { gap: 8 },
  option: { minHeight: 48, gap: 12, paddingVertical: 8, paddingHorizontal: 14, borderWidth: 2, borderColor: c.ln, borderRadius: 12, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center' },
  chosen: { borderColor: c.pri },
  right: { borderColor: c.ok, backgroundColor: c.okT },
  wrong: { borderColor: c.bad, backgroundColor: c.badT },
  label: { width: 26, fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink2 },
  optionText: { flex: 1, fontFamily: 'Mukta_400Regular', fontSize: 17, color: c.ink },
}));
