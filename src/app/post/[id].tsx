import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, Header, MediaCard, Pill, Screen, SectionTitle, textStyles } from '@/components/mvp-ui';
import { feedPosts } from '@/data/product-design';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const post = feedPosts.find((p) => p.id === id) ?? feedPosts[0];
  const related = feedPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <Screen>
      <Header title={post.title} eyebrow={post.type} />

      <View style={styles.hero}>
        <Image source={{ uri: post.image }} style={styles.heroImage} contentFit="cover" />
      </View>

      <View style={styles.metaRow}>
        <Pill tone="primary">{post.type}</Pill>
        <Text style={textStyles.body}>by {post.author}</Text>
        <Text style={textStyles.meta}>{post.meta}</Text>
      </View>

      <Card>
        <Text style={textStyles.body}>{post.description}</Text>
      </Card>

      {post.topics ? (
        <View style={styles.topicRow}>
          {post.topics.map((t) => (
            <Pill key={t} tone="mint">{t}</Pill>
          ))}
        </View>
      ) : null}

      <SectionTitle title="相关推荐" />
      <View style={styles.relatedGrid}>
        {related.map((item) => (
          <MediaCard
            key={item.id}
            style={styles.relatedItem}
            image={item.image}
            title={item.title}
            subtitle={`by ${item.author}`}
            meta={item.meta}
            height={160}
            badge={item.type}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: 24,
    height: 300,
    overflow: 'hidden',
  },
  heroImage: {
    height: '100%',
    width: '100%',
  },
  metaRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  topicRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  relatedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  relatedItem: {
    flexBasis: '48%',
    flexGrow: 1,
  },
});
