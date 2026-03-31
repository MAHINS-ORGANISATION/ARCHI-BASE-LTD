import React, { useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useStore } from '../../../store/useStore';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useAppScreenInsets } from '../../../hooks/useAppScreenInsets';
import { useRouter } from 'expo-router';
import { ArrowRight, Check, ShoppingCart } from 'lucide-react-native';
import { SERVICE_CATALOG } from '../../../constants/catalog';

export default function Services() {
  const { tabScrollEnd } = useAppScreenInsets();
  const t = useAppTheme();
  const cartLines = useStore((state) => state.cartLines);
  const toggleCartItem = useStore((state) => state.toggleCartItem);
  const router = useRouter();

  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    border: borderColor,
  } = t;

  const cartKeySet = React.useMemo(
    () => new Set(cartLines.map((c) => c.key)),
    [cartLines]
  );

  const renderItem = useCallback(
    ({ item }: { item: (typeof SERVICE_CATALOG)[0] }) => {
      const inCart = cartKeySet.has(`service:${item.id}`);
      return (
        <View style={[styles.card, styles.cardSpacing, { backgroundColor: surfaceColor, borderColor }]}>
          <Pressable
            onPress={() => router.push({ pathname: '/details', params: { id: item.id, type: 'service' } })}
            style={({ pressed }) => [styles.cardPress, pressed && { opacity: 0.92 }]}
          >
            <Image source={item.image} style={styles.image} contentFit="cover" />
            <View style={styles.content}>
              <Text style={[styles.title, { color: textColor }]}>{item.title}</Text>
              <Text style={[styles.desc, { color: mutedColor }]} numberOfLines={2}>
                {item.shortDesc}
              </Text>
              <View style={styles.footer}>
                <Text style={styles.viewDetails}>View details</Text>
                <ArrowRight color="#4F46E5" size={16} />
              </View>
            </View>
          </Pressable>
          <TouchableOpacity
            style={[
              styles.cartBtn,
              inCart ? styles.cartBtnIn : styles.cartBtnOut,
              { borderColor: inCart ? '#059669' : '#4F46E5' },
            ]}
            onPress={() => toggleCartItem('service', item.id, item.title, item.shortDesc)}
            activeOpacity={0.85}
          >
            {inCart ? (
              <>
                <Check color="#fff" size={16} strokeWidth={3} />
                <Text style={styles.cartBtnTextOn}>In cart</Text>
              </>
            ) : (
              <>
                <ShoppingCart color="#4F46E5" size={16} />
                <Text style={[styles.cartBtnTextOff, { color: '#4F46E5' }]}>Add to cart</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      );
    },
    [cartKeySet, router, surfaceColor, textColor, mutedColor, borderColor, toggleCartItem]
  );

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <FlatList
        data={SERVICE_CATALOG}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[styles.list, { paddingBottom: tabScrollEnd }]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.pageTitle, { color: textColor }]}>Services</Text>
            <Text style={[styles.pageSub, { color: mutedColor }]}>
              Professional data processing, hosting, and advisory. Build your request and confirm from the Orders tab.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 20 },
  header: { marginBottom: 8 },
  pageTitle: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5, marginBottom: 8 },
  pageSub: { fontSize: 14, lineHeight: 21, fontWeight: '500' },
  cardSpacing: { marginBottom: 16 },
  card: {
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.09,
    shadowRadius: 20,
    elevation: 5,
  },
  cardPress: {},
  image: { width: '100%', height: 168 },
  content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 12 },
  title: { fontSize: 18, fontWeight: '800', marginBottom: 8, letterSpacing: -0.2 },
  desc: { fontSize: 14, lineHeight: 21, marginBottom: 14 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
  viewDetails: { color: '#4F46E5', fontWeight: '700', fontSize: 14, marginRight: 6 },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  cartBtnOut: { backgroundColor: 'transparent' },
  cartBtnIn: { backgroundColor: '#059669', borderColor: '#059669' },
  cartBtnTextOff: { fontSize: 14, fontWeight: '700', marginLeft: 8 },
  cartBtnTextOn: { color: '#fff', fontSize: 14, fontWeight: '800', marginLeft: 8 },
});
