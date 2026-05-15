import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Field, Header, palette, Screen, textStyles } from '@/components/mvp-ui';
import { conversations } from '@/data/product-design';

const chatMessages: Record<string, { sender: string; text: string; time: string }[]> = {
  'conv-1': [
    { sender: 'Lina', text: '明天雪况很好，我们可以走 Alpine Bowl。', time: '09:42' },
    { sender: 'me', text: '太好了！几点在缆车集合？', time: '09:44' },
    { sender: 'Lina', text: '八点半 Main Lodge 门口怎么样？', time: '09:45' },
    { sender: 'me', text: '没问题，我带 GoPro。', time: '09:47' },
    { sender: 'Lina', text: '完美，明天见！记得穿厚点，山顶风大。', time: '09:48' },
  ],
  'conv-2': [
    { sender: 'Jay', text: '我带 GoPro，想拍一个短视频。', time: '昨天' },
    { sender: 'me', text: '赞！你打算走哪条线？', time: '昨天' },
    { sender: 'Jay', text: 'KT-22 那边雪最好，中午可以在 Alpine Bar 碰头。', time: '昨天' },
    { sender: 'me', text: '好，到时候我也带上 Osmo Action。', time: '昨天' },
  ],
  'conv-3': [
    { sender: 'Mika', text: '新手路线推荐收藏了，谢谢！', time: '周二' },
    { sender: 'me', text: '不客气！你下次去哪个雪场？', time: '周二' },
    { sender: 'Mika', text: '想去 Mammoth 绿道练习 carving，有什么建议吗？', time: '周二' },
    { sender: 'me', text: 'Discovery Chair 那边最合适，坡度缓、雪道长，可以先从那里开始。', time: '周二' },
  ],
};

const defaultMessages = [
  { sender: 'me', text: '你好！最近雪况怎么样？', time: '刚刚' },
  { sender: 'other', text: '还不错，打算这周末去一趟。', time: '刚刚' },
];

export default function ChatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const conversation = conversations.find((c) => c.id === id) ?? conversations[0];
  const messages = chatMessages[id] ?? defaultMessages;

  return (
    <Screen>
      <Header title={conversation.name} eyebrow="私信" />

      <View style={styles.messageList}>
        {messages.map((msg, i) => {
          const isMe = msg.sender === 'me';
          return (
            <View key={i} style={[styles.bubbleRow, isMe && styles.bubbleRowMe]}>
              {!isMe ? (
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{conversation.name.slice(0, 1)}</Text>
                </View>
              ) : null}
              <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
                <Text style={[styles.bubbleText, isMe && styles.bubbleTextMe]}>{msg.text}</Text>
                <Text style={[styles.bubbleTime, isMe && styles.bubbleTimeMe]}>{msg.time}</Text>
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.inputBar}>
        <Field label="" placeholder="输入消息..." style={styles.input} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  messageList: {
    gap: 14,
  },
  bubbleRow: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 10,
    maxWidth: '82%',
  },
  bubbleRowMe: {
    alignSelf: 'flex-end',
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: palette.primarySoft,
    borderRadius: 16,
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  avatarText: {
    color: palette.primary,
    fontSize: 14,
    fontWeight: '900',
  },
  bubble: {
    borderRadius: 20,
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  bubbleOther: {
    backgroundColor: palette.surface,
    borderBottomLeftRadius: 6,
    borderColor: palette.border,
    borderWidth: 1,
  },
  bubbleMe: {
    backgroundColor: palette.primaryBright,
    borderBottomRightRadius: 6,
  },
  bubbleText: {
    color: palette.ink,
    fontSize: 14,
    lineHeight: 20,
  },
  bubbleTextMe: {
    color: '#ffffff',
  },
  bubbleTime: {
    color: palette.subtle,
    fontSize: 11,
    fontWeight: '600',
  },
  bubbleTimeMe: {
    color: 'rgba(255,255,255,0.72)',
  },
  inputBar: {
    marginTop: 8,
  },
  input: {
    borderRadius: 22,
    minHeight: 46,
  },
});
