import { Href, router } from 'expo-router';
import { ScrollView } from 'react-native';
import screens from '../screens.json';
import { makeStyles, ThemeMode, useTheme } from '../theme';
import { Press, Screen, T, V } from '../ui/primitives';

/** Development aid: open any screen of the design directly, in either theme. */
export default function Gallery() {
  const s = useStyles();
  const { mode, setMode } = useTheme();
  const groups = [...new Set(screens.map(([group]) => group))];
  return (
    <Screen>
      <ScrollView contentContainerStyle={s.content}>
        <T style={s.title}>All screens</T>
        <V style={s.row}>
          {(['system', 'light', 'dark'] as ThemeMode[]).map((m) => (
            <Press key={m} style={[s.chip, mode === m && s.chipOn]} onPress={() => setMode(m)}>
              <T style={[s.text, mode === m && s.textOn]}>{m}</T>
            </Press>
          ))}
        </V>
        {groups.map((group) => (
          <V key={group}>
            <T style={s.heading}>{group}</T>
            <V style={s.row}>
              {screens.filter(([g]) => g === group).map(([, name]) => (
                <Press key={name} style={s.chip} onPress={() => router.push(`/${name}` as Href)}>
                  <T style={s.text}>{name}</T>
                </Press>
              ))}
            </V>
          </V>
        ))}
      </ScrollView>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  content: { padding: 20, gap: 12 },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 26, color: c.ink },
  heading: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, marginBottom: 8, textTransform: 'capitalize' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: c.ln2, backgroundColor: c.sf },
  chipOn: { backgroundColor: c.pri, borderColor: c.pri },
  text: { fontFamily: 'Manrope_600SemiBold', fontSize: 13, color: c.ink },
  textOn: { color: c.onPri },
}));
