import { Link, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Header, MediaCard, Screen, SectionTitle } from '@/components/mvp-ui';
import { feedPosts } from '@/data/product-design';

export default function TopicFeedScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const topicName = name ?? '#春季滑雪';
  const posts = feedPosts.filter(
    (p) => p.topics?.some((t) => t.includes(topicName)) ?? p.title.includes(topicName),
  );

  return (
    <Screen>
      <Header title={topicName} eyebrow={`${posts.length} 篇内容`} />

      <SectionTitle title="相关帖子" />
      <View style={styles.grid}>
        {posts.map((post) => (
          <Link key={post.id} href={{ pathname: '/post/[id]', params: { id: post.id } }} asChild>
            <MediaCard
              style={styles.gridItem}
              image={post.image}
              title={post.title}
              subtitle={`by ${post.author}`}
              meta={post.meta}
              height={190}
              badge={post.type}
            />
          </Link>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    flexBasis: '48%',
    flexGrow: 1,
  },
});
