import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { makeStyles } from '../theme';
import { V } from './primitives';

/** Grey cards that pulse where content is about to appear. */
export function Skeleton() {
  const s = useStyles();
  const fade = useSharedValue(1);
  useEffect(() => {
    fade.set(withRepeat(withTiming(0.45, { duration: 700 }), -1, true));
  }, [fade]);
  const style = useAnimatedStyle(() => ({ opacity: fade.get() }));
  return (
    <Animated.View style={[s.wrap, style]} accessible accessibilityLabel="Loading" accessibilityRole="progressbar">
      {[110, 72, 72].map((height, i) => (
        <V key={i} style={[s.card, { height }]}>
          <V style={[s.line, { width: '55%' }]} />
          <V style={[s.line, { width: '80%' }]} />
        </V>
      ))}
    </Animated.View>
  );
}

const useStyles = makeStyles((c) => ({
  wrap: { alignSelf: 'stretch', gap: 12 },
  card: { borderRadius: 16, backgroundColor: c.sf, borderWidth: 1, borderColor: c.ln, padding: 16, gap: 10, justifyContent: 'center' },
  line: { height: 10, borderRadius: 5, backgroundColor: c.sf2 },
}));
