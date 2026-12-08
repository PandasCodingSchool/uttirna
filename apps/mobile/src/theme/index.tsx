import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { ImageStyle, StyleSheet, TextStyle, useColorScheme, ViewStyle } from 'react-native';
import { Colors, dark, light } from './colors';

export type ThemeMode = 'system' | 'light' | 'dark';

const KEY = 'uttirna.theme';
const Ctx = createContext({
  colors: light as Colors,
  isDark: false,
  mode: 'system' as ThemeMode,
  setMode: (_: ThemeMode) => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => (v === 'light' || v === 'dark') && setModeState(v))
      .catch(() => {});
  }, []);

  const isDark = mode === 'system' ? system === 'dark' : mode === 'dark';
  const value = useMemo(
    () => ({
      colors: isDark ? dark : light,
      isDark,
      mode,
      setMode: (m: ThemeMode) => {
        setModeState(m);
        AsyncStorage.setItem(KEY, m).catch(() => {});
      },
    }),
    [isDark, mode],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);

type Named = Record<string, ViewStyle | TextStyle | ImageStyle>;

/** A stylesheet that follows the theme. Built once per palette. */
export function makeStyles<T extends Named>(factory: (c: Colors) => T) {
  const cache = new Map<Colors, T>();
  return function useStyles(): T {
    const { colors } = useTheme();
    let styles = cache.get(colors);
    if (!styles) {
      styles = StyleSheet.create(factory(colors)) as T;
      cache.set(colors, styles);
    }
    return styles;
  };
}
