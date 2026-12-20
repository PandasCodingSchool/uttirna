import { Platform } from 'react-native';

/**
 * Backend root. Set EXPO_PUBLIC_API_URL for a device or a deployed server.
 * The Android emulator reaches the host machine at 10.0.2.2, not localhost.
 */
const host = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? `http://${host}:8000`).replace(/\/$/, '');
export const API_BASE = `${API_URL}/api/v1`;

/** The web app, used for links that are shared with people who may not have the app. */
export const WEB_URL = (process.env.EXPO_PUBLIC_WEB_URL ?? 'https://uttirna-app.vercel.app').replace(/\/$/, '');
