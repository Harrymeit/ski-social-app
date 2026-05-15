import { SymbolView } from 'expo-symbols';
import React from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';

import { Card, Header, palette, Screen, textStyles } from '@/components/mvp-ui';

type IconName = React.ComponentProps<typeof SymbolView>['name'];
type SettingKind = 'toggle' | 'detail' | 'value';
type SettingItem = {
  key: string;
  title: string;
  subtitle?: string;
  value?: string;
  icon: IconName;
  kind?: SettingKind;
  defaultEnabled?: boolean;
};
type SettingGroup = {
  title: string;
  items: SettingItem[];
};
type SettingsPage = {
  key: string;
  title: string;
  subtitle: string;
  icon: IconName;
  accent: string;
  sections: SettingGroup[];
};

const pages: SettingsPage[] = [
  {
    key: 'general',
    title: 'General Settings',
    subtitle: 'Dark mode, cache, video, data and downloads',
    icon: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
    accent: palette.primary,
    sections: [
      {
        title: 'Display & Playback',
        items: [
          { key: 'dark', title: 'Dark Mode', subtitle: 'Follow a calm alpine night interface', value: 'Auto', icon: { ios: 'moon', android: 'dark_mode', web: 'dark_mode' }, kind: 'toggle' },
          { key: 'autoplay', title: 'Auto Play Video', subtitle: 'Start short ski videos in the feed', icon: { ios: 'play.circle', android: 'play_circle', web: 'play_circle' }, kind: 'toggle', defaultEnabled: true },
          { key: 'quality', title: 'Image Quality', subtitle: 'High clarity for resort and gear photos', value: 'High', icon: { ios: 'photo', android: 'image', web: 'image' }, kind: 'detail' },
        ],
      },
      {
        title: 'Storage & Network',
        items: [
          { key: 'cache', title: 'Cache Management', subtitle: 'Review offline media and temporary files', value: '284 MB', icon: { ios: 'externaldrive', android: 'database', web: 'database' }, kind: 'detail' },
          { key: 'data', title: 'Data Saver', subtitle: 'Use lighter previews outside Wi-Fi', icon: { ios: 'antenna.radiowaves.left.and.right', android: 'network_check', web: 'network_check' }, kind: 'toggle' },
          { key: 'downloads', title: 'Download Settings', subtitle: 'Offline maps, resort guides and saved videos', value: 'Wi-Fi', icon: { ios: 'arrow.down.circle', android: 'download', web: 'download' }, kind: 'detail' },
        ],
      },
    ],
  },
  {
    key: 'language',
    title: 'Language & Region',
    subtitle: 'Locale, units and multi-language support',
    icon: { ios: 'globe', android: 'language', web: 'language' },
    accent: '#00837c',
    sections: [
      {
        title: 'Locale',
        items: [
          { key: 'app-language', title: 'App Language', subtitle: 'Choose display language', value: '中文', icon: { ios: 'character.bubble', android: 'translate', web: 'translate' }, kind: 'detail' },
          { key: 'region', title: 'Region', subtitle: 'Content, resorts and safety defaults', value: 'United States', icon: { ios: 'mappin.and.ellipse', android: 'public', web: 'public' }, kind: 'detail' },
          { key: 'timezone', title: 'Time Zone', subtitle: 'Trip alerts and resort opening times', value: 'Pacific', icon: { ios: 'clock', android: 'schedule', web: 'schedule' }, kind: 'detail' },
        ],
      },
      {
        title: 'Units',
        items: [
          { key: 'temp', title: 'Temperature Unit (°C / °F)', subtitle: 'Show mountain temperatures your way', value: '°C', icon: { ios: 'thermometer.medium', android: 'device_thermostat', web: 'device_thermostat' }, kind: 'detail' },
          { key: 'multi-language', title: 'Multi-language Support', subtitle: 'Translate posts and resort comments', icon: { ios: 'text.bubble', android: 'forum', web: 'forum' }, kind: 'toggle', defaultEnabled: true },
        ],
      },
    ],
  },
  {
    key: 'notifications',
    title: 'Notifications',
    subtitle: 'Push, social signals, resort updates and snow alerts',
    icon: { ios: 'bell', android: 'notifications', web: 'notifications' },
    accent: '#0070eb',
    sections: [
      {
        title: 'Social',
        items: [
          { key: 'push', title: 'Push Notifications', subtitle: 'Master notification control', icon: { ios: 'bell.badge', android: 'notifications_active', web: 'notifications_active' }, kind: 'toggle', defaultEnabled: true },
          { key: 'likes', title: 'Likes', subtitle: 'When someone likes your ski post', icon: { ios: 'heart', android: 'favorite', web: 'favorite' }, kind: 'toggle', defaultEnabled: true },
          { key: 'comments', title: 'Comments', subtitle: 'Replies and mentions', icon: { ios: 'bubble.left', android: 'chat_bubble', web: 'chat_bubble' }, kind: 'toggle', defaultEnabled: true },
          { key: 'followers', title: 'Followers', subtitle: 'New followers and friend requests', icon: { ios: 'person.badge.plus', android: 'person_add', web: 'person_add' }, kind: 'toggle', defaultEnabled: true },
        ],
      },
      {
        title: 'Mountain',
        items: [
          { key: 'resorts', title: 'Resort Updates', subtitle: 'Lift, road and event updates', icon: { ios: 'mountain.2', android: 'landscape', web: 'landscape' }, kind: 'toggle', defaultEnabled: true },
          { key: 'snow-alerts', title: 'Snow Alerts', subtitle: 'New snow, wind hold and safety notices', icon: { ios: 'snowflake', android: 'ac_unit', web: 'ac_unit' }, kind: 'toggle', defaultEnabled: true },
          { key: 'dnd', title: 'Do Not Disturb', subtitle: 'Quiet hours for late-night planning', value: '22:00 - 07:00', icon: { ios: 'moon.zzz', android: 'bedtime', web: 'bedtime' }, kind: 'detail' },
        ],
      },
    ],
  },
  {
    key: 'privacy',
    title: 'Privacy',
    subtitle: 'Visibility, location, blocked users and data permissions',
    icon: { ios: 'lock.shield', android: 'lock', web: 'lock' },
    accent: '#4b6fdd',
    sections: [
      {
        title: 'Visibility',
        items: [
          { key: 'profile', title: 'Profile Visibility', subtitle: 'Who can see your profile', value: 'Friends', icon: { ios: 'person.crop.circle', android: 'account_circle', web: 'account_circle' }, kind: 'detail' },
          { key: 'post', title: 'Post Visibility', subtitle: 'Default audience for new posts', value: 'Public', icon: { ios: 'rectangle.stack.person.crop', android: 'dynamic_feed', web: 'dynamic_feed' }, kind: 'detail' },
          { key: 'online', title: 'Hide Online Status', subtitle: 'Browse without active status', icon: { ios: 'eye.slash', android: 'visibility_off', web: 'visibility_off' }, kind: 'toggle' },
        ],
      },
      {
        title: 'Permissions',
        items: [
          { key: 'location', title: 'Location Permission', subtitle: 'Nearby riders and resort distance', value: 'While Using', icon: { ios: 'location', android: 'location_on', web: 'location_on' }, kind: 'detail' },
          { key: 'blocked', title: 'Blocked Users', subtitle: 'Manage muted and blocked accounts', value: '3', icon: { ios: 'person.crop.circle.badge.xmark', android: 'block', web: 'block' }, kind: 'detail' },
          { key: 'data-permissions', title: 'Data Permissions', subtitle: 'Personalization, analytics and exports', icon: { ios: 'hand.raised', android: 'privacy_tip', web: 'privacy_tip' }, kind: 'detail' },
        ],
      },
    ],
  },
  {
    key: 'security',
    title: 'Account & Security',
    subtitle: 'Identity, authentication and device activity',
    icon: { ios: 'person.badge.key', android: 'admin_panel_settings', web: 'admin_panel_settings' },
    accent: '#0058bc',
    sections: [
      {
        title: 'Account',
        items: [
          { key: 'phone', title: 'Phone Number', subtitle: 'Used for login recovery', value: '+1 ••• ••• 1024', icon: { ios: 'phone', android: 'phone_iphone', web: 'phone_iphone' }, kind: 'detail' },
          { key: 'email', title: 'Email', subtitle: 'Primary account email', value: 'tai@example.com', icon: { ios: 'envelope', android: 'mail', web: 'mail' }, kind: 'detail' },
          { key: 'password', title: 'Change Password', subtitle: 'Update your password regularly', icon: { ios: 'key', android: 'key', web: 'key' }, kind: 'detail' },
        ],
      },
      {
        title: 'Security',
        items: [
          { key: '2fa', title: 'Two Factor Authentication', subtitle: 'Extra protection for your account', icon: { ios: 'checkmark.shield', android: 'verified_user', web: 'verified_user' }, kind: 'toggle', defaultEnabled: true },
          { key: 'devices', title: 'Device Management', subtitle: 'Phones, tablets and browser sessions', value: '4', icon: { ios: 'laptopcomputer.and.iphone', android: 'devices', web: 'devices' }, kind: 'detail' },
          { key: 'history', title: 'Login History', subtitle: 'Recent account activity', icon: { ios: 'clock.arrow.circlepath', android: 'history', web: 'history' }, kind: 'detail' },
        ],
      },
    ],
  },
  {
    key: 'about',
    title: 'About',
    subtitle: 'Policies, support and app version',
    icon: { ios: 'info.circle', android: 'info', web: 'info' },
    accent: '#717786',
    sections: [
      {
        title: 'Support',
        items: [
          { key: 'terms', title: 'Terms of Service', subtitle: 'Community and service terms', icon: { ios: 'doc.text', android: 'description', web: 'description' }, kind: 'detail' },
          { key: 'privacy-policy', title: 'Privacy Policy', subtitle: 'How Snow Social protects data', icon: { ios: 'lock.doc', android: 'policy', web: 'policy' }, kind: 'detail' },
          { key: 'help', title: 'Help Center', subtitle: 'Guides, troubleshooting and safety', icon: { ios: 'questionmark.circle', android: 'help', web: 'help' }, kind: 'detail' },
          { key: 'contact', title: 'Contact Support', subtitle: 'Chat with the Snow Social team', icon: { ios: 'paperplane', android: 'support_agent', web: 'support_agent' }, kind: 'detail' },
          { key: 'version', title: 'Version Info', subtitle: 'Build, release notes and credits', value: 'v1.0', icon: { ios: 'app.badge', android: 'apps', web: 'apps' }, kind: 'value' },
        ],
      },
    ],
  },
  {
    key: 'theme',
    title: 'Theme Personalization',
    subtitle: 'Accent, UI style, snow theme and motion',
    icon: { ios: 'paintpalette', android: 'palette', web: 'palette' },
    accent: '#6f8cff',
    sections: [
      {
        title: 'Look',
        items: [
          { key: 'accent', title: 'Accent Color', subtitle: 'Ice blue, aurora or graphite', value: 'Ice Blue', icon: { ios: 'eyedropper', android: 'color_lens', web: 'color_lens' }, kind: 'detail' },
          { key: 'ui-style', title: 'UI Style', subtitle: 'Clean, cinematic or compact', value: 'Premium', icon: { ios: 'square.on.square', android: 'dashboard_customize', web: 'dashboard_customize' }, kind: 'detail' },
          { key: 'snow-theme', title: 'Snow Theme', subtitle: 'Seasonal resort atmosphere', icon: { ios: 'snowflake', android: 'ac_unit', web: 'ac_unit' }, kind: 'toggle', defaultEnabled: true },
        ],
      },
      {
        title: 'Motion',
        items: [
          { key: 'wallpapers', title: 'Dynamic Wallpapers', subtitle: 'Animated mountain and powder scenes', icon: { ios: 'photo.on.rectangle.angled', android: 'wallpaper', web: 'wallpaper' }, kind: 'toggle', defaultEnabled: true },
          { key: 'motion', title: 'Motion Effects', subtitle: 'Smooth transitions and tactile feedback', icon: { ios: 'move.3d', android: 'animation', web: 'animation' }, kind: 'toggle', defaultEnabled: true },
        ],
      },
    ],
  },
];

export default function SettingsScreen() {
  const [activePageKey, setActivePageKey] = React.useState<string | null>(null);
  const [toggles, setToggles] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      pages.flatMap((page) => page.sections.flatMap((section) => section.items))
        .filter((item) => item.kind === 'toggle')
        .map((item) => [item.key, item.defaultEnabled ?? false]),
    ),
  );
  const darkMode = toggles.dark;
  const activePage = pages.find((page) => page.key === activePageKey) ?? null;

  const toggleItem = (key: string) => setToggles((current) => ({ ...current, [key]: !current[key] }));

  return (
    <Screen dark={darkMode}>
      <Header
        title={activePage?.title ?? '设置'}
        eyebrow={activePage ? 'Settings detail' : 'Snow Social settings'}
        dark={darkMode}
        action={
          activePage ? (
            <Pressable onPress={() => setActivePageKey(null)} style={({ pressed }) => [styles.backButton, darkMode && styles.backButtonDark, pressed && styles.pressed]}>
              <SymbolView name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }} size={18} tintColor={darkMode ? palette.darkInk : palette.primary} weight="bold" />
              <Text style={[styles.backText, darkMode && styles.textDark]}>返回</Text>
            </Pressable>
          ) : null
        }
      />

      {activePage ? (
        <Animated.View key={activePage.key} entering={SlideInRight.duration(220)} style={styles.pageStack}>
          <PageHero page={activePage} dark={darkMode} />
          {activePage.sections.map((section) => (
            <SettingSection key={section.title} section={section} dark={darkMode} toggles={toggles} onToggle={toggleItem} />
          ))}
          <DetailPreview page={activePage} dark={darkMode} />
        </Animated.View>
      ) : (
        <Animated.View entering={FadeIn.duration(180)} style={styles.pageStack}>
          <Card dark={darkMode} style={[styles.overviewCard, darkMode && styles.overviewCardDark]}>
            <View style={styles.overviewText}>
              <Text style={[styles.overviewKicker, darkMode && styles.kickerDark]}>Premium snowy controls</Text>
              <Text style={[textStyles.h2, darkMode && styles.textDark]}>让设置像滑雪社区的一部分，而不是传统菜单。</Text>
              <Text style={[textStyles.body, darkMode && styles.mutedDark]}>统一的卡片分组、冰雪蓝强调色、iOS 风格控件和柔和转场，覆盖通用、语言、通知、隐私、安全、关于与主题个性化。</Text>
            </View>
            <View style={styles.snowOrb}>
              <SymbolView name={{ ios: 'snowflake', android: 'ac_unit', web: 'ac_unit' }} size={34} tintColor={palette.primary} weight="medium" />
            </View>
          </Card>

          <View style={styles.menuGrid}>
            {pages.map((page) => (
              <Pressable key={page.key} onPress={() => setActivePageKey(page.key)} style={({ pressed }) => [styles.menuCard, darkMode && styles.menuCardDark, pressed && styles.pressed]}>
                <View style={[styles.menuIcon, { backgroundColor: `${page.accent}1A` }]}>
                  <SymbolView name={page.icon} size={22} tintColor={page.accent} weight="medium" />
                </View>
                <View style={styles.menuCopy}>
                  <Text style={[styles.menuTitle, darkMode && styles.textDark]}>{page.title}</Text>
                  <Text style={[styles.menuSubtitle, darkMode && styles.mutedDark]}>{page.subtitle}</Text>
                </View>
                <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={16} tintColor={darkMode ? palette.darkMuted : palette.borderStrong} weight="bold" />
              </Pressable>
            ))}
          </View>
        </Animated.View>
      )}
    </Screen>
  );
}

function PageHero({ page, dark }: { page: SettingsPage; dark: boolean }) {
  return (
    <Card dark={dark} style={[styles.detailHero, dark && styles.detailHeroDark]}>
      <View style={[styles.detailIcon, { backgroundColor: `${page.accent}20` }]}>
        <SymbolView name={page.icon} size={28} tintColor={page.accent} weight="medium" />
      </View>
      <View style={styles.detailCopy}>
        <Text style={[styles.detailTitle, dark && styles.textDark]}>{page.title}</Text>
        <Text style={[styles.detailSubtitle, dark && styles.mutedDark]}>{page.subtitle}</Text>
      </View>
    </Card>
  );
}

function SettingSection({
  section,
  dark,
  toggles,
  onToggle,
}: {
  section: SettingGroup;
  dark: boolean;
  toggles: Record<string, boolean>;
  onToggle: (key: string) => void;
}) {
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionLabel, dark && styles.mutedDark]}>{section.title}</Text>
      <Card dark={dark} style={[styles.sectionCard, dark && styles.sectionCardDark]}>
        {section.items.map((item, index) => (
          <SettingRow
            key={item.key}
            item={item}
            dark={dark}
            enabled={toggles[item.key]}
            isLast={index === section.items.length - 1}
            onToggle={() => onToggle(item.key)}
          />
        ))}
      </Card>
    </View>
  );
}

function SettingRow({
  item,
  dark,
  enabled,
  isLast,
  onToggle,
}: {
  item: SettingItem;
  dark: boolean;
  enabled: boolean;
  isLast: boolean;
  onToggle: () => void;
}) {
  const kind = item.kind ?? 'detail';

  function handlePress() {
    if (kind === 'toggle') {
      onToggle();
      return;
    }
    Alert.alert(item.title, `${item.title} 的详情页将在后续版本中开放。`);
  }

  return (
    <Pressable onPress={handlePress} style={({ pressed }) => [styles.row, !isLast && styles.rowDivider, dark && !isLast && styles.rowDividerDark, pressed && styles.pressed]}>
      <View style={[styles.rowIcon, dark && styles.rowIconDark]}>
        <SymbolView name={item.icon} size={19} tintColor={palette.primary} weight="medium" />
      </View>
      <View style={styles.rowCopy}>
        <Text style={[styles.rowTitle, dark && styles.textDark]}>{item.title}</Text>
        {item.subtitle ? <Text style={[styles.rowSubtitle, dark && styles.mutedDark]}>{item.subtitle}</Text> : null}
      </View>
      {kind === 'toggle' ? (
        <Switch
          value={enabled}
          onValueChange={onToggle}
          trackColor={{ false: dark ? '#2f3d4f' : '#e1e6ef', true: palette.primarySoft }}
          thumbColor={enabled ? palette.primaryBright : '#ffffff'}
          ios_backgroundColor={dark ? '#2f3d4f' : '#e1e6ef'}
        />
      ) : (
        <View style={styles.valueCluster}>
          {item.value ? <Text style={[styles.rowValue, dark && styles.mutedDark]}>{item.value}</Text> : null}
          {kind === 'detail' ? (
            <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} size={15} tintColor={dark ? palette.darkMuted : palette.borderStrong} weight="bold" />
          ) : null}
        </View>
      )}
    </Pressable>
  );
}

function DetailPreview({ page, dark }: { page: SettingsPage; dark: boolean }) {
  return (
    <Card dark={dark} style={[styles.previewCard, dark && styles.previewCardDark]}>
      <Text style={[styles.previewTitle, dark && styles.textDark]}>下一级详情页模板</Text>
      <Text style={[textStyles.body, dark && styles.mutedDark]}>
        {page.title} 内的每一项都可以继续进入详情页：顶部保留返回、主体使用同样的图标行、说明卡片、表单控件和 iOS Toggle，后续工程化可直接按本结构拆分为独立 route。
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  pageStack: {
    gap: 16,
  },
  overviewCard: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 28,
    flexDirection: 'row',
  },
  overviewCardDark: {
    backgroundColor: palette.darkSurface,
  },
  overviewText: {
    flex: 1,
    gap: 8,
  },
  overviewKicker: {
    color: palette.primary,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  kickerDark: {
    color: '#adc6ff',
  },
  snowOrb: {
    alignItems: 'center',
    backgroundColor: palette.primarySoft,
    borderRadius: 28,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  menuGrid: {
    gap: 12,
  },
  menuCard: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: palette.border,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    padding: 15,
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
  },
  menuCardDark: {
    backgroundColor: palette.darkSurface,
    borderColor: palette.darkBorder,
  },
  menuIcon: {
    alignItems: 'center',
    borderRadius: 18,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  menuCopy: {
    flex: 1,
    gap: 3,
  },
  menuTitle: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  menuSubtitle: {
    color: palette.subtle,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  backButtonDark: {
    backgroundColor: palette.darkSurface,
    borderColor: palette.darkBorder,
  },
  backText: {
    color: palette.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  detailHero: {
    alignItems: 'center',
    borderRadius: 28,
    flexDirection: 'row',
    gap: 14,
  },
  detailHeroDark: {
    backgroundColor: palette.darkSurface,
  },
  detailIcon: {
    alignItems: 'center',
    borderRadius: 22,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  detailCopy: {
    flex: 1,
    gap: 5,
  },
  detailTitle: {
    color: palette.ink,
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 27,
  },
  detailSubtitle: {
    color: palette.subtle,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },
  section: {
    gap: 8,
  },
  sectionLabel: {
    color: palette.subtle,
    fontSize: 12,
    fontWeight: '900',
    paddingHorizontal: 8,
    textTransform: 'uppercase',
  },
  sectionCard: {
    borderRadius: 26,
    gap: 0,
    paddingVertical: 0,
  },
  sectionCardDark: {
    backgroundColor: palette.darkSurface,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    minHeight: 72,
    paddingVertical: 12,
  },
  rowDivider: {
    borderBottomColor: 'rgba(193,198,215,0.28)',
    borderBottomWidth: 1,
  },
  rowDividerDark: {
    borderBottomColor: 'rgba(185,195,208,0.14)',
  },
  rowIcon: {
    alignItems: 'center',
    backgroundColor: palette.primarySoft,
    borderRadius: 16,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  rowIconDark: {
    backgroundColor: palette.darkSurfaceLow,
  },
  rowCopy: {
    flex: 1,
    gap: 3,
  },
  rowTitle: {
    color: palette.ink,
    fontSize: 15,
    fontWeight: '800',
  },
  rowSubtitle: {
    color: palette.subtle,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 17,
  },
  valueCluster: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  rowValue: {
    color: palette.subtle,
    fontSize: 13,
    fontWeight: '800',
  },
  previewCard: {
    backgroundColor: '#eef5ff',
    borderColor: 'rgba(0,88,188,0.1)',
    borderRadius: 26,
  },
  previewCardDark: {
    backgroundColor: palette.darkSurfaceLow,
    borderColor: palette.darkBorder,
  },
  previewTitle: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  textDark: {
    color: palette.darkInk,
  },
  mutedDark: {
    color: palette.darkMuted,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.99 }],
  },
});
