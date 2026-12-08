import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back } from '../../ui/nav';
import { Art_34f6c7, Art_6b6f45, Art_a3b103 } from '../../ui/art';

export default function SearchEmptyScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s18}><V style={s.s3}><Press style={s.s0} onPress={back('search')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s1}><T style={s.s2}>{"harappan drainage sytem"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s16} contentContainerStyle={s.s17}><V style={s.s8}><V style={s.s4}><Art_6b6f45 /></V><T style={s.s5}>{"No questions match that"}</T><T style={s.s6}>{"Did you mean "}<T style={s.s7}>{"harappan drainage system"}</T>{"?"}{"\n"}{"Or try fewer words, like “Harappan”."}</T></V><V style={s.s10}><T style={s.s9}>{"Recent searches"}</T><V /></V><V style={s.s13}><Art_a3b103 /><V style={s.s12}><T style={s.s11}>{"Ramsar sites"}</T></V></V><V style={s.s13}><Art_a3b103 /><V style={s.s12}><T style={s.s11}>{"Article 280"}</T></V></V><V style={s.s15}><Art_a3b103 /><V style={s.s12}><T style={s.s14}>{"रेपो दर"}</T></V></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { flex: 1, height: 48, borderWidth: 2, borderColor: c.pri, borderRadius: 14, backgroundColor: c.sf, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center' },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s3: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s4: { width: 72, height: 72, borderRadius: 999, backgroundColor: c.sf2, alignItems: 'center', justifyContent: 'center' },
  s5: { fontFamily: 'Manrope_800ExtraBold', fontSize: 18, color: c.ink, textAlign: 'center' },
  s6: { fontFamily: 'Manrope_400Regular', fontSize: 14, color: c.ink2, lineHeight: 21, textAlign: 'center' },
  s7: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk, lineHeight: 21, textAlign: 'center', textDecorationLine: 'underline' },
  s8: { gap: 10, paddingTop: 40, alignItems: 'center' },
  s9: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s10: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s11: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s12: { flex: 1, minWidth: 0, flexShrink: 1 },
  s13: { minHeight: 52, gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s14: { fontFamily: 'Mukta_700Bold', fontSize: 15, color: c.ink },
  s15: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s16: { flex: 1, minHeight: 0 },
  s17: { paddingVertical: 8, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s18: { backgroundColor: c.bg, flex: 1 },
}));
