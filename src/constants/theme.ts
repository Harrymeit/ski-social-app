import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#191c1d',
    background: '#f8f9fa',
    backgroundElement: '#ffffff',
    backgroundSelected: '#d8e2ff',
    textSecondary: '#717786',
  },
  dark: {
    text: '#f7fbff',
    background: '#0b1118',
    backgroundElement: '#131b24',
    backgroundSelected: '#1d2733',
    textSecondary: '#b9c3d0',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 56, android: 86, web: 88 }) ?? 0;
export const MaxContentWidth = 920;
