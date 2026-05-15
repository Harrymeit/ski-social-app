import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Header, ListItem, SectionTitle, Screen } from '@/components/mvp-ui';
import { notifications } from '@/data/product-design';

export default function NotificationsScreen() {
  const today = notifications.slice(0, 3);
  const earlier = notifications.slice(3);

  return (
    <Screen>
      <Header title="通知中心" eyebrow="Notification center" />

      <SectionTitle title="今天" />
      <View style={styles.list}>
        {today.map((item) => (
          <ListItem key={item.id} icon={item.icon} title={item.title} subtitle={item.body} value={item.time} />
        ))}
      </View>

      {earlier.length > 0 ? (
        <>
          <SectionTitle title="更早" />
          <View style={styles.list}>
            {earlier.map((item) => (
              <ListItem key={item.id} icon={item.icon} title={item.title} subtitle={item.body} value={item.time} />
            ))}
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 0,
  },
});
