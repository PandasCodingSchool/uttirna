import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_17a238, Art_3ea675, Art_8055ac, Art_e02685 } from '../../ui/art';

export default function ChallengeShareScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  return (
    <Screen top="bg" bottom="sf">
      <V style={s.s31}><V style={s.s4}><Press style={s.s0} onPress={back('challenges')} accessibilityLabel={"Close"}><Art_e02685 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Share challenge"}</T><T style={s.s2} numberOfLines={1}>{"Polity sprint"}</T></V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s26} contentContainerStyle={s.s27}><V style={s.s10}><T style={s.s5}>{"Challenge link"}</T><V style={s.s9}><T style={s.s6}>{"uttirna.app/c/PX7K2Q"}</T><V style={s.s7}><T style={s.s8}>{"Copy"}</T></V></V></V><V style={s.s15}><V style={s.s13}><V style={s.s12}><Art_17a238 color={c.ink} /><T style={s.s11}>{"WhatsApp"}</T></V></V><V style={s.s13}><V style={s.s12}><Art_17a238 color={c.ink} /><T style={s.s11}>{"Telegram"}</T></V></V><V style={s.s13}><V style={s.s12}><Art_3ea675 color={c.ink} /><T style={s.s11}>{"Email"}</T></V></V><V style={s.s13}><V style={s.s12}><Art_8055ac color={c.ink} /><T style={s.s11}>{"More"}</T></V></V></V><V style={s.s17}><T style={s.s16}>{"Invite by email"}</T><V /></V><V style={s.s22}><T style={s.s18}>{"Email addresses"}</T><Field style={s.s19} defaultValue={"rohan.verma@gmail.com, "} /><V style={s.s20}><T style={s.s21}>{"Separate with commas"}</T></V></V><V style={s.s25}><V style={s.s23}><T style={s.s24}>{"priya.s@outlook.com ×"}</T></V><V style={s.s23}><T style={s.s24}>{"neha.patil@gmail.com ×"}</T></V></V></ScrollView><V style={s.s30}><Press style={s.s28} onPress={go('challenges')}><T style={s.s29}>{"Send 3 invites"}</T></Press></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.mut },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.priInk, flex: 1 },
  s7: { height: 40, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln2, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s8: { fontFamily: 'Manrope_700Bold', fontSize: 13, color: c.ink },
  s9: { gap: 8, flexDirection: 'row', alignItems: 'center' },
  s10: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 14, paddingHorizontal: 16, gap: 6 },
  s11: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.ink },
  s12: { height: 66, borderRadius: 14, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, gap: 4, alignItems: 'center', justifyContent: 'center' },
  s13: { flex: 1, minWidth: 0 },
  s14: { flexDirection: 'row', gap: 8 },
  s15: { gap: 8, flexDirection: 'row' },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s17: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s18: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s19: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 2, borderColor: c.pri, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s20: { gap: 6, flexDirection: 'row', alignItems: 'center' },
  s21: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s22: { gap: 6 },
  s23: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s24: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.priInk },
  s25: { gap: 8, flexWrap: 'wrap', flexDirection: 'row' },
  s26: { flex: 1, minHeight: 0 },
  s27: { paddingVertical: 8, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s28: { flex: 1, height: 52, paddingHorizontal: 16, borderRadius: 14, backgroundColor: c.pri, gap: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  s29: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.onPri },
  s30: { flexShrink: 0, gap: 8, paddingTop: 10, paddingRight: 16, paddingBottom: 16, paddingLeft: 16, backgroundColor: c.sf, borderTopWidth: 1, borderTopColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s31: { backgroundColor: c.bg, flex: 1 },
}));
