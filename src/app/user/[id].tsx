import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, Card, Header, images, MediaCard, Pill, Screen, Stat, textStyles } from '@/components/mvp-ui';
import { feedPosts } from '@/data/product-design';

const userProfiles: Record<string, { name: string; bio: string; tags: string[]; cover: string }> = {
  Lina: { name: 'Lina', bio: 'Tahoe local · Freeride / Backcountry', tags: ['高级道', '摄影'], cover: images.resort },
  Jay: { name: 'Jay', bio: 'Bay Area weekend warrior · Snowboard', tags: ['公园', '视频创作'], cover: images.hero },
  Mika: { name: 'Mika', bio: '新手进阶中 · 绿道 → 蓝道', tags: ['Carving', '装备控'], cover: images.trail },
  Tai: { name: 'Tai', bio: 'Snowboard / Travel / Gear', tags: ['高级雪山旅行', '装备控'], cover: images.profile },
};

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const authorName = id ?? 'Tai';
  const profile = userProfiles[authorName] ?? userProfiles.Tai;
  const userPosts = feedPosts.filter((p) => p.author === authorName);

  return (
    <Screen>
      <Header title={profile.name} eyebrow="Outdoor identity" />

      <View style={styles.profileHero}>
        <Image source={{ uri: profile.cover }} style={styles.cover} contentFit="cover" />
        <View style={styles.coverScrim} />
        <View style={styles.profileContent}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile.name.slice(0, 1)}</Text>
          </View>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.bio}>{profile.bio}</Text>
          <View style={styles.profileTags}>
            {profile.tags.map((tag) => (
              <Pill key={tag} tone="dark">{tag}</Pill>
            ))}
          </View>
        </View>
      </View>

      <Card style={styles.statsCard}>
        <Stat value={`${userPosts.length}`} label="发布" />
        <Stat value="1.2k" label="粉丝" />
        <Stat value="8.4k" label="获赞" />
        <Stat value="62" label="收藏" />
      </Card>

      <Button label="关注" onPress={() => {}} />

      <Text style={textStyles.h2}>发布内容</Text>
      <View style={styles.grid}>
        {userPosts.map((post) => (
          <MediaCard key={post.id} style={styles.gridItem} image={post.image} title={post.title} meta={post.meta} height={170} badge={post.type} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileHero: {
    borderRadius: 28,
    height: 330,
    overflow: 'hidden',
  },
  cover: {
    height: '100%',
    width: '100%',
  },
  coverScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(4,12,20,0.28)',
  },
  profileContent: {
    alignItems: 'center',
    bottom: 22,
    gap: 8,
    left: 18,
    position: 'absolute',
    right: 18,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 32,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  avatarText: {
    color: '#0058bc',
    fontSize: 26,
    fontWeight: '900',
  },
  name: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '800',
  },
  bio: {
    color: '#f4f8ff',
    fontSize: 14,
    fontWeight: '700',
  },
  profileTags: {
    flexDirection: 'row',
    gap: 8,
  },
  statsCard: {
    flexDirection: 'row',
  },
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
