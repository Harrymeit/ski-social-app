import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Header, ListItem, palette, Pill, Screen, SectionTitle, textStyles } from '@/components/mvp-ui';
import { conversations, notifications } from '@/data/product-design';

export default function MessagesScreen() {
  return (
    <Screen>
      <Header title="消息" eyebrow="Social inbox" />

      <SectionTitle title="私信" />
      <Card>
        {conversations.map((item) => (
          <Link key={item.id} href={{ pathname: '/chat/[id]', params: { id: item.id } }} asChild>
            <Pressable style={({ pressed }) => [styles.messageRow, pressed && styles.pressed]}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name.slice(0, 1)}</Text>
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <View style={styles.rowBetween}>
                  <Text style={textStyles.h3}>{item.name}</Text>
                  <Text style={textStyles.meta}>{item.time}</Text>
                </View>
                <Text style={textStyles.body}>{item.body}</Text>
              </View>
              {item.unread ? <Pill tone="coral">{item.unread}</Pill> : null}
            </Pressable>
          </Link>
        ))}
      </Card>

      <SectionTitle title="通知中心" />
      <Link href="/notifications" asChild>
        <Pressable>
          <Card>
            {notifications.map((item) => (
              <ListItem key={item.id} icon={item.icon} title={item.title} subtitle={item.body} value={item.time} />
            ))}
          </Card>
        </Pressable>
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  messageRow: {
    alignItems: 'center',
    borderBottomColor: 'rgba(193,198,215,0.28)',
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: palette.primarySoft,
    borderRadius: 18,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  avatarText: {
    color: palette.primary,
    fontSize: 18,
    fontWeight: '900',
  },
  rowBetween: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pressed: {
    opacity: 0.72,
  },
});
