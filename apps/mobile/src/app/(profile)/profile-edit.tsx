import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Field, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_0b39b4, Art_34f6c7, Art_5005c9, Art_68e8b5 } from '../../ui/art';

export default function ProfileEditScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s42}><V style={s.s5}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s2}><T style={s.s1} numberOfLines={1}>{"Profile"}</T></V><Press style={s.s3} onPress={go('more')}><T style={s.s4}>{"Save"}</T></Press></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s40} contentContainerStyle={s.s41}><V style={s.s8}><T style={s.s6}>{"Full name"}</T><Field style={s.s7} defaultValue={"Aarti Kulkarni"} /></V><V style={s.s8}><T style={s.s6}>{"Username"}</T><Field style={s.s9} defaultValue={"aarti_k"} /><V style={s.s10}><T style={s.s11}>{"Available"}</T></V></V><V style={s.s17}><V style={s.s15}><V style={s.s8}><T style={s.s6}>{"State"}</T><Press style={s.s13}><T style={s.s12}>{"Maharashtra"}</T><Art_5005c9 /></Press></V></V><V style={s.s15}><V style={s.s8}><T style={s.s6}>{"Second language"}</T><Press style={s.s13}><T style={s.s14}>{"हिंदी"}</T><Art_5005c9 /></Press></V></V></V><V style={s.s21}><T style={s.s18}>{"Exam targets"}</T><V><V style={s.s19}><T style={s.s20}>{"+ Add"}</T></V></V></V><V style={s.s28}><V style={s.s27}><V style={s.s24}><T style={s.s22}>{"UPSC CSE · Prelims 2027"}</T><T style={s.s23}>{"Main target"}</T></V><V style={s.s25}><T style={s.s26}>{"Main"}</T></V></V></V><V style={s.s29}><T style={s.s22}>{"MPSC Rajyaseva · 2027"}</T><T style={s.s23}>{"Backup"}</T></V><V><T style={s.s30}>{"On leaderboards, show"}</T><V style={s.s35}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s31} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s32}>{"Username"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s33} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s34}>{"Username"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s31} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s32}>{"Full name"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s33} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s34}>{"Full name"}</T></Press>)}</V></V><Press style={s.s39} onPress={go('self-rating')}><V style={s.s36}><Art_0b39b4 /></V><V style={s.s2}><T style={s.s37}>{"Rate yourself by subject"}</T><T style={s.s38}>{"Helps us put weak topics first"}</T></V><Art_68e8b5 /></Press></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { flex: 1, minWidth: 0, flexShrink: 1 },
  s3: { marginRight: 12, minHeight: 44, flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  s4: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.priInk },
  s5: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s6: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink },
  s7: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s8: { gap: 6 },
  s9: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 2, borderColor: c.pri, borderRadius: 12, backgroundColor: c.sf, fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s10: { gap: 6, flexDirection: 'row', alignItems: 'center' },
  s11: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut },
  s12: { fontFamily: 'Manrope_400Regular', fontSize: 16, color: c.ink },
  s13: { height: 52, width: '100%', paddingHorizontal: 14, borderWidth: 1, borderColor: c.ln2, borderRadius: 12, backgroundColor: c.sf, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  s14: { fontFamily: 'Mukta_400Regular', fontSize: 16, color: c.ink, flexShrink: 1 },
  s15: { flex: 1, minWidth: 0 },
  s16: { flexDirection: 'row', gap: 10 },
  s17: { gap: 10, flexDirection: 'row' },
  s18: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, flexShrink: 1 },
  s19: { minHeight: 32, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s20: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.priInk },
  s21: { gap: 12, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  s22: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink },
  s23: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s24: { flex: 1 },
  s25: { gap: 4, height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center' },
  s26: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.priInk },
  s27: { gap: 10, flexDirection: 'row', alignItems: 'center' },
  s28: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, gap: 8 },
  s29: { backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 14, gap: 2 },
  s30: { fontFamily: 'Manrope_700Bold', fontSize: 14, color: c.ink, marginBottom: 8 },
  s31: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s32: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s33: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s34: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s35: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s36: { width: 40, height: 40, borderRadius: 12, backgroundColor: c.mist, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s37: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s38: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.mut, marginTop: 1 },
  s39: { minHeight: 52, gap: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' },
  s40: { flex: 1, minHeight: 0 },
  s41: { paddingVertical: 8, paddingHorizontal: 20, gap: 14, flexGrow: 1 },
  s42: { backgroundColor: c.bg, flex: 1 },
}));
