import { useEffect, useState } from 'react';
import Svg, { Path } from 'react-native-svg';
import { addBookmark, listBookmarks, removeBookmark } from '../api/library';
import { useTheme } from '../theme';
import { Press } from './primitives';

/** Saves or removes the question on screen. */
export function BookmarkButton({ questionId }: { questionId: string }) {
  const { colors: c } = useTheme();
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // The newest 100 are enough to mark the button; adding one twice is harmless.
    listBookmarks({ limit: 100 }).then(
      ({ items }) => setSaved((now) => ({ ...Object.fromEntries(items.map((b) => [b.question_id, true])), ...now })),
      () => {},
    );
  }, []);

  const on = !!saved[questionId];
  const toggle = async () => {
    setBusy(true);
    setSaved((now) => ({ ...now, [questionId]: !on }));
    try {
      await (on ? removeBookmark(questionId) : addBookmark(questionId));
    } catch {
      setSaved((now) => ({ ...now, [questionId]: on }));
    }
    setBusy(false);
  };

  return (
    <Press
      style={{ width: 40, height: 44, alignItems: 'center', justifyContent: 'center' }}
      onPress={toggle}
      disabled={busy}
      accessibilityLabel={on ? 'Remove bookmark' : 'Bookmark'}
      accessibilityState={{ selected: on }}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill={on ? c.priInk : 'none'} stroke={on ? c.priInk : c.ink} strokeWidth={1.8} strokeLinejoin="round">
        <Path d="M6 4h12v16l-6-4-6 4z" />
      </Svg>
    </Press>
  );
}
