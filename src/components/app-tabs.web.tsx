import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import React from 'react';
import { Pressable, View, StyleSheet, Text } from 'react-native';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

import { MaxContentWidth, Spacing } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="discover" href="/" asChild>
            <TabButton>发现</TabButton>
          </TabTrigger>
          <TabTrigger name="my-posts" href="/my-posts" asChild>
            <TabButton>我的帖子</TabButton>
          </TabTrigger>
          <TabTrigger name="ledgers" href="/ledgers" asChild>
            <TabButton>账本</TabButton>
          </TabTrigger>
          <TabTrigger name="profile" href="/profile" asChild>
            <TabButton>我的</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, ...props }: TabTriggerSlotProps) {
  return (
    <Pressable {...props} style={({ pressed }) => [styles.pressed, pressed && styles.pressedActive]}>
      <View style={[styles.tabButtonView, isFocused ? styles.tabButtonActive : null]}>
        <Text style={[styles.tabButtonText, isFocused ? styles.tabButtonTextActive : null]}>
          {children}
        </Text>
      </View>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      <ThemedView type="backgroundElement" style={styles.innerContainer}>
        <Text style={styles.brandText}>Snow Social</Text>
        {props.children}
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    width: '100%',
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: '#080d14',
    borderTopWidth: 1,
    borderTopColor: '#2a3f52',
  },
  innerContainer: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
    gap: 12,
    maxWidth: 800,
    backgroundColor: '#0f1a24',
    borderWidth: 1,
    borderColor: '#2a3f52',
  },
  brandText: {
    marginRight: 'auto',
    fontSize: 15,
    fontWeight: '900',
    color: '#00d4ff',
    letterSpacing: 0.5,
  },
  pressed: {
    opacity: 0.7,
  },
  pressedActive: {
    opacity: 0.5,
  },
  tabButtonView: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: 'transparent',
  },
  tabButtonActive: {
    backgroundColor: '#00d4ff15',
  },
  tabButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8a9ab0',
    letterSpacing: 0.3,
  },
  tabButtonTextActive: {
    color: '#00d4ff',
  },
});
