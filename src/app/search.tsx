import { Link } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, EmptyState, Field, Header, ListItem, MediaCard, Screen, SectionTitle, textStyles } from '@/components/mvp-ui';
import { feedPosts, gear, resorts } from '@/data/product-design';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return { posts: [], resorts: [], gear: [] };
    return {
      posts: feedPosts.filter(
        (p) => p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q) || p.description.toLowerCase().includes(q),
      ),
      resorts: resorts.filter((r) => r.name.toLowerCase().includes(q) || r.region.toLowerCase().includes(q)),
      gear: gear.filter((g) => g.name.toLowerCase().includes(q) || g.brand.toLowerCase().includes(q)),
    };
  }, [q]);

  const hasResults = results.posts.length > 0 || results.resorts.length > 0 || results.gear.length > 0;

  return (
    <Screen>
      <Header title="搜索" eyebrow="Explore Snow Social" />
      <Field label="" value={query} onChangeText={setQuery} placeholder="搜索雪场、装备、帖子、雪友..." />

      {!q ? (
        <EmptyState title="输入关键词开始搜索" body="支持搜索雪场名称、装备品牌、帖子标题和作者。" />
      ) : !hasResults ? (
        <EmptyState title="未找到相关内容" body={`没有找到与“${query}”相关的结果，试试别的关键词。`} />
      ) : (
        <View style={styles.results}>
          {results.resorts.length > 0 ? (
            <View>
              <SectionTitle title="雪场" />
              {results.resorts.map((resort) => (
                <Link key={resort.id} href={{ pathname: '/resort-detail', params: { id: resort.id } }} asChild>
                  <Card>
                    <ListItem icon="M" title={resort.name} subtitle={`${resort.region} · ${resort.temp} · ${resort.snow}`} value={resort.lifts} />
                  </Card>
                </Link>
              ))}
            </View>
          ) : null}

          {results.posts.length > 0 ? (
            <View>
              <SectionTitle title="帖子" />
              <View style={styles.grid}>
                {results.posts.map((post) => (
                  <Link key={post.id} href={{ pathname: '/post/[id]', params: { id: post.id } }} asChild>
                    <MediaCard style={styles.gridItem} image={post.image} title={post.title} subtitle={`by ${post.author}`} meta={post.meta} height={160} badge={post.type} />
                  </Link>
                ))}
              </View>
            </View>
          ) : null}

          {results.gear.length > 0 ? (
            <View>
              <SectionTitle title="装备" />
              <View style={styles.grid}>
                {results.gear.map((item) => (
                  <Link key={item.id} href={{ pathname: '/gear/[id]', params: { id: item.id } }} asChild>
                    <MediaCard style={styles.gridItem} image={item.image} title={item.name} subtitle={item.brand} meta={item.price} height={160} badge="Gear" />
                  </Link>
                ))}
              </View>
            </View>
          ) : null}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  results: {
    gap: 20,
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
