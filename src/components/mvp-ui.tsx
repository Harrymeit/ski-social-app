import React, { PropsWithChildren } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

/* ── Alpine Frost Palette ── */
export const palette = {
  abyss: '#080d14',         // deep mountain night
  slate: '#0f1a24',         // card surfaces
  frost: '#1a2a3a',        // elevated surfaces
  rim: '#2a3f52',           // borders
  ice: '#00d4ff',           // electric cyan accent
  aurora: '#00ff94',        // aurora green
  ember: '#ff6b35',         // warm CTA accent
  snow: '#f0f4f8',          // primary text
  mist: '#8a9ab0',          // secondary text
  muted: '#4a5a6a',         // tertiary text
};

/* ── Typography helpers ── */
export const textStyles = StyleSheet.create({
  h1: {
    color: palette.snow,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -0.5,
    lineHeight: 38,
  },
  h2: {
    color: palette.snow,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
    lineHeight: 28,
  },
  h3: {
    color: palette.snow,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
    lineHeight: 22,
  },
  body: {
    color: palette.mist,
    fontSize: 14,
    lineHeight: 20,
  },
  meta: {
    color: palette.muted,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  display: {
    color: palette.ice,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});

/* ── Layout ── */
export function Screen({ children }: PropsWithChildren) {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + BottomTabInset + 32 }]}>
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

/* ── Card — frosted glass on dark ── */
export function Card({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

/* ── Pill badges ── */
export function Pill({
  children,
  tone = 'neutral',
}: PropsWithChildren<{ tone?: 'neutral' | 'ice' | 'aurora' | 'ember' | 'teal' | 'coral' | 'gold' | 'blue' }>) {
  return <Text style={[styles.pill, pillStyles[tone]]}>{children}</Text>;
}

const pillStyles = StyleSheet.create({
  neutral:  { backgroundColor: palette.frost, color: palette.mist },
  ice:      { backgroundColor: 'rgba(0,212,255,0.15)', color: palette.ice },
  aurora:   { backgroundColor: 'rgba(0,255,148,0.12)', color: palette.aurora },
  ember:    { backgroundColor: 'rgba(255,107,53,0.15)', color: palette.ember },
  teal:     { backgroundColor: 'rgba(0,212,255,0.12)', color: palette.ice },
  coral:    { backgroundColor: 'rgba(255,107,53,0.15)', color: palette.ember },
  gold:     { backgroundColor: 'rgba(255,183,0,0.15)', color: '#ffb700' },
  blue:     { backgroundColor: 'rgba(99,179,237,0.15)', color: '#63b3ed' },
});

/* ── Buttons ── */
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
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, buttonStyles[variant], pressed && styles.pressed]}>
      <Text style={[styles.buttonText, variant !== 'primary' && styles.buttonTextSecondary]}>
        {label}
      </Text>
    </Pressable>
  );
}

const buttonStyles = StyleSheet.create({
  primary: {
    backgroundColor: palette.ember,
    borderColor: palette.ember,
  },
  secondary: {
    backgroundColor: palette.frost,
    borderColor: palette.rim,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: palette.rim,
  },
});

/* ── Form fields ── */
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={palette.muted}
        {...props}
        style={[styles.input, props.multiline && styles.textArea, props.style]}
      />
    </View>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <Card>
      <Text style={textStyles.h3}>{title}</Text>
      <Text style={textStyles.body}>{body}</Text>
    </Card>
  );
}

/* ── Style Sheet ── */
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.abyss,
  },
  content: {
    gap: 20,
    padding: 20,
    width: '100%',
    maxWidth: 780,
    alignSelf: 'center',
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: 4,
    paddingTop: 8,
    paddingBottom: 8,
  },
  eyebrow: {
    color: palette.ice,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  title: {
    color: palette.snow,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -0.8,
    lineHeight: 40,
  },
  card: {
    backgroundColor: palette.slate,
    borderColor: palette.rim,
    borderRadius: 16,
    borderWidth: 1,
    gap: 14,
    padding: 20,
    // subtle inner glow
    shadowColor: '#00d4ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.03,
    shadowRadius: 20,
    elevation: 2,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    fontSize: 11,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 5,
    letterSpacing: 0.4,
  },
  button: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  buttonTextSecondary: {
    color: palette.snow,
  },
  pressed: {
    opacity: 0.72,
  },
  fieldGroup: {
    gap: 8,
  },
  label: {
    color: palette.mist,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: palette.frost,
    borderColor: palette.rim,
    borderRadius: 10,
    borderWidth: 1,
    color: palette.snow,
    fontSize: 15,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
});