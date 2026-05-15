import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, ChipRow, Field, Header, images, Pill, Screen, SectionTitle, textStyles } from '@/components/mvp-ui';
import { useAppStore } from '@/data/app-store';

export default function CreatePostScreen() {
  const store = useAppStore();
  const router = useRouter();
  const [caption, setCaption] = useState('');

  function handlePublish() {
    if (!caption.trim()) {
      Alert.alert('提示', '请先输入分享内容');
      return;
    }
    store.createPost({
      title: caption.slice(0, 30),
      type: 'carpool',
      resort: 'Mammoth Mountain',
      capacity: 4,
      description: caption,
      tripDate: new Date().toISOString().slice(0, 10),
      locationText: 'Mammoth Lakes',
    });
    setCaption('');
    Alert.alert('发布成功', '你的内容已发布到 Snow Social', [
      { text: '留在当前页', style: 'cancel' },
      { text: '返回首页', onPress: () => router.push('/') },
    ]);
  }

  return (
    <Screen>
      <Header title="发布" eyebrow="Create a mountain story" />

      <Pressable onPress={() => Alert.alert('即将上线', '图片上传功能即将上线，敬请期待。')}>
        <Card style={styles.uploadCard}>
          <Image source={{ uri: images.powder }} style={styles.uploadImage} contentFit="cover" />
          <View style={styles.uploadOverlay}>
            <Text style={styles.uploadTitle}>上传图片 / 视频</Text>
            <Text style={styles.uploadBody}>支持短视频、雪场照片、装备实拍和路线截图</Text>
          </View>
        </Card>
      </Pressable>

      <Field
        label="分享内容"
        multiline
        value={caption}
        onChangeText={setCaption}
        placeholder="记录今天的雪况、路线、装备体验或者想找同伴的计划..."
      />

      <SectionTitle title="内容信息" />
      <Card>
        <View style={styles.row}>
          <Pill tone="primary">定位 · Mammoth Lakes</Pill>
          <Pill tone="mint">雪场 · Mammoth Mountain</Pill>
        </View>
        <View style={styles.row}>
          <Pill tone="neutral">天气 · -6°C Powder</Pill>
          <Pill tone="coral">难度 · 中高级</Pill>
        </View>
      </Card>

      <SectionTitle title="装备标签" />
      <ChipRow items={['All-mountain board', 'Oakley Snow Goggles', 'MIPS Helmet', 'Gore-Tex Shell', 'Carving']} />

      <Button label="发布到 Snow Social" onPress={handlePublish} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  uploadCard: {
    height: 360,
    overflow: 'hidden',
    padding: 0,
  },
  uploadImage: {
    height: '100%',
    width: '100%',
  },
  uploadOverlay: {
    backgroundColor: 'rgba(17,20,22,0.48)',
    bottom: 0,
    gap: 7,
    left: 0,
    padding: 18,
    position: 'absolute',
    right: 0,
  },
  uploadTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '800',
  },
  uploadBody: {
    color: '#f2f7ff',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
