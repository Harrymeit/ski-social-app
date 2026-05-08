import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, EmptyState, Header, Pill, Screen, textStyles } from '@/components/mvp-ui';
import { useAppStore } from '@/data/app-store';

export default function MyPostsScreen() {
  const store = useAppStore();
  const myPosts = store.posts.filter((post) =>
    store.postMembers.some((member) => member.postId === post.id && member.profileId === store.currentUserId),
  );

  return (
    <Screen>
      <Header title="我的帖子" eyebrow="Trips" />
      {myPosts.length === 0 ? (
        <EmptyState title="还没有加入任何帖子" body="从发现页通过邀请加入，或发布自己的拼车/拼房帖。" />
      ) : null}
      {myPosts.map((post) => {
        const invite = store.postInvites.find((item) => item.postId === post.id);
        const members = store.membersForPost(post.id);
        return (
          <Card key={post.id}>
            <View style={styles.row}>
              <Pill tone={post.type === 'carpool' ? 'teal' : 'coral'}>{post.type === 'carpool' ? '拼车' : '拼房'}</Pill>
              <Pill tone="neutral">{members.length}/{post.capacity}</Pill>
            </View>
            <Text style={textStyles.h2}>{post.title}</Text>
            <Text style={textStyles.body}>{post.resort} · {post.tripDate}</Text>
            <Text style={textStyles.body}>{post.locationText}</Text>
            <View style={styles.memberWrap}>
              {members.map((member) => <Pill key={member.id}>{member.nickname}</Pill>)}
            </View>
            <View style={styles.inviteBox}>
              <Text style={styles.inviteLabel}>邀请链接码</Text>
              <Text style={styles.inviteCode}>{invite ? invite.code : '在发现页打开帖子后生成'}</Text>
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  memberWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  inviteBox: {
    backgroundColor: '#f7fafb',
    borderRadius: 8,
    gap: 4,
    padding: 12,
  },
  inviteLabel: {
    color: '#62717a',
    fontSize: 12,
    fontWeight: '800',
  },
  inviteCode: {
    color: '#172126',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0,
  },
});
