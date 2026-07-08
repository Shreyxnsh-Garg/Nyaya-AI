import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useNyayaTheme } from '../theme';

type ScreenProps = React.PropsWithChildren<{
  centered?: boolean;
}>;

export function Screen({ children, centered = false }: ScreenProps) {
  const theme = useNyayaTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { padding: theme.spacing.lg },
          centered && styles.centered,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.inner}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: { flexGrow: 1 },
  centered: { justifyContent: 'center' },
  inner: { flex: 1 },
});