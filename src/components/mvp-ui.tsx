import { Image, ImageSource } from 'expo-image';
import { Link } from 'expo-router';
import React, { PropsWithChildren } from 'react';
import {
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

export const palette = {
  background: '#f8f9fa',
  surface: '#ffffff',
  surfaceLow: '#f3f4f5',
  surfaceHigh: '#e7e8e9',
  border: '#e1e6ef',
  line: '#e1e6ef',
  borderStrong: '#c1c6d7',
  ink: '#191c1d',
  muted: '#414755',
  subtle: '#717786',
  primary: '#0058bc',
  primaryBright: '#0070eb',
  primarySoft: '#d8e2ff',
  coral: '#db3237',
  coralSoft: '#ffdad7',
  mint: '#00837c',
  pine: '#00837c',
  mintSoft: '#d8fffb',
  gold: '#b77b00',
  black: '#111416',
  darkBackground: '#0b1118',
  darkSurface: '#131b24',
  darkSurfaceLow: '#1d2733',
  darkBorder: '#2f3d4f',
  darkInk: '#f7fbff',
  darkMuted: '#b9c3d0',
};

export const images = {
  hero:
    'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=1400&q=85',
  powder:
    'https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=900&q=85',
  resort:
    'https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?auto=format&fit=crop&w=1200&q=85',
  gear:
    'https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=1000&q=85',
  lodge:
    'https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1000&q=85',
  trail:
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85',
  profile:
    'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1200&q=85',
  map:
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85',
};

export const textStyles = StyleSheet.create({
  display: {
    color: palette.ink,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 40,
  },
  h1: {
    color: palette.ink,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 34,
  },
  h2: {
    color: palette.ink,
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 28,
  },
  h3: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  body: {
    color: palette.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  meta: {
    color: palette.subtle,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
  },
  label: {
    color: palette.subtle,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
    textTransform: 'uppercase',
  },
});

export function Screen({ children, dark = false }: PropsWithChildren<{ dark?: boolean }>) {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={[styles.screen, dark && styles.screenDark]} edges={['top', 'left', 'right']}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + BottomTabInset + 36 }]}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Header({
  title,
  eyebrow,
  action,
  dark = false,
}: {
  title: string;
  eyebrow?: string;
  action?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        {eyebrow ? <Text style={[styles.eyebrow, dark && styles.eyebrowDark]}>{eyebrow}</Text> : null}
        <Text style={[styles.title, dark && styles.titleDark]}>{title}</Text>
      </View>
      {action}
    </View>
  );
}

export function SectionTitle({
  title,
  action,
  dark = false,
}: {
  title: string;
  action?: string;
  dark?: boolean;
}) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={[textStyles.h2, dark && styles.darkText]}>{title}</Text>
      {action ? <Text style={[styles.sectionAction, dark && styles.darkMuted]}>{action}</Text> : null}
    </View>
  );
}

export function SearchBar({ placeholder = '搜索雪场、装备、雪友', dark = false }: { placeholder?: string; dark?: boolean }) {
  return (
    <View style={[styles.search, dark && styles.searchDark]}>
      <Text style={[styles.searchIcon, dark && styles.darkMuted]}>⌕</Text>
      <Text style={[styles.searchText, dark && styles.darkMuted]}>{placeholder}</Text>
    </View>
  );
}

export function Card({
  children,
  style,
  dark = false,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle>; dark?: boolean }>) {
  return <View style={[styles.card, dark && styles.cardDark, style]}>{children}</View>;
}

export function MediaCard({
  image,
  title,
  subtitle,
  meta,
  height = 180,
  badge,
  dark = false,
  style,
}: {
  image: ImageSource | string;
  title: string;
  subtitle?: string;
  meta?: string;
  height?: number;
  badge?: string;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Card style={[styles.mediaCard, style]} dark={dark}>
      <View>
        <Image source={typeof image === 'string' ? { uri: image } : image} style={[styles.mediaImage, { height }]} contentFit="cover" />
        {badge ? (
          <View style={styles.imageBadge}>
            <Text style={styles.imageBadgeText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.mediaBody}>
        <Text style={[styles.mediaTitle, dark && styles.darkText]}>{title}</Text>
        {subtitle ? <Text style={[textStyles.body, dark && styles.darkMuted]}>{subtitle}</Text> : null}
        {meta ? <Text style={[textStyles.meta, dark && styles.darkMuted]}>{meta}</Text> : null}
      </View>
    </Card>
  );
}

export function HeroCard({
  image,
  title,
  subtitle,
  action,
}: {
  image: string;
  title: string;
  subtitle: string;
  action?: string;
}) {
  return (
    <View style={styles.heroCard}>
      <Image source={{ uri: image }} style={styles.heroImage} contentFit="cover" />
      <View style={styles.heroScrim} />
      <View style={styles.heroContent}>
        <Text style={styles.heroKicker}>SNOW SOCIAL</Text>
        <Text style={styles.heroTitle}>{title}</Text>
        <Text style={styles.heroSubtitle}>{subtitle}</Text>
        {action ? <Text style={styles.heroAction}>{action}</Text> : null}
      </View>
    </View>
  );
}

export function Pill({
  children,
  tone = 'neutral',
}: PropsWithChildren<{ tone?: 'neutral' | 'primary' | 'coral' | 'mint' | 'gold' | 'dark' | 'teal' | 'blue' | 'ice' | 'aurora' | 'ember' }>) {
  return <Text style={[styles.pill, pillStyles[tone]]}>{children}</Text>;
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
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, buttonStyles[variant], pressed && styles.pressed]}>
      <Text style={[styles.buttonText, variant !== 'primary' && styles.buttonTextSecondary]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput placeholderTextColor={palette.subtle} {...props} style={[styles.input, props.multiline && styles.textArea, props.style]} />
    </View>
  );
}

export function ChipRow({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
      {items.map((item, index) => (
        <Pill key={item} tone={index === 0 ? 'primary' : dark ? 'dark' : 'neutral'}>
          {item}
        </Pill>
      ))}
    </ScrollView>
  );
}

export function Stat({ value, label, dark = false }: { value: string; label: string; dark?: boolean }) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, dark && styles.darkText]}>{value}</Text>
      <Text style={[textStyles.meta, dark && styles.darkMuted]}>{label}</Text>
    </View>
  );
}

export function ListItem({
  icon,
  title,
  subtitle,
  value,
  danger = false,
}: {
  icon: string;
  title: string;
  subtitle?: string;
  value?: string;
  danger?: boolean;
}) {
  return (
    <View style={styles.listItem}>
      <View style={[styles.listIcon, danger && styles.listIconDanger]}>
        <Text style={[styles.listIconText, danger && styles.listIconTextDanger]}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.listTitle, danger && { color: palette.coral }]}>{title}</Text>
        {subtitle ? <Text style={textStyles.meta}>{subtitle}</Text> : null}
      </View>
      {value ? <Text style={styles.listValue}>{value}</Text> : null}
      <Text style={styles.chevron}>›</Text>
    </View>
  );
}

export function QuickLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href as never} asChild>
      <Pressable style={({ pressed }) => [styles.quickLink, pressed && styles.pressed]}>
        <Text style={styles.quickLinkText}>{label}</Text>
      </Pressable>
    </Link>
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

const pillStyles = StyleSheet.create({
  neutral: { backgroundColor: palette.surfaceLow, color: palette.muted },
  primary: { backgroundColor: palette.primarySoft, color: palette.primary },
  coral: { backgroundColor: palette.coralSoft, color: palette.coral },
  mint: { backgroundColor: palette.mintSoft, color: palette.mint },
  gold: { backgroundColor: '#fff0c2', color: palette.gold },
  dark: { backgroundColor: palette.darkSurfaceLow, color: palette.darkInk },
  teal: { backgroundColor: palette.mintSoft, color: palette.mint },
  blue: { backgroundColor: palette.primarySoft, color: palette.primary },
  ice: { backgroundColor: palette.primarySoft, color: palette.primary },
  aurora: { backgroundColor: palette.mintSoft, color: palette.mint },
  ember: { backgroundColor: palette.coralSoft, color: palette.coral },
});

const buttonStyles = StyleSheet.create({
  primary: { backgroundColor: palette.primaryBright, borderColor: palette.primaryBright },
  secondary: { backgroundColor: palette.surface, borderColor: palette.primarySoft },
  ghost: { backgroundColor: 'transparent', borderColor: palette.border },
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  screenDark: {
    backgroundColor: palette.darkBackground,
  },
  content: {
    alignSelf: 'center',
    gap: 18,
    maxWidth: 920,
    padding: 16,
    width: '100%',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
    paddingTop: 8,
  },
  eyebrow: {
    color: palette.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  eyebrowDark: {
    color: '#adc6ff',
  },
  title: {
    color: palette.ink,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 38,
  },
  titleDark: {
    color: palette.darkInk,
  },
  sectionTitle: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionAction: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  search: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 16,
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
  },
  searchDark: {
    backgroundColor: palette.darkSurface,
    borderColor: palette.darkBorder,
  },
  searchIcon: {
    color: palette.primary,
    fontSize: 22,
    fontWeight: '800',
  },
  searchText: {
    color: palette.subtle,
    fontSize: 14,
    fontWeight: '600',
  },
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 18,
    borderWidth: 1,
    gap: 14,
    padding: 16,
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
  },
  cardDark: {
    backgroundColor: palette.darkSurface,
    borderColor: palette.darkBorder,
  },
  mediaCard: {
    overflow: 'hidden',
    padding: 0,
  },
  mediaImage: {
    backgroundColor: palette.surfaceHigh,
    width: '100%',
  },
  mediaBody: {
    gap: 7,
    padding: 13,
  },
  mediaTitle: {
    color: palette.ink,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },
  imageBadge: {
    backgroundColor: 'rgba(17,20,22,0.66)',
    borderRadius: 999,
    bottom: 10,
    left: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    position: 'absolute',
  },
  imageBadgeText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
  },
  heroCard: {
    borderRadius: 24,
    height: 300,
    overflow: 'hidden',
  },
  heroImage: {
    height: '100%',
    width: '100%',
  },
  heroScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(4,12,20,0.22)',
  },
  heroContent: {
    bottom: 18,
    gap: 8,
    left: 18,
    position: 'absolute',
    right: 18,
  },
  heroKicker: {
    color: '#d8e2ff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 36,
  },
  heroSubtitle: {
    color: '#f0f6ff',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  heroAction: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    borderRadius: 999,
    color: palette.primary,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 4,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700',
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  button: {
    alignItems: 'center',
    borderRadius: 999,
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
  },
  buttonTextSecondary: {
    color: palette.primary,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.99 }],
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    color: palette.subtle,
    fontSize: 12,
    fontWeight: '800',
  },
  input: {
    backgroundColor: palette.surfaceLow,
    borderColor: 'transparent',
    borderRadius: 16,
    borderWidth: 1,
    color: palette.ink,
    fontSize: 15,
    minHeight: 50,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  chipRow: {
    gap: 8,
    paddingRight: 16,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
    gap: 3,
  },
  statValue: {
    color: palette.ink,
    fontSize: 20,
    fontWeight: '800',
  },
  listItem: {
    alignItems: 'center',
    borderBottomColor: 'rgba(193,198,215,0.28)',
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 12,
    minHeight: 64,
    paddingVertical: 12,
  },
  listIcon: {
    alignItems: 'center',
    backgroundColor: palette.primarySoft,
    borderRadius: 14,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  listIconDanger: {
    backgroundColor: palette.coralSoft,
  },
  listIconText: {
    color: palette.primary,
    fontSize: 15,
    fontWeight: '900',
  },
  listIconTextDanger: {
    color: palette.coral,
  },
  listTitle: {
    color: palette.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  listValue: {
    color: palette.subtle,
    fontSize: 13,
    fontWeight: '700',
  },
  chevron: {
    color: palette.borderStrong,
    fontSize: 28,
    lineHeight: 28,
  },
  quickLink: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  quickLinkText: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  darkText: {
    color: palette.darkInk,
  },
  darkMuted: {
    color: palette.darkMuted,
  },
});
