import React, { PropsWithChildren } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

export const palette = {
  ink: '#172126',
  muted: '#62717a',
  line: '#d7e0e3',
  surface: '#ffffff',
  background: '#f4f7f8',
  frost: '#e8f4f6',
  teal: '#087f8c',
  pine: '#135947',
  coral: '#d95d39',
  gold: '#b8860b',
};

export function Screen({ children }: PropsWithChildren) {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + BottomTabInset + 28 }]}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Header({ title, eyebrow, action }: { title: string; eyebrow?: string; action?: React.ReactNode }) {
  return (
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
      </View>
      {action}
    </View>
  );
}

export function Card({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

export function Pill({ children, tone = 'neutral' }: PropsWithChildren<{ tone?: 'neutral' | 'teal' | 'coral' | 'gold' }>) {
  return <Text style={[styles.pill, toneStyles[tone]]}>{children}</Text>;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.button, buttonStyles[variant], pressed && styles.pressed]}>
      <Text style={[styles.buttonText, variant !== 'primary' && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput placeholderTextColor="#8a989f" {...props} style={[styles.input, props.multiline && styles.textArea, props.style]} />
    </View>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <Card>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </Card>
  );
}

export const textStyles = StyleSheet.create({
  h2: {
    color: palette.ink,
    fontSize: 20,
    fontWeight: '800',
  },
  h3: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  body: {
    color: palette.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  meta: {
    color: palette.muted,
    fontSize: 12,
    lineHeight: 16,
  },
});

const toneStyles = StyleSheet.create({
  neutral: { backgroundColor: '#edf2f3', color: palette.muted },
  teal: { backgroundColor: '#dff3f4', color: palette.teal },
  coral: { backgroundColor: '#fae8e2', color: palette.coral },
  gold: { backgroundColor: '#f7edd0', color: palette.gold },
});

const buttonStyles = StyleSheet.create({
  primary: { backgroundColor: palette.teal, borderColor: palette.teal },
  secondary: { backgroundColor: palette.frost, borderColor: palette.line },
  ghost: { backgroundColor: 'transparent', borderColor: palette.line },
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    gap: 16,
    padding: 18,
    width: '100%',
    maxWidth: 780,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    paddingTop: 8,
  },
  eyebrow: {
    color: palette.teal,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
    marginBottom: 3,
  },
  title: {
    color: palette.ink,
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 0,
  },
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.line,
    borderRadius: 8,
    borderWidth: 1,
    gap: 12,
    padding: 16,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  button: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  buttonTextSecondary: {
    color: palette.ink,
  },
  pressed: {
    opacity: 0.72,
  },
  fieldGroup: {
    gap: 7,
  },
  label: {
    color: palette.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: palette.line,
    borderRadius: 8,
    borderWidth: 1,
    color: palette.ink,
    fontSize: 15,
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textArea: {
    minHeight: 86,
    textAlignVertical: 'top',
  },
  emptyTitle: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  body: textStyles.body,
});
