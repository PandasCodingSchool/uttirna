import { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { makeStyles } from '../theme';
import { T, V } from './primitives';

/** A bottom sheet over a scrim. Tapping the scrim or pressing back closes it. */
export function Sheet({ visible, title, onClose, children, footer }: {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const s = useStyles();
  const { bottom } = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
      <KeyboardAvoidingView style={s.scrim} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <Pressable style={s.outside} onPress={onClose} accessibilityLabel="Close" />
        <V style={[s.sheet, { paddingBottom: 20 + bottom }]}>
          <V style={s.grabber} />
          <T style={s.title}>{title}</T>
          <ScrollView style={s.body} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
          {footer}
        </V>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const useStyles = makeStyles((c) => ({
  scrim: { flex: 1, justifyContent: 'flex-end', backgroundColor: c.scrim },
  outside: { flex: 1 },
  sheet: { maxHeight: '85%', backgroundColor: c.sf, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 10, gap: 12 },
  grabber: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: c.ln2 },
  title: { fontFamily: 'Manrope_800ExtraBold', fontSize: 19, color: c.ink },
  body: { flexGrow: 0, flexShrink: 1 },
  content: { gap: 10 },
}));
