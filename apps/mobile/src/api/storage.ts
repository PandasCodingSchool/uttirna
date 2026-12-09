import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

/** Keychain / Keystore on devices. SecureStore has no web build, so the web preview falls back to localStorage. */
const isWeb = Platform.OS === 'web';

export const secureGet = async (key: string): Promise<string | null> =>
  isWeb ? globalThis.localStorage?.getItem(key) ?? null : SecureStore.getItemAsync(key);

export const secureSet = async (key: string, value: string): Promise<void> => {
  if (isWeb) globalThis.localStorage?.setItem(key, value);
  else await SecureStore.setItemAsync(key, value);
};

export const secureDelete = async (key: string): Promise<void> => {
  if (isWeb) globalThis.localStorage?.removeItem(key);
  else await SecureStore.deleteItemAsync(key);
};
