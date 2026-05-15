import { Link } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Header, MediaCard, Pill, Screen, SectionTitle, textStyles } from '@/components/mvp-ui';
import { gear } from '@/data/product-design';

const categories = ['滑雪板', '雪镜', '头盔', '穿搭', '护具', '配件'];

export default function GearShopScreen() {
  return (
    <Screen>
      <Header title="装备商城" eyebrow="Premium outdoor gear" />
      <Card style={styles.editorial}>
        <Pill tone="primary">High-end selection</Pill>
        <Text style={styles.editorialTitle}>从雪镜到外壳，按雪况搭配你的整套装备</Text>
        <Text style={textStyles.body}>偏高端户外品牌风格，强调性能、材质和真实雪场使用场景。</Text>
      </Card>

      <SectionTitle title="分类" />
      <View style={styles.categoryGrid}>
        {categories.map((item) => (
          <Link key={item} href={{ pathname: '/search', params: { q: item } }} asChild>
            <Pressable>
              <Card style={styles.category}>
                <Text style={styles.categoryText}>{item}</Text>
              </Card>
            </Pressable>
          </Link>
        ))}
      </View>

      <SectionTitle title="精选装备" action="筛选" />
      <View style={styles.grid}>
        {gear.map((item) => (
          <Link key={item.id} href={{ pathname: '/gear/[id]', params: { id: item.id } }} asChild>
            <MediaCard style={styles.gridItem} image={item.image} title={item.name} subtitle={item.brand} meta={item.price} height={190} badge="Shop" />
          </Link>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  editorial: {
    backgroundColor: '#111416',
  },
  editorialTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  category: {
    minWidth: '30%',
    paddingVertical: 18,
  },
  categoryText: {
    color: '#191c1d',
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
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
