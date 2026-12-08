import { ReactNode } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, PressableProps, StyleProp, Text, TextInput, TextInputProps,
  TextStyle, View, ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from '../theme';
import type { Colors } from '../theme/colors';

export function Screen({ children, top = 'bg', bottom = 'bg' }: { children: ReactNode; top?: keyof Colors; bottom?: keyof Colors }) {
  const { colors, isDark } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors[bottom] }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors[top] }} />
      <SafeAreaView edges={['bottom', 'left', 'right']} style={{ flex: 1 }}>
        <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {children}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

/** Pressed state per the design: colour change only, no scale. */
export function Press({ style, children, ...rest }: Omit<PressableProps, 'style' | 'children'> & { style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  return (
    <Pressable accessibilityRole="button" {...rest} style={({ pressed }) => [style, pressed && { opacity: 0.7 }]}>
      {children}
    </Pressable>
  );
}

export function Field({ style, ...rest }: TextInputProps & { style?: StyleProp<TextStyle> }) {
  const { colors } = useTheme();
  return <TextInput placeholderTextColor={colors.mut} {...rest} style={[style, Platform.OS === 'web' && ({ outlineStyle: 'none' } as object)]} />;
}

export { Text as T, View as V };
