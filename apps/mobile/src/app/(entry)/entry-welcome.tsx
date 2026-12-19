import { ScrollView } from 'react-native';
import { makeStyles } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { go } from '../../ui/nav';
import { Art_df72c7 } from '../../ui/art';

export default function EntryWelcomeScreen() {
  const s = useStyles();
  return (
    <Screen top="mist" bottom="bg">
      <V style={s.s15}><ScrollView style={s.s16} contentContainerStyle={s.s17}><V style={s.s1}><V style={s.s0}><Art_df72c7 /></V></V><V style={s.s9}><T style={s.s2}>{"One step closer, every session."}</T><T style={s.s3}>{"Practise real previous-year questions for UPSC, MPSC, BPSC and more. See where your marks slip, and follow a plan that fits your day."}</T><V style={s.s8}><V style={s.s4}><T style={s.s5}>{"English"}</T></V><V style={s.s6}><T style={s.s7}>{"हिंदी"}</T></V><V style={s.s6}><T style={s.s7}>{"मराठी"}</T></V></V></V></ScrollView><V style={s.s14}><Press style={s.s10} onPress={go('entry-auth')}><T style={s.s11}>{"Get started"}</T></Press><Press style={s.s12} onPress={go('entry-signin')}><T style={s.s13}>{"I already have an account"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  s1: { height: 400, backgroundColor: c.mist, borderBottomRightRadius: 32, borderBottomLeftRadius: 32, overflow: 'hidden' },
  s2: { fontFamily: 'Manrope_800ExtraBold', fontSize: 28, color: c.ink, lineHeight: 34, letterSpacing: -0.56 },
  s3: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink2, lineHeight: 25 },
  s4: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, flexShrink: 1 },
  s5: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2 },
  s6: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, flexShrink: 1 },
  s7: { fontFamily: 'Mukta_400Regular', fontSize: 15, color: c.ink2 },
  s8: { gap: 8, marginTop: 4, flexDirection: 'row' },
  s9: { paddingTop: 28, paddingRight: 24, paddingLeft: 24, gap: 12 },
  s10: { height: 52, borderRadius: 14, backgroundColor: c.pri, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s11: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s12: { height: 48, borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s13: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.priInk },
  s14: { paddingTop: 12, paddingRight: 20, paddingBottom: 28, paddingLeft: 20, gap: 8 },
  s15: { backgroundColor: c.bg, flex: 1 },
  s16: { flex: 1 },
  s17: { paddingBottom: 4 },
}));
