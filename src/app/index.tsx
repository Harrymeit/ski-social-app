import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Card, ChipRow, HeroCard, images, MediaCard, palette, Pill, Screen, SectionTitle, textStyles } from '@/components/mvp-ui';
import { feedPosts, resorts, topics } from '@/data/product-design';

const homeCategories = [
  { key: 'resorts', label: '雪场', icon: { ios: 'mountain.2', android: 'landscape', web: 'landscape' } },
  { key: 'gear', label: '装备', icon: { ios: 'backpack', android: 'backpack', web: 'backpack' } },
  { key: 'guides', label: '攻略', icon: { ios: 'map', android: 'explore', web: 'explore' } },
  { key: 'video', label: '视频', icon: { ios: 'play.rectangle', android: 'smart_display', web: 'smart_display' } },
] as const;

type HomeCategoryKey = (typeof homeCategories)[number]['key'];

const categoryCopy: Record<HomeCategoryKey, { title: string; body: string }> = {
  resorts: { title: '雪场实时体验集合', body: '查看 Mammoth、Tahoe 和 Park City 的雪况、缆车、路线与真实评价。' },
  gear: { title: '装备搭配灵感', body: '从雪镜到外壳，按照天气、强度和拍摄场景挑选高端户外装备。' },
  guides: { title: '进阶攻略', body: '覆盖 carving、新手路线、拍摄点和雪场社交局的实用笔记。' },
  video: { title: '沉浸式滑雪视频', body: '短弯、粉雪、山顶视角和装备实拍，以更电影感的方式发现内容。' },
};

export default function HomeFeed() {
  const [selectedCategory, setSelectedCategory] = React.useState<HomeCategoryKey>('resorts');
  const activeCategory = homeCategories.find((category) => category.key === selectedCategory) ?? homeCategories[0];

  return (
    <Screen>
      <View style={styles.stickyTop}>
        <View style={styles.topBar}>
          <View style={styles.brandBlock}>
            <Text style={styles.logo}>Snow Social</Text>
            <Text style={styles.topMeta}>Premium mountain community</Text>
          </View>
          <Link href="/search" asChild>
            <Pressable style={({ pressed }) => [styles.compactSearch, pressed && styles.pressed]}>
              <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} size={18} tintColor={palette.primary} weight="medium" />
              <Text style={styles.searchText}>搜索雪场、装备、雪友</Text>
            </Pressable>
          </Link>
          <Link href="/notifications" asChild>
            <Pressable style={({ pressed }) => [styles.notificationButton, pressed && styles.pressed]}>
              <SymbolView name={{ ios: 'bell', android: 'notifications', web: 'notifications' }} size={20} tintColor={palette.primary} weight="medium" />
              <View style={styles.notificationDot} />
            </Pressable>
          </Link>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRail}>
          {homeCategories.map((category) => {
            const isActive = category.key === selectedCategory;
            return (
              <Pressable
                key={category.key}
                onPress={() => setSelectedCategory(category.key)}
                style={({ pressed }) => [styles.categoryTab, isActive && styles.categoryTabActive, pressed && styles.pressed]}>
                <SymbolView
                  name={category.icon}
                  size={15}
                  tintColor={isActive ? palette.primary : palette.subtle}
                  weight={isActive ? 'bold' : 'medium'}
                />
                <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>{category.label}</Text>
                {isActive ? <View style={styles.activeIndicator} /> : null}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <Link href="/discover" asChild>
        <Pressable>
          <HeroCard
            image={images.hero}
            title="周末去雪山，找同频的人"
            subtitle="发现雪场、装备、路线和真实滑雪生活方式内容。"
            action="查看本周推荐"
          />
        </Pressable>
      </Link>

      <Animated.View key={selectedCategory} entering={FadeIn.duration(180)} style={styles.categoryContext}>
        <Text style={styles.contextKicker}>{activeCategory.label}</Text>
        <Text style={textStyles.h3}>{categoryCopy[selectedCategory].title}</Text>
        <Text style={textStyles.body}>{categoryCopy[selectedCategory].body}</Text>
      </Animated.View>

      <SectionTitle title="热门话题" action="全部" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topicRow}>
        {topics.map((item) => (
          <Link key={item} href={{ pathname: '/topic/[name]', params: { name: item } }} asChild>
            <Pressable>
              <Pill tone={item === topics[0] ? 'primary' : 'neutral'}>{item}</Pill>
            </Pressable>
          </Link>
        ))}
      </ScrollView>

      <SectionTitle title="推荐 Feed" action="刷新" />
      <View style={styles.masonry}>
        {feedPosts.map((post, index) => (
          <View key={post.title} style={styles.column}>
            <Link href={{ pathname: '/post/[id]', params: { id: post.id } }} asChild>
              <Pressable>
                <MediaCard image={post.image} title={post.title} subtitle={`by ${post.author}`} meta={post.meta} height={post.height} badge={post.type} />
              </Pressable>
            </Link>
            {index === 1 ? (
              <Card style={styles.liveCard}>
                <Text style={styles.liveNumber}>LIVE</Text>
                <Text style={textStyles.h3}>Mammoth Main Lodge 正在下雪</Text>
                <Text style={textStyles.body}>风速 11mph，能见度良好。</Text>
              </Card>
            ) : null}
          </View>
        ))}
      </View>

      <SectionTitle title="雪场推荐" action="查看更多" />
      {resorts.slice(0, 2).map((resort) => (
        <Link key={resort.id} href={{ pathname: '/resort-detail', params: { id: resort.id } }} asChild>
          <Pressable>
            <Card style={styles.resortRow}>
              <Image source={{ uri: resort.image }} style={styles.resortImage} contentFit="cover" />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={textStyles.h3}>{resort.name}</Text>
                <Text style={textStyles.body}>{resort.region} · {resort.snow}</Text>
                <Text style={textStyles.meta}>{resort.temp} · Lifts {resort.lifts}</Text>
              </View>
            </Card>
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  stickyTop: {
    backgroundColor: 'rgba(248,249,250,0.92)',
    borderBottomColor: 'rgba(193,198,215,0.32)',
    borderBottomWidth: 1,
    gap: 12,
    marginHorizontal: -16,
    marginTop: -16,
    paddingHorizontal: 16,
    paddingTop: 16,
    position: 'sticky' as 'relative',
    top: 0,
    zIndex: 20,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  brandBlock: {
    flexShrink: 0,
  },
  logo: {
    color: palette.ink,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  topMeta: {
    color: palette.primary,
    fontSize: 10,
    fontWeight: '800',
  },
  compactSearch: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    minHeight: 42,
    paddingHorizontal: 14,
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
  },
  searchText: {
    color: palette.subtle,
    fontSize: 13,
    fontWeight: '700',
  },
  notificationButton: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 999,
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    width: 42,
  },
  notificationDot: {
    backgroundColor: palette.coral,
    borderColor: palette.surface,
    borderRadius: 999,
    borderWidth: 2,
    height: 10,
    position: 'absolute',
    right: 10,
    top: 9,
    width: 10,
  },
  categoryRail: {
    gap: 8,
    paddingBottom: 12,
    paddingRight: 16,
  },
  categoryTab: {
    alignItems: 'center',
    backgroundColor: palette.surfaceLow,
    borderColor: 'rgba(225,230,239,0.72)',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    minHeight: 38,
    overflow: 'hidden',
    paddingHorizontal: 14,
    position: 'relative',
  },
  categoryTabActive: {
    backgroundColor: palette.primarySoft,
    borderColor: 'rgba(0,88,188,0.18)',
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
  },
  categoryText: {
    color: palette.subtle,
    fontSize: 13,
    fontWeight: '800',
  },
  categoryTextActive: {
    color: palette.primary,
  },
  activeIndicator: {
    backgroundColor: palette.primaryBright,
    borderRadius: 999,
    bottom: 3,
    height: 3,
    left: 18,
    position: 'absolute',
    right: 18,
  },
  categoryContext: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 22,
    borderWidth: 1,
    gap: 5,
    padding: 16,
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
  },
  contextKicker: {
    color: palette.primary,
    fontSize: 11,
    fontWeight: '900',
  },
  topicRow: {
    gap: 8,
    paddingRight: 16,
  },
  masonry: {
    flexDirection: 'row',
    gap: 12,
  },
  column: {
    flex: 1,
    gap: 12,
  },
  liveCard: {
    backgroundColor: palette.black,
  },
  liveNumber: {
    color: palette.coralSoft,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  resortRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  resortImage: {
    borderRadius: 16,
    height: 86,
    width: 94,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.98 }],
  },
});
