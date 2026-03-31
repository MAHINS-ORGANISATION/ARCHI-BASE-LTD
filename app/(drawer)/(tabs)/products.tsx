import React, { useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, useWindowDimensions, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useStore } from '../../../store/useStore';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useAppScreenInsets } from '../../../hooks/useAppScreenInsets';
import { useRouter } from 'expo-router';
import { PRODUCT_CATALOG } from '../../../constants/catalog';
import { Check, ShoppingCart } from 'lucide-react-native';

const GAP = 14;
const PAD = 20;

export default function Products() {
  const { width } = useWindowDimensions();
  const { tabScrollEnd } = useAppScreenInsets();
  const cardW = (width - PAD * 2 - GAP) / 2;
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
    ({ item }: { item: (typeof PRODUCT_CATALOG)[0] }) => {
      const inCart = cartKeySet.has(`product:${item.id}`);
      return (
        <View style={{ width: cardW }}>
          <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
            <Pressable
              onPress={() => router.push({ pathname: '/details', params: { id: item.id, type: 'product' } })}
              style={({ pressed }) => [styles.cardPress, pressed && styles.cardPressActive]}
            >
              <Image source={item.image} style={styles.image} contentFit="cover" />
              <View style={styles.cardBody}>
                <Text style={[styles.title, { color: textColor }]} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={[styles.short, { color: mutedColor }]} numberOfLines={2}>
                  {item.shortDesc}
                </Text>
              </View>
            </Pressable>
            <TouchableOpacity
              style={[
                styles.cartBtn,
                inCart ? styles.cartBtnIn : styles.cartBtnOut,
                { borderColor: inCart ? '#059669' : '#4F46E5' },
              ]}
              onPress={() => toggleCartItem('product', item.id, item.title, item.shortDesc)}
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
        </View>
      );
    },
    [cartKeySet, router, surfaceColor, textColor, mutedColor, borderColor, toggleCartItem, cardW]
  );

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <FlatList
        data={PRODUCT_CATALOG}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[styles.list, { paddingBottom: tabScrollEnd }]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.pageTitle, { color: textColor }]}>Products</Text>
            <Text style={[styles.pageSub, { color: mutedColor }]}>
              Browse hardware, appliances, and licenses. Add items to your request; submit when you are ready from Orders.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { paddingHorizontal: PAD },
  header: { marginBottom: 20, paddingTop: 4 },
  pageTitle: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5, marginBottom: 8 },
  pageSub: { fontSize: 14, lineHeight: 21, fontWeight: '500' },
  row: { justifyContent: 'space-between', marginBottom: GAP },
  card: {
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  cardPress: {},
  cardPressActive: { opacity: 0.92 },
  image: { width: '100%', height: 118 },
  cardBody: { paddingHorizontal: 12, paddingTop: 12, paddingBottom: 8 },
  title: { fontSize: 14, fontWeight: '700', marginBottom: 4, lineHeight: 18 },
  short: { fontSize: 12, lineHeight: 16 },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  cartBtnOut: { backgroundColor: 'transparent' },
  cartBtnIn: { backgroundColor: '#059669', borderColor: '#059669' },
  cartBtnTextOff: { fontSize: 13, fontWeight: '700', marginLeft: 6 },
  cartBtnTextOn: { color: '#fff', fontSize: 13, fontWeight: '800', marginLeft: 6 },
});
