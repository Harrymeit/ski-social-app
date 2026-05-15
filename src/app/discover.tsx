import { Image } from 'expo-image';
import { Link } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card, ChipRow, Header, images, MediaCard, Pill, Screen, SearchBar, SectionTitle, textStyles } from '@/components/mvp-ui';
import { gear, resorts, topics } from '@/data/product-design';

export default function DiscoverScreen() {
  return (
    <Screen>
      <Header title="发现" eyebrow="Explore mountain culture" />
      <Link href="/search" asChild>
        <Pressable>
          <SearchBar placeholder="搜索目的地、雪况、装备评测" />
        </Pressable>
      </Link>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        {['雪场探索', '今日雪况', '装备', '路线', '教学', '旅行'].map((item) => (
          <Link key={item} href={{ pathname: '/topic/[name]', params: { name: `#${item}` } }} asChild>
            <Pressable>
              <Pill tone="neutral">{item}</Pill>
            </Pressable>
          </Link>
        ))}
      </ScrollView>

      <SectionTitle title="今日雪况" action="实时" />
      <View style={styles.weatherGrid}>
        {resorts.map((resort) => (
          <Link key={resort.id} href={{ pathname: '/resort-detail', params: { id: resort.id } }} asChild>
            <Card style={styles.weatherCard}>
              <Image source={{ uri: resort.image }} style={styles.weatherImage} contentFit="cover" />
              <Text style={textStyles.h3}>{resort.name}</Text>
              <Text style={textStyles.body}>{resort.temp} · {resort.snow}</Text>
              <Pill tone="mint">{resort.lifts} lifts</Pill>
            </Card>
          </Link>
        ))}
      </View>

      <SectionTitle title="热门目的地" />
      <MediaCard image={images.resort} title="Lake Tahoe 蓝鸟日计划" subtitle="适合中高级滑雪者，包含拍照点和午餐路线。" meta="Trending · 42k views" height={210} badge="Destination" />

      <View style={styles.sectionRow}>
        <SectionTitle title="装备推荐" />
        <Link href="/shop" asChild>
          <Pressable>
            <Text style={styles.sectionAction}>商城</Text>
          </Pressable>
        </Link>
      </View>
      <View style={styles.gearGrid}>
        {gear.slice(0, 2).map((item) => (
          <Link key={item.id} href={{ pathname: '/gear/[id]', params: { id: item.id } }} asChild>
            <MediaCard style={styles.gridItem} image={item.image} title={item.name} subtitle={item.brand} meta={item.price} height={160} badge="Gear" />
          </Link>
        ))}
      </View>

      <SectionTitle title="Trending Topics" />
      <Card>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topicRow}>
          {topics.map((item) => (
            <Link key={item} href={{ pathname: '/topic/[name]', params: { name: item } }} asChild>
              <Pressable>
                <Pill tone={item === topics[0] ? 'primary' : 'neutral'}>{item}</Pill>
              </Pressable>
            </Link>
          ))}
        </ScrollView>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chipRow: {
    gap: 8,
    paddingRight: 16,
  },
  weatherGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  weatherCard: {
    flex: 1,
    padding: 10,
  },
  weatherImage: {
    borderRadius: 14,
    height: 92,
    width: '100%',
  },
  sectionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionAction: {
    color: '#0058bc',
    fontSize: 13,
    fontWeight: '700',
  },
  gearGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  gridItem: {
    flex: 1,
  },
  topicRow: {
    gap: 8,
    paddingRight: 16,
  },
});
