import { useState } from 'react';
import { ScrollView } from 'react-native';
import { makeStyles, useTheme } from '../../theme';
import { Screen, Press, T, V } from '../../ui/primitives';
import { back, go } from '../../ui/nav';
import { Art_34f6c7, Art_86491c, Art_885959, Art_ec9589 } from '../../ui/art';

export default function LeaderboardScreen() {
  const s = useStyles();
  const { colors: c } = useTheme();
  const [g0, set_g0] = useState(0);
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s26}><V style={s.s4}><Press style={s.s0} onPress={back('more')} accessibilityLabel={"Back"}><Art_34f6c7 color={c.ink} /></Press><V style={s.s3}><T style={s.s1} numberOfLines={1}>{"Leaderboard"}</T><T style={s.s2} numberOfLines={1}>{"UPSC CSE · this month"}</T></V><Press style={s.s0} onPress={go('profile-edit')} accessibilityLabel={"Leaderboard settings"}><Art_ec9589 color={c.ink} /></Press></V><V style={s.s10}><V style={s.s9}>{g0 === 0 ? (<Press onPress={() => set_g0(0)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"National"}</T></Press>) : (<Press onPress={() => set_g0(0)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"National"}</T></Press>)}{g0 === 1 ? (<Press onPress={() => set_g0(1)} style={s.s5} accessibilityRole="button" accessibilityState={{ selected: true }}><T style={s.s6}>{"Maharashtra"}</T></Press>) : (<Press onPress={() => set_g0(1)} style={s.s7} accessibilityRole="button" accessibilityState={{ selected: false }}><T style={s.s8}>{"Maharashtra"}</T></Press>)}</V></V><ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.s24} contentContainerStyle={s.s25}><V style={s.s20}><V style={s.s11}><T style={s.s12}>{"#1,204"}</T></V><V style={s.s13}><T style={s.s14}>{"YO"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"You · aarti_k"}</T><T style={s.s2} numberOfLines={1}>{"68% accuracy"}</T></V><V style={s.s19}><T style={s.s16}>{"4,820 XP"}</T><V style={s.s18}><Art_885959 /><T style={s.s17}>{"38 today"}</T></V></V></V><V style={s.s21}><V style={s.s11}><T style={s.s12}>{"1"}</T></V><V style={s.s13}><T style={s.s14}>{"PR"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"priya_ias"}</T><T style={s.s2} numberOfLines={1}>{"Delhi"}</T></V><V style={s.s19}><T style={s.s16}>{"9,820"}</T><V style={s.s18}><Art_885959 /><T style={s.s17}>{"0"}</T></V></V></V><V style={s.s21}><V style={s.s11}><T style={s.s12}>{"2"}</T></V><V style={s.s13}><T style={s.s14}>{"SH"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"shubham.upsc"}</T><T style={s.s2} numberOfLines={1}>{"Bihar"}</T></V><V style={s.s19}><T style={s.s16}>{"9,640"}</T><V style={s.s18}><Art_885959 /><T style={s.s17}>{"2"}</T></V></V></V><V style={s.s21}><V style={s.s11}><T style={s.s12}>{"3"}</T></V><V style={s.s13}><T style={s.s14}>{"KA"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"kavya_reads"}</T><T style={s.s2} numberOfLines={1}>{"Karnataka"}</T></V><V style={s.s19}><T style={s.s16}>{"9,515"}</T><V style={s.s18}><Art_86491c /><T style={s.s22}>{"1"}</T></V></V></V><V style={s.s21}><V style={s.s11}><T style={s.s12}>{"4"}</T></V><V style={s.s13}><T style={s.s14}>{"MA"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"mahesh2027"}</T><T style={s.s2} numberOfLines={1}>{"Maharashtra"}</T></V><V style={s.s19}><T style={s.s16}>{"9,402"}</T><V style={s.s18}><Art_885959 /><T style={s.s17}>{"5"}</T></V></V></V><V style={s.s21}><V style={s.s11}><T style={s.s12}>{"5"}</T></V><V style={s.s13}><T style={s.s14}>{"TA"}</T></V><V style={s.s3}><T style={s.s15} numberOfLines={1}>{"tanvi.p"}</T><T style={s.s2} numberOfLines={1}>{"Gujarat"}</T></V><V style={s.s19}><T style={s.s16}>{"9,288"}</T><V style={s.s18}><Art_86491c /><T style={s.s22}>{"2"}</T></V></V></V><V style={s.s23}><T style={s.s2}>{"Shown as usernames. Change how you appear in Settings."}</T></V></ScrollView></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { width: 44, height: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 16, color: c.ink },
  s2: { fontFamily: 'Manrope_400Regular', fontSize: 12, color: c.mut },
  s3: { flex: 1, minWidth: 0, flexShrink: 1 },
  s4: { gap: 4, paddingTop: 10, paddingRight: 8, paddingBottom: 6, paddingLeft: 8, backgroundColor: c.bg, flexShrink: 0, flexDirection: 'row', alignItems: 'center' },
  s5: { flex: 1, height: 36, borderRadius: 10, backgroundColor: c.sf, boxShadow: `0px 1px 3px ${c.shadow}`, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s6: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink, textAlign: 'center' },
  s7: { flex: 1, height: 36, borderRadius: 10, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  s8: { fontFamily: 'Manrope_400Regular', fontSize: 13, color: c.ink2, textAlign: 'center' },
  s9: { gap: 2, padding: 3, borderRadius: 13, backgroundColor: c.sf2, flexDirection: 'row' },
  s10: { flexShrink: 0, paddingTop: 4, paddingRight: 20, paddingBottom: 10, paddingLeft: 20 },
  s11: { minWidth: 36, flexShrink: 0 },
  s12: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.ink, textAlign: 'center' },
  s13: { width: 36, height: 36, borderRadius: 999, backgroundColor: c.sf2, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  s14: { fontFamily: 'Manrope_800ExtraBold', fontSize: 13, color: c.ink },
  s15: { fontFamily: 'Manrope_700Bold', fontSize: 15, color: c.ink },
  s16: { fontFamily: 'Manrope_800ExtraBold', fontSize: 14, color: c.ink, textAlign: 'right' },
  s17: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.okInk, textAlign: 'right' },
  s18: { gap: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  s19: { flexShrink: 0 },
  s20: { gap: 12, minHeight: 56, backgroundColor: c.mist, borderRadius: 14, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center' },
  s21: { gap: 12, minHeight: 56, borderBottomWidth: 1, borderBottomColor: c.ln, flexDirection: 'row', alignItems: 'center' },
  s22: { fontFamily: 'Manrope_700Bold', fontSize: 12, color: c.badInk, textAlign: 'right' },
  s23: { paddingTop: 8 },
  s24: { flex: 1, minHeight: 0 },
  s25: { paddingHorizontal: 20, gap: 0, flexGrow: 1 },
  s26: { backgroundColor: c.bg, flex: 1 },
}));
