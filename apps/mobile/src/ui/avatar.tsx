import { Image } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { makeStyles } from '../theme';
import { T, V } from './primitives';

/** Built-in avatars, the same set as the web app. A chosen one is stored in profile_image as "avatar:<id>". */
export const AVATARS = [
  { id: 'staircase', label: 'Staircase', bg: '#E1F1EF', ink: '#1F7F77', d: 'M4 18h5v-5h5V8h5' },
  { id: 'sunrise', label: 'Sunrise', bg: '#FDF1D8', ink: '#B07A12', d: 'M3 18h18M7 18a5 5 0 0110 0M12 6v3M4.5 10.5l2 2M19.5 10.5l-2 2' },
  { id: 'mountain', label: 'Mountain', bg: '#E4F3EA', ink: '#1E7A4C', d: 'M3 19l6-11 4 6 2-3 6 8z' },
  { id: 'compass', label: 'Compass', bg: '#EEF3F5', ink: '#3E5260', d: 'M12 3a9 9 0 100 18 9 9 0 000-18zM15.5 8.5l-2 5-5 2 2-5z' },
  { id: 'lotus', label: 'Lotus', bg: '#FBEAE8', ink: '#B3261E', d: 'M12 6c3 3 3 8 0 11-3-3-3-8 0-11zM4 11c4 0 7 2 8 6-4 0-7-2-8-6zM20 11c-4 0-7 2-8 6 4 0 7-2 8-6z' },
  { id: 'target', label: 'Target', bg: '#E1F1EF', ink: '#155C56', d: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7a5 5 0 100 10 5 5 0 000-10zM12 11a1 1 0 100 2 1 1 0 000-2z' },
  { id: 'lamp', label: 'Lamp', bg: '#10222C', ink: '#F2B84B', d: 'M9 18h6M10 21h4M12 3a6 6 0 00-3.5 11c.5.5.5 1 .5 1.5h6c0-.5 0-1 .5-1.5A6 6 0 0012 3z' },
  { id: 'wave', label: 'Wave', bg: '#FDF1D8', ink: '#7A4F00', d: 'M3 10c3-3 6 3 9 0s6 3 9 0M3 16c3-3 6 3 9 0s6 3 9 0' },
];

const initialsOf = (name?: string | null) =>
  (name ?? '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

/** A preset, an uploaded or Google photo, an emoji, or else the student's initials. */
export function Avatar({ image, name, size = 52 }: { image?: string | null; name?: string | null; size?: number }) {
  const s = useStyles();
  const round = { width: size, height: size, borderRadius: size / 2 };
  const preset = image?.startsWith('avatar:') ? AVATARS.find((a) => a.id === image.slice(7)) : undefined;
  if (preset) {
    return (
      <V style={[s.circle, round, { backgroundColor: preset.bg }]}>
        <Svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke={preset.ink} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <Path d={preset.d} />
          {preset.id === 'staircase' ? <Circle cx="19" cy="4" r="1.6" fill="#F2B84B" stroke="none" /> : null}
        </Svg>
      </V>
    );
  }
  if (image && /^(https?:|data:image\/)/.test(image)) return <Image source={{ uri: image }} style={round} />;
  return (
    <V style={[s.circle, round]}>
      <T style={[s.initials, { fontSize: size * 0.35 }]}>{image && image.length <= 4 ? image : initialsOf(name)}</T>
    </V>
  );
}

const useStyles = makeStyles((c) => ({
  circle: { backgroundColor: c.mist, alignItems: 'center', justifyContent: 'center' },
  initials: { fontFamily: 'Manrope_800ExtraBold', color: c.priInk },
}));
