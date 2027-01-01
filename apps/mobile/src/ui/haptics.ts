import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// A phone without a vibrator, or the web build, must never turn a tap into an error.
const run = (effect: () => Promise<void>) => {
  if (Platform.OS === 'web') return;
  effect().catch(() => {});
};

/** Choosing an answer, ticking a task. */
export const tapFeedback = () =>
  run(() => (Platform.OS === 'android' ? Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Context_Click) : Haptics.selectionAsync()));

/** Submitting a test, finishing something. */
export const doneFeedback = () =>
  run(() =>
    Platform.OS === 'android'
      ? Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Confirm)
      : Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  );
