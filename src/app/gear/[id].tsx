import { Image } from 'expo-image';
import { Link, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, Card, ChipRow, Header, MediaCard, Pill, Screen, SectionTitle, textStyles } from '@/components/mvp-ui';
import { gear } from '@/data/product-design';

export default function GearDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = gear.find((g) => g.id === id) ?? gear[0];
  const related = gear.filter((g) => g.id !== item.id).slice(0, 2);

  return (
    <Screen>
      <Header title={item.name} eyebrow="Gear detail" />

      <View style={styles.hero}>
        <Image source={{ uri: item.image }} style={styles.heroImage} contentFit="cover" />
      </View>

      <Card>
        <View style={styles.brandRow}>
          <Text style={textStyles.h2}>{item.name}</Text>
          <Pill tone="gold">{item.price}</Pill>
        </View>
        <Text style={textStyles.body}>品牌：{item.brand}</Text>
        <Text style={textStyles.body}>{item.description}</Text>
      </Card>

      {item.topics ? (
        <View>
          <SectionTitle title="相关分类" />
          <ChipRow items={item.topics} />
        </View>
      ) : null}

      <Link href="/shop" asChild>
        <Button label="返回商城查看更多装备" onPress={() => {}} variant="secondary" />
      </Link>

      <SectionTitle title="相关装备" />
      <View style={styles.relatedGrid}>
        {related.map((g) => (
          <Link key={g.id} href={{ pathname: '/gear/[id]', params: { id: g.id } }} asChild>
            <MediaCard style={styles.relatedItem} image={g.image} title={g.name} subtitle={g.brand} meta={g.price} height={170} badge="Gear" />
          </Link>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: 24,
    height: 280,
    overflow: 'hidden',
  },
  heroImage: {
    height: '100%',
    width: '100%',
  },
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  relatedGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  relatedItem: {
    flex: 1,
  },
});
