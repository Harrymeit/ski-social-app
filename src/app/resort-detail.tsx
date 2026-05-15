import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, Header, images, Pill, Screen, SectionTitle, Stat, textStyles } from '@/components/mvp-ui';
import { resorts } from '@/data/product-design';

const resortDetails: Record<string, { lifts: string[]; route: string; review: { author: string; rating: string; time: string; text: string } }> = {
  mammoth: {
    lifts: ['Panorama Gondola · Open', 'Chair 23 · Wind hold', 'Discovery Chair · Open', 'Broadway Express · Open'],
    route: 'Main Lodge → Stump Alley → Face Lift → McCoy Station，适合中高级雪友热身。',
    review: { author: 'Tai', rating: '4.9/5', time: '今天', text: '雪质很干净，下午山顶风大，建议带低光镜片。' },
  },
  tahoe: {
    lifts: ['KT-22 · Open', 'Headwall · Open', 'Siberia Bowl · Open', 'Gold Coast · Open'],
    route: 'KT-22 → Headwall → Siberia Bowl → Alpine Bar，经典高级线路。',
    review: { author: 'Jay', rating: '4.8/5', time: '昨天', text: '蓝鸟天视野绝佳，KT-22 上午雪最好。' },
  },
  parkcity: {
    lifts: ['Town Lift · Open', 'Silver Star · Open', 'King Con · Open', 'Eagle · Maintenance'],
    route: 'Town Lift → Silver Star → King Con Express，适合初中级雪友。',
    review: { author: 'Lina', rating: '4.7/5', time: '2天前', text: '雪道很宽，适合练习 carving，人也不多。' },
  },
};

export default function ResortDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const resortId = id ?? 'mammoth';
  const resort = resorts.find((r) => r.id === resortId) ?? resorts[0];
  const details = resortDetails[resortId] ?? resortDetails.mammoth;

  return (
    <Screen>
      <Header title={resort.name} eyebrow="Resort detail" />
      <View style={styles.hero}>
        <Image source={{ uri: resort.image }} style={styles.heroImage} contentFit="cover" />
        <View style={styles.scrim} />
        <View style={styles.heroBody}>
          <Pill tone="dark">{resort.region} · 3,371m</Pill>
          <Text style={styles.heroTitle}>粉雪、长坡道和电影感山脊</Text>
        </View>
      </View>

      <Card style={styles.stats}>
        <Stat value={resort.temp} label="天气" />
        <Stat value={resort.snow.replace(/[^0-9cm]/g, '')} label="新雪" />
        <Stat value={resort.lifts} label="缆车" />
        <Stat value={resortId === 'parkcity' ? '90%' : resortId === 'tahoe' ? '85%' : '88%'} label="开放" />
      </Card>

      <SectionTitle title="缆车开放情况" />
      <Card>
        {details.lifts.map((item) => (
          <View key={item} style={styles.liftRow}>
            <Text style={textStyles.h3}>{item.split(' · ')[0]}</Text>
            <Pill tone={item.includes('Wind') || item.includes('Maintenance') ? 'gold' : 'mint'}>{item.split(' · ')[1]}</Pill>
          </View>
        ))}
      </Card>

      <SectionTitle title="地图与推荐路线" />
      <Card style={styles.mapCard}>
        <Image source={{ uri: images.map }} style={styles.map} contentFit="cover" />
        <View style={styles.routePanel}>
          <Text style={textStyles.h3}>推荐路线</Text>
          <Text style={textStyles.body}>{details.route}</Text>
        </View>
      </Card>

      <SectionTitle title="用户评价" />
      <Card>
        <Text style={textStyles.h3}>"{details.review.text}"</Text>
        <Text style={textStyles.meta}>{details.review.author} · {details.review.rating} · {details.review.time}</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: 28,
    height: 360,
    overflow: 'hidden',
  },
  heroImage: {
    height: '100%',
    width: '100%',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(4,12,20,0.25)',
  },
  heroBody: {
    bottom: 18,
    gap: 10,
    left: 18,
    position: 'absolute',
    right: 18,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 36,
  },
  stats: {
    flexDirection: 'row',
  },
  liftRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mapCard: {
    overflow: 'hidden',
    padding: 0,
  },
  map: {
    height: 220,
    width: '100%',
  },
  routePanel: {
    gap: 8,
    padding: 16,
  },
});
