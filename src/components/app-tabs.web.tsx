import { Tabs, TabList, TabTrigger, TabSlot, TabTriggerSlotProps, TabListProps } from 'expo-router/ui';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MaxContentWidth } from '@/constants/theme';

const tabs = [
  { name: 'index', href: '/', label: '首页', icon: 'H' },
  { name: 'discover', href: '/discover', label: '发现', icon: 'D' },
  { name: 'create', href: '/create', label: '发布', icon: '+' },
  { name: 'messages', href: '/messages', label: '消息', icon: 'M' },
  { name: 'profile', href: '/profile', label: '我的', icon: 'P' },
];

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          {tabs.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href as never} asChild>
              <TabButton icon={tab.icon} isCreate={tab.name === 'create'}>
                {tab.label}
              </TabButton>
            </TabTrigger>
          ))}
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({
  children,
  isFocused,
  icon,
  isCreate = false,
  ...props
}: TabTriggerSlotProps & { icon: string; isCreate?: boolean }) {
  return (
    <Pressable {...props} style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}>
      <View style={[styles.iconShell, isFocused && styles.iconShellActive, isCreate && styles.createShell]}>
        <Text style={[styles.iconText, isFocused && styles.iconTextActive, isCreate && styles.createText]}>{icon}</Text>
      </View>
      <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>{children}</Text>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      <View style={styles.innerContainer}>{props.children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    alignItems: 'center',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    left: 0,
    paddingHorizontal: 16,
    paddingVertical: 12,
    position: 'absolute',
    right: 0,
  },
  innerContainer: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderColor: '#e1e6ef',
    borderRadius: 28,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'space-around',
    maxWidth: MaxContentWidth,
    paddingHorizontal: 8,
    paddingVertical: 8,
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    width: '100%',
  },
  tabButton: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },
  iconShell: {
    alignItems: 'center',
    backgroundColor: '#f3f4f5',
    borderRadius: 999,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  iconShellActive: {
    backgroundColor: '#d8e2ff',
  },
  createShell: {
    backgroundColor: '#0070eb',
    height: 44,
    marginTop: -16,
    width: 44,
  },
  iconText: {
    color: '#717786',
    fontSize: 13,
    fontWeight: '900',
  },
  iconTextActive: {
    color: '#0058bc',
  },
  createText: {
    color: '#ffffff',
    fontSize: 22,
    lineHeight: 22,
  },
  tabLabel: {
    color: '#717786',
    fontSize: 11,
    fontWeight: '700',
  },
  tabLabelActive: {
    color: '#0058bc',
  },
  pressed: {
    opacity: 0.68,
  },
});
