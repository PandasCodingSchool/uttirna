import { makeStyles } from '../../theme';
import { Screen, T, V } from '../../ui/primitives';
import { Art_92d82e, Art_e744c8 } from '../../ui/art';

export default function EntrySplashScreen() {
  const s = useStyles();
  return (
    <Screen top="bg" bottom="bg">
      <V style={s.s5}><V style={s.s0}><Art_e744c8 /></V><Art_92d82e /><T style={s.s1}>{"uttirna"}</T><T style={s.s2}>{"उत्तीर्ण"}</T><V style={s.s3}><T style={s.s4}>{"Your path to passing."}</T></V></V>
    </Screen>
  );
}

const useStyles = makeStyles((c) => ({
  s0: { position: 'absolute', left: -30, bottom: -40 },
  s1: { fontFamily: 'Manrope_800ExtraBold', fontSize: 40, color: c.ink, letterSpacing: -1.2, marginTop: 18 },
  s2: { fontFamily: 'Mukta_600SemiBold', fontSize: 22, color: c.pri, marginTop: 2 },
  s3: { position: 'absolute', bottom: 56 },
  s4: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2 },
  s5: { backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center', flex: 1 },
}));
