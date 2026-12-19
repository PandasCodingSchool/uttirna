import { ActivityIndicator } from 'react-native';
import { makeStyles, useTheme } from '../theme';
import { Press, T, V } from './primitives';

/** A centred spinner, or a message with an optional button. */
export function Notice({ message, action, onPress }: { message?: string | null; action?: string; onPress?: () => void }) {
  const s = useStyles();
  const { colors } = useTheme();
  return (
    <V style={s.wrap}>
      {message ? <T style={s.text}>{message}</T> : <ActivityIndicator size="large" color={colors.pri} />}
      {message && action ? (
        <Press style={s.button} onPress={onPress}>
          <T style={s.buttonText}>{action}</T>
        </Press>
      ) : null}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  text: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center', lineHeight: 22 },
  button: { height: 48, paddingHorizontal: 28, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
