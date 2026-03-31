import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useStore } from '../store/useStore';
import { useAppTheme } from '../hooks/useAppTheme';
import { ArrowLeft, Check, CheckCircle, ShoppingCart, Zap } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCatalogEntry, type CatalogKind } from '../constants/catalog';
import { buildOrderConfirmationHtml, formatPdfLocaleDateTime, generateOrderReference } from '../utils/pdfHtml';
import { presentOrderPdf } from '../utils/pdfPrint';

/** Space reserved for the fixed bottom action bar + safe area. */
const BOTTOM_ACTION_RESERVE = 148;

export default function Details() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { height: winH } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const t = useAppTheme();
  const profile = useStore((s) => s.profile);
  const toggleCartItem = useStore((s) => s.toggleCartItem);
  const [isGenerating, setIsGenerating] = useState(false);

  const rawType = Array.isArray(params.type) ? params.type[0] : (params.type || 'service');
  const itemType: CatalogKind = rawType === 'product' ? 'product' : 'service';
  const itemId = Array.isArray(params.id) ? params.id[0] : params.id;
  const cartKey = itemId ? `${itemType}:${itemId}` : '';
  const inCart = useStore((s) => (cartKey ? s.cartLines.some((c) => c.key === cartKey) : false));
  const item = itemId ? getCatalogEntry(itemType, itemId) : undefined;

  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    detailDivider,
  } = t;

  if (!item) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', backgroundColor: bgColor }]}>
        <Text style={{ color: textColor }}>Item not found</Text>
      </View>
    );
  }

  const handleOrder = async () => {
    if (!profile || !profile.name) {
      Alert.alert('Profile Required', 'Please create a profile before placing an order.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Create Profile', onPress: () => router.push('/(drawer)/profile') },
      ]);
      return;
    }

    setIsGenerating(true);
    try {
      const formattedDate = formatPdfLocaleDateTime();
      const reference = generateOrderReference();

      const html = buildOrderConfirmationHtml({
        reference,
        formattedDate,
        profile,
        lines: [{ kind: itemType, title: item.title, desc: item.desc }],
      });

      await presentOrderPdf(html);
      router.replace('/(drawer)/contact');
    } catch {
      Alert.alert(
        'Could not create PDF',
        'Please try again. If the problem continues, check storage space and try restarting the app.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const heroHeight = Math.min(Math.max(winH * 0.42, 220), 360);
  const scrollBottomPad = BOTTOM_ACTION_RESERVE + Math.max(insets.bottom, 8);

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: scrollBottomPad }}
      >
        <View style={[styles.imageContainer, { height: heroHeight }]}>
          <Image source={item.image} style={styles.image} contentFit="cover" />
          <TouchableOpacity
            style={[styles.backButton, { top: insets.top + 10 }]}
            onPress={() => router.back()}
            hitSlop={12}
          >
            <ArrowLeft color="#fff" size={24} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{itemType.toUpperCase()}</Text>
          </View>
          <Text style={[styles.title, { color: textColor }]}>{item.title}</Text>
          <Text style={[styles.desc, { color: mutedColor }]}>{item.desc}</Text>

          <View style={styles.divider} />

          <Text style={[styles.sectionTitle, { color: textColor }]}>Key Features</Text>
          <View style={styles.featuresList}>
            {item.features.map((feature, index) => (
              <View key={index} style={[styles.featureItem, { backgroundColor: surfaceColor }]}>
                <CheckCircle color="#20C997" size={20} style={{ marginRight: 12 }} />
                <Text style={[styles.featureText, { color: textColor }]}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: surfaceColor,
            borderTopColor: detailDivider,
            paddingBottom: Math.max(insets.bottom, 10) + 8,
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.cartButton,
            inCart ? styles.cartButtonIn : styles.cartButtonOut,
            { borderColor: inCart ? '#059669' : '#4F46E5' },
          ]}
          onPress={() => toggleCartItem(itemType, item.id, item.title, item.shortDesc)}
          activeOpacity={0.85}
        >
          {inCart ? (
            <>
              <Check color="#fff" size={20} strokeWidth={3} />
              <Text style={[styles.cartButtonTextOn, styles.cartButtonLabel]}>In cart</Text>
            </>
          ) : (
            <>
              <ShoppingCart color="#4F46E5" size={20} />
              <Text style={[styles.cartButtonTextOff, styles.cartButtonLabel, { color: '#4F46E5' }]}>Add to cart</Text>
            </>
          )}
        </TouchableOpacity>
        <TouchableOpacity style={[styles.orderButton, isGenerating && { opacity: 0.7 }]} onPress={handleOrder} disabled={isGenerating} activeOpacity={0.8}>
          <Text style={styles.orderButtonText}>{isGenerating ? 'Processing…' : 'Order now (PDF)'}</Text>
          {!isGenerating && <Zap color="#fff" size={20} style={{ marginLeft: 8 }} />}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  imageContainer: {
    width: '100%',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
    elevation: 10,
  },
  image: { width: '100%', height: '100%' },
  backButton: {
    position: 'absolute',
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: { padding: 24, marginTop: 10 },
  badge: { alignSelf: 'flex-start', backgroundColor: '#0f5132', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 16 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 16, lineHeight: 34 },
  desc: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  divider: { height: 1, backgroundColor: '#e5e7eb', marginVertical: 24, opacity: 0.2 },
  sectionTitle: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  featuresList: {},
  featureItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, elevation: 2, marginBottom: 12 },
  featureText: { fontSize: 15, fontWeight: '600' },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    borderTopWidth: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    elevation: 24,
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  cartButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 2,
    marginBottom: 12,
  },
  cartButtonOut: { backgroundColor: 'transparent' },
  cartButtonIn: { backgroundColor: '#059669', borderColor: '#059669' },
  cartButtonTextOff: { fontSize: 16, fontWeight: '800' },
  cartButtonTextOn: { color: '#fff', fontSize: 16, fontWeight: '800' },
  cartButtonLabel: { marginLeft: 8 },
  orderButton: {
    backgroundColor: '#0A2540',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 20,
    elevation: 8,
  },
  orderButtonText: { color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: 0.5 },
});
