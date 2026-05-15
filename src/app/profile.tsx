import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, Card, Header, palette, Pill, Screen, textStyles } from '@/components/mvp-ui';
import { useAppStore } from '@/data/app-store';
import { hasSupabaseConfig, supabase } from '@/lib/supabase';

WebBrowser.maybeCompleteAuthSession();

export default function ProfileScreen() {
  const store = useAppStore();
  const profile = store.profileById(store.currentUserId);
  const [authStatus, setAuthStatus] = useState(hasSupabaseConfig ? '未登录 Supabase' : '演示模式：未配置 Supabase 环境变量');

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setAuthStatus(`已登录 Supabase：${data.session.user.email ?? data.session.user.id}`);
      }
    });
  }, []);

  async function signIn(provider: 'apple' | 'google') {
    if (!hasSupabaseConfig) {
      setAuthStatus('请先在 app.json extra 中配置 EXPO_PUBLIC_SUPABASE_URL 和 EXPO_PUBLIC_SUPABASE_ANON_KEY');
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({ provider });
    setAuthStatus(error ? error.message : `正在打开 ${provider} 登录`);
  }

  async function signOut() {
    await supabase.auth.signOut();
    setAuthStatus(hasSupabaseConfig ? '已退出 Supabase' : '演示模式：未配置 Supabase 环境变量');
  }

  return (
    <Screen>
      <Header title="我的" eyebrow="Profile" />

      <Card>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{profile?.nickname.slice(0, 1)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={textStyles.h2}>{profile?.nickname}</Text>
            <Text style={textStyles.body}>{profile?.resortPreference}</Text>
          </View>
        </View>
        <View style={styles.memberWrap}>
          <Pill tone="teal">熟人邀请制</Pill>
          <Pill tone="neutral">Apple / Google 登录</Pill>
          <Pill tone="gold">微信第二阶段</Pill>
        </View>
      </Card>

      <Card>
        <Text style={textStyles.h2}>登录</Text>
        <Text style={textStyles.body}>{authStatus}</Text>
        <View style={styles.actions}>
          <Button label="使用 Apple 登录" onPress={() => signIn('apple')} />
          <Button label="使用 Google 登录" variant="secondary" onPress={() => signIn('google')} />
        </View>
        <Button label="退出登录" variant="ghost" onPress={signOut} />
      </Card>

      <Card>
        <Text style={textStyles.h2}>MVP 边界</Text>
        <Text style={textStyles.body}>第一版保留文字地点、邀请链接、帖子留言、独立账本和平均分摊。</Text>
        <Text style={textStyles.body}>暂不做地图路线、支付收款、公开陌生人匹配、举报审核、微信群外链和完整实时群聊。</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: palette.frost,
    borderRadius: 10,
    height: 58,
    justifyContent: 'center',
    width: 58,
    borderWidth: 1,
    borderColor: palette.rim,
  },
  avatarText: {
    color: palette.ice,
    fontSize: 26,
    fontWeight: '900',
  },
  memberWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actions: {
    gap: 10,
  },
});
