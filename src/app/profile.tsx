import * as WebBrowser from 'expo-web-browser';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, Header, images, MediaCard, palette, Pill, QuickLink, Screen, Stat, textStyles } from '@/components/mvp-ui';
import { feedPosts } from '@/data/product-design';
import { useAppStore } from '@/data/app-store';
import { hasSupabaseConfig, supabase } from '@/lib/supabase';

WebBrowser.maybeCompleteAuthSession();

export default function ProfileScreen() {
  const store = useAppStore();
  const profile = store.profileById(store.currentUserId);
  const [authStatus, setAuthStatus] = useState(hasSupabaseConfig ? '未登录 Supabase' : '演示模式：未配置 Supabase');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setAuthStatus(`已登录：${data.session.user.email ?? data.session.user.id}`);
    });
  }, []);

  async function signIn(provider: 'apple' | 'google') {
    if (!hasSupabaseConfig) {
      setAuthStatus('请先配置 EXPO_PUBLIC_SUPABASE_URL 和 EXPO_PUBLIC_SUPABASE_ANON_KEY');
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({ provider });
    setAuthStatus(error ? error.message : `正在打开 ${provider} 登录`);
  }

  return (
    <Screen>
      <Header
        title="我的主页"
        eyebrow="Outdoor identity"
        action={
          <Link href="/settings" asChild>
            <Pressable style={({ pressed }) => [styles.settingsButton, pressed && styles.pressed]}>
              <SymbolView name={{ ios: 'gearshape', android: 'settings', web: 'settings' }} size={22} tintColor={palette.primary} weight="medium" />
            </Pressable>
          </Link>
        }
      />
      <View style={styles.profileHero}>
        <Image source={{ uri: images.profile }} style={styles.cover} contentFit="cover" />
        <View style={styles.coverScrim} />
        <View style={styles.profileContent}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile?.nickname.slice(0, 1)}</Text>
          </View>
          <Text style={styles.name}>{profile?.nickname}</Text>
          <Text style={styles.bio}>{profile?.resortPreference} · Snowboard / Travel / Gear</Text>
          <View style={styles.profileTags}>
            <Pill tone="dark">高级雪山旅行</Pill>
            <Pill tone="dark">装备控</Pill>
          </View>
        </View>
      </View>

      <Card style={styles.statsCard}>
        <Stat value="128" label="发布" />
        <Stat value="8.6k" label="粉丝" />
        <Stat value="42k" label="获赞" />
        <Stat value="316" label="收藏" />
      </Card>

      <Card>
        <Text style={textStyles.h3}>账户</Text>
        <Text style={textStyles.body}>{authStatus}</Text>
        <View style={styles.actions}>
          <Button label="Apple 登录" onPress={() => signIn('apple')} />
          <Button label="Google 登录" variant="secondary" onPress={() => signIn('google')} />
        </View>
      </Card>

      <View style={styles.quickLinks}>
        <QuickLink href="/my-posts" label="我的拼车 / 拼房" />
        <QuickLink href="/ledgers" label="AA 账本" />
      </View>

      <Text style={textStyles.h2}>发布内容</Text>
      <View style={styles.grid}>
        {feedPosts.slice(0, 4).map((post) => (
          <Link key={post.id} href={{ pathname: '/post/[id]', params: { id: post.id } }} asChild>
            <MediaCard style={styles.gridItem} image={post.image} title={post.title} meta={post.meta} height={170} badge={post.type} />
          </Link>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileHero: {
    borderRadius: 28,
    height: 360,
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
    color: palette.primary,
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
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  quickLinks: {
    flexDirection: 'row',
    gap: 10,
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
  settingsButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: 'rgba(0,88,188,0.12)',
    borderRadius: 999,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    shadowColor: '#0058bc',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    width: 44,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
});
