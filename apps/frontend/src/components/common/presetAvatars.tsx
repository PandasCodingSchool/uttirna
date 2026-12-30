import type { ReactNode } from 'react';

/** Built-in avatars. A chosen one is stored in profile_image as "avatar:<id>". */
export const AVATAR_PREFIX = 'avatar:';

const art = (stroke: string, children: ReactNode) => (
  <svg viewBox="0 0 24 24" width="56%" height="56%" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const PRESET_AVATARS: { id: string; label: string; bg: string; icon: ReactNode }[] = [
  { id: 'staircase', label: 'Staircase', bg: '#E1F1EF', icon: art('#1F7F77', <><path d="M4 18h5v-5h5V8h5" /><circle cx="19" cy="4" r="1.6" fill="#F2B84B" stroke="none" /></>) },
  { id: 'sunrise', label: 'Sunrise', bg: '#FDF1D8', icon: art('#B07A12', <><path d="M3 18h18M7 18a5 5 0 0110 0M12 6v3M4.5 10.5l2 2M19.5 10.5l-2 2" /></>) },
  { id: 'mountain', label: 'Mountain', bg: '#E4F3EA', icon: art('#1E7A4C', <path d="M3 19l6-11 4 6 2-3 6 8z" />) },
  { id: 'compass', label: 'Compass', bg: '#EEF3F5', icon: art('#3E5260', <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>) },
  { id: 'lotus', label: 'Lotus', bg: '#FBEAE8', icon: art('#B3261E', <path d="M12 6c3 3 3 8 0 11-3-3-3-8 0-11zM4 11c4 0 7 2 8 6-4 0-7-2-8-6zM20 11c-4 0-7 2-8 6 4 0 7-2 8-6z" />) },
  { id: 'target', label: 'Target', bg: '#E1F1EF', icon: art('#155C56', <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>) },
  { id: 'lamp', label: 'Lamp', bg: '#10222C', icon: art('#F2B84B', <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 11c.5.5.5 1 .5 1.5h6c0-.5 0-1 .5-1.5A6 6 0 0012 3z" />) },
  { id: 'wave', label: 'Wave', bg: '#FDF1D8', icon: art('#7A4F00', <path d="M3 10c3-3 6 3 9 0s6 3 9 0M3 16c3-3 6 3 9 0s6 3 9 0" />) },
];

export const findPresetAvatar = (value: unknown) =>
  typeof value === 'string' && value.startsWith(AVATAR_PREFIX)
    ? PRESET_AVATARS.find((a) => a.id === value.slice(AVATAR_PREFIX.length))
    : undefined;
