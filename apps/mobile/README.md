# Uttirna mobile app

Expo (React Native) app built from the Uttirna design.

## Run

```bash
cd apps/mobile
npm install
npx expo start        # then press `a` for Android, or scan the QR code with Expo Go
```

`/gallery` lists every screen and switches theme: open `exp://<host>:8081/--/gallery` in Expo Go.

## Layout

| Path | Contents |
| --- | --- |
| `src/app/(group)/` | One file per design screen, grouped as the design pages are |
| `src/theme/` | Colour tokens (light and dark), fonts, `makeStyles` |
| `src/ui/` | Shared primitives, tab bar, navigation helpers, icons and drawings |
| `src/screens.json` | Screen list used by the root navigator and the gallery |

The screens were generated from the design markup and are now ordinary source files: edit them directly.

## Status

UI only. All content is the design's sample data; nothing calls the ExamPlanner backend yet. Sign-in, payments,
timers, search, sliders and steppers are visual only. Selectable options, chips, switches, the theme setting and
navigation work.
