import { ScrollView } from 'react-native';
import { makeStyles } from '../../theme';
import { Screen, T, V } from '../../ui/primitives';
import { TabBar } from '../../ui/TabBar';
import { Art_46ed66 } from '../../ui/art';

export default function HomeLoadingScreen() {
  const s = useStyles();
  return (
    <Screen top="mist" bottom="nav">
      <V style={s.s19}><V style={s.s8}><V style={s.s1}><Art_46ed66 /><T style={s.s0}>{"uttirna"}</T></V><V style={s.s2} /><V style={s.s3} /><V style={s.s7}><V style={s.s5}><V style={s.s4} /></V><V style={s.s5}><V style={s.s4} /></V><V style={s.s5}><V style={s.s4} /></V></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s17} contentContainerStyle={s.s18}><V style={s.s12}><V style={s.s9} /><V style={s.s10} /><V style={s.s11} /></V><V style={s.s13} /><V style={s.s14} /><V style={s.s14} /><V style={s.s14} /><V style={s.s12}><V style={s.s15} /><V style={s.s9} /></V><T style={s.s16}>{"Loading today’s plan…"}</T></ScrollView><TabBar active="home" /></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { fontFamily: 'Manrope_800ExtraBold', fontSize: 21, color: c.ink, letterSpacing: -0.63, flexShrink: 1 },
  s1: { gap: 8, height: 44, flexDirection: 'row', alignItems: 'center' },
  s2: { width: '70%', height: 26, borderRadius: 8, backgroundColor: c.sf2 },
  s3: { width: '50%', height: 14, borderRadius: 7, backgroundColor: c.sf2 },
  s4: { width: '80%', height: 46, borderRadius: 10, backgroundColor: c.sf2 },
  s5: { flex: 1, minWidth: 0 },
  s6: { flexDirection: 'row', gap: 10 },
  s7: { gap: 10, marginTop: 8, flexDirection: 'row' },
  s8: { flexShrink: 0, backgroundColor: c.mist, paddingTop: 12, paddingRight: 20, paddingBottom: 18, paddingLeft: 20, borderBottomRightRadius: 24, borderBottomLeftRadius: 24, gap: 10 },
  s9: { width: '40%', height: 12, borderRadius: 7, backgroundColor: c.sf2 },
  s10: { width: '75%', height: 18, borderRadius: 7, backgroundColor: c.sf2 },
  s11: { width: '55%', height: 12, borderRadius: 7, backgroundColor: c.sf2 },
  s12: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 8 },
  s13: { width: '35%', height: 18, borderRadius: 7, backgroundColor: c.sf2 },
  s14: { width: '100%', height: 40, borderRadius: 10, backgroundColor: c.sf2 },
  s15: { width: '60%', height: 16, borderRadius: 7, backgroundColor: c.sf2 },
  s16: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, textAlign: 'center' },
  s17: { flex: 1, minHeight: 0 },
  s18: { paddingVertical: 16, paddingHorizontal: 20, gap: 12, flexGrow: 1 },
  s19: { backgroundColor: c.bg, flex: 1 },
}));
