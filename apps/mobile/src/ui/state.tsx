import { makeStyles } from '../theme';
import { Press, T, V } from './primitives';
import { Skeleton } from './skeleton';

/** Placeholder cards while loading, or a message with an optional button. */
export function Notice({ message, action, onPress }: { message?: string | null; action?: string; onPress?: () => void }) {
  const s = useStyles();
  if (!message) {
    return (
      <V style={s.loading}>
        <Skeleton />
      </V>
    );
  }
  return (
    <V style={s.wrap}>
      <T style={s.text}>{message}</T>
      {action ? (
        <Press style={s.button} onPress={onPress}>
          <T style={s.buttonText}>{action}</T>
        </Press>
      ) : null}
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  loading: { flex: 1, alignSelf: 'stretch', padding: 16 },
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  text: { fontFamily: 'Manrope_400Regular', fontSize: 15, color: c.ink2, textAlign: 'center', lineHeight: 22 },
  button: { height: 48, paddingHorizontal: 28, borderRadius: 14, backgroundColor: c.pri, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontFamily: 'Manrope_800ExtraBold', fontSize: 15, color: c.onPri },
}));
