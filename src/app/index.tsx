import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, Field, Header, palette, Pill, Screen, textStyles } from '@/components/mvp-ui';
import { useAppStore } from '@/data/app-store';
import { Post } from '@/types/domain';

const postTypeLabel = {
  carpool: '拼车',
  lodging: '拼房',
};

export default function DiscoverScreen() {
  const store = useAppStore();
  const [filter, setFilter] = useState<'all' | 'carpool' | 'lodging'>('all');
  const [expandedId, setExpandedId] = useState<string | undefined>(store.posts[0]?.id);
  const [comment, setComment] = useState('');
  const [draft, setDraft] = useState({
    type: 'carpool' as Post['type'],
    title: '',
    resort: '',
    tripDate: '',
    locationText: '',
    capacity: '4',
    description: '',
  });

  const visiblePosts = useMemo(
    () => store.posts.filter((post) => filter === 'all' || post.type === filter),
    [filter, store.posts],
  );

  const expandedPost = store.posts.find((post) => post.id === expandedId);
  const joined = expandedPost
    ? store.postMembers.some((member) => member.postId === expandedPost.id && member.profileId === store.currentUserId)
    : false;

  function submitPost() {
    if (!draft.title.trim() || !draft.resort.trim() || !draft.tripDate.trim()) return;
    store.createPost({
      type: draft.type,
      title: draft.title.trim(),
      resort: draft.resort.trim(),
      tripDate: draft.tripDate.trim(),
      locationText: draft.locationText.trim() || '待补充集合地点',
      capacity: Number(draft.capacity) || 4,
      description: draft.description.trim(),
    });
    setDraft({ type: 'carpool', title: '', resort: '', tripDate: '', locationText: '', capacity: '4', description: '' });
  }

  return (
    <Screen>
      <Header title="发现雪友行程" eyebrow="Snow Social" />

      <View style={styles.segment}>
        {(['all', 'carpool', 'lodging'] as const).map((item) => (
          <Pressable
            key={item}
            onPress={() => setFilter(item)}
            style={[styles.segmentItem, filter === item && styles.segmentItemActive]}>
            <Text style={[styles.segmentText, filter === item && styles.segmentTextActive]}>
              {item === 'all' ? '全部' : postTypeLabel[item]}
            </Text>
          </Pressable>
        ))}
      </View>

      {visiblePosts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          expanded={expandedId === post.id}
          onToggle={() => setExpandedId(expandedId === post.id ? undefined : post.id)}
        />
      ))}

      {expandedPost ? (
        <Card>
          <View style={styles.rowBetween}>
            <Text style={textStyles.h3}>帖子协作</Text>
            <Pill tone={joined ? 'teal' : 'gold'}>{joined ? '已加入' : '仅邀请加入'}</Pill>
          </View>
          <Text style={textStyles.body}>{expandedPost.description || '创建者还没有补充更多说明。'}</Text>
          <View style={styles.memberWrap}>
            {store.membersForPost(expandedPost.id).map((member) => (
              <Pill key={member.id} tone="neutral">{member.nickname}</Pill>
            ))}
          </View>
          <View style={styles.actions}>
            <Button label={joined ? '退出帖子' : '加入帖子'} variant={joined ? 'ghost' : 'primary'} onPress={() => joined ? store.leavePost(expandedPost.id) : store.joinPost(expandedPost.id)} />
            <Button label="生成邀请链接" variant="secondary" onPress={() => store.createInvite(expandedPost.id)} />
          </View>

          <View style={styles.divider} />
          <Text style={textStyles.h3}>留言</Text>
          {store.commentsForPost(expandedPost.id).map((item) => (
            <View key={item.id} style={styles.comment}>
              <Text style={styles.commentAuthor}>{store.profileById(item.authorId)?.nickname}</Text>
              <Text style={textStyles.body}>{item.content}</Text>
            </View>
          ))}
          <Field label="新增留言" value={comment} onChangeText={setComment} placeholder="确认集合时间、装备空间、入住安排..." />
          <Button
            label="发布留言"
            onPress={() => {
              store.addComment(expandedPost.id, comment);
              setComment('');
            }}
          />
        </Card>
      ) : null}

      <Card>
        <Text style={textStyles.h2}>发布新帖子</Text>
        <View style={styles.segment}>
          {(['carpool', 'lodging'] as const).map((type) => (
            <Pressable
              key={type}
              onPress={() => setDraft((current) => ({ ...current, type }))}
              style={[styles.segmentItem, draft.type === type && styles.segmentItemActive]}>
              <Text style={[styles.segmentText, draft.type === type && styles.segmentTextActive]}>{postTypeLabel[type]}</Text>
            </Pressable>
          ))}
        </View>
        <Field label="标题" value={draft.title} onChangeText={(title) => setDraft((current) => ({ ...current, title }))} placeholder="例如：周六 Mammoth 拼车还剩 2 位" />
        <Field label="雪场" value={draft.resort} onChangeText={(resort) => setDraft((current) => ({ ...current, resort }))} placeholder="Mammoth Mountain" />
        <Field label="日期" value={draft.tripDate} onChangeText={(tripDate) => setDraft((current) => ({ ...current, tripDate }))} placeholder="2026-05-16" />
        <Field label="集合/住宿地点" value={draft.locationText} onChangeText={(locationText) => setDraft((current) => ({ ...current, locationText }))} placeholder="只填写文字地点，MVP 不接地图" />
        <Field label="人数上限" value={draft.capacity} onChangeText={(capacity) => setDraft((current) => ({ ...current, capacity }))} keyboardType="number-pad" />
        <Field label="说明" value={draft.description} onChangeText={(description) => setDraft((current) => ({ ...current, description }))} multiline placeholder="时间、费用、装备空间、入住偏好..." />
        <Button label="发布" onPress={submitPost} />
      </Card>
    </Screen>
  );
}

function PostCard({ post, expanded, onToggle }: { post: Post; expanded: boolean; onToggle: () => void }) {
  const store = useAppStore();
  const members = store.membersForPost(post.id);
  const spotsLeft = Math.max(post.capacity - members.length, 0);
  return (
    <Pressable onPress={onToggle}>
      <Card>
        <View style={styles.rowBetween}>
          <Pill tone={post.type === 'carpool' ? 'blue' : 'coral'}>{postTypeLabel[post.type]}</Pill>
          <Text style={textStyles.meta}>{spotsLeft} 个空位</Text>
        </View>
        <Text style={textStyles.h2}>{post.title}</Text>
        <Text style={textStyles.body}>{post.resort} · {post.tripDate}</Text>
        <Text style={textStyles.body}>{post.locationText}</Text>
        <View style={styles.memberWrap}>
          {members.map((member) => <Pill key={member.id}>{member.nickname}</Pill>)}
        </View>
        {expanded ? <Text style={styles.openHint}>正在查看协作区</Text> : null}
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  segment: {
    backgroundColor: palette.frost,
    borderRadius: 10,
    flexDirection: 'row',
    gap: 6,
    padding: 5,
    borderWidth: 1,
    borderColor: palette.rim,
  },
  segmentItem: {
    alignItems: 'center',
    borderRadius: 8,
    flex: 1,
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  segmentItemActive: {
    backgroundColor: palette.slate,
    borderWidth: 1,
    borderColor: palette.rim,
  },
  segmentText: {
    color: palette.muted,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.3,
  },
  segmentTextActive: {
    color: palette.ice,
  },
  rowBetween: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  memberWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  divider: {
    backgroundColor: palette.rim,
    height: 1,
    marginVertical: 4,
  },
  comment: {
    backgroundColor: palette.frost,
    borderRadius: 10,
    gap: 6,
    padding: 12,
    borderWidth: 1,
    borderColor: palette.rim,
  },
  commentAuthor: {
    color: palette.ice,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  openHint: {
    color: palette.aurora,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
