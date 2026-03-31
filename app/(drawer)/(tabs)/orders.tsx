import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useStore } from '../../../store/useStore';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { getCatalogEntry } from '../../../constants/catalog';
import {
  buildOrderConfirmationHtml,
  formatPdfLocaleDateTime,
  generateOrderReference,
} from '../../../utils/pdfHtml';
import { presentOrderPdf } from '../../../utils/pdfPrint';
import { ClipboardList, Package, Trash2, FileText, ShoppingBag } from 'lucide-react-native';

const ORDERS_BOTTOM_BAR = 118;

export default function Orders() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const profile = useStore((state) => state.profile);
  const cartLines = useStore((state) => state.cartLines);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const clearCart = useStore((state) => state.clearCart);
  const t = useAppTheme();

  const [submitting, setSubmitting] = useState(false);

  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    border: borderColor,
  } = t;

  const handleSubmitPdf = async () => {
    if (cartLines.length === 0) return;
    if (!profile?.name) {
      Alert.alert('Profile required', 'Please create a profile before submitting your request.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Profile', onPress: () => router.push('/(drawer)/profile') },
      ]);
      return;
    }

    setSubmitting(true);
    try {
      const reference = generateOrderReference();
      const formattedDate = formatPdfLocaleDateTime();

      const lines = cartLines.map((line) => {
        const entry = getCatalogEntry(line.kind, line.id);
        return {
          kind: line.kind,
          title: line.title,
          desc: entry?.desc ?? line.subtitle,
        };
      });

      const html = buildOrderConfirmationHtml({
        reference,
        formattedDate,
        profile,
        lines,
      });

      await presentOrderPdf(html);

      clearCart();
      router.replace('/(drawer)/contact');
    } catch {
      Alert.alert(
        'Could not create PDF',
        'Please try again in a moment. If this keeps happening, restart the app and ensure you have enough free storage.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const scrollBottomPad = ORDERS_BOTTOM_BAR + Math.max(insets.bottom, 8) + 6;

  if (cartLines.length === 0) {
    return (
      <ScrollView
        style={[styles.container, { backgroundColor: bgColor }]}
        contentContainerStyle={styles.emptyGrow}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.emptyState}>
          <View style={[styles.iconWrap, { backgroundColor: surfaceColor, borderColor }]}>
            <ShoppingBag color={t.brandAccent} size={44} />
          </View>
          <Text style={[styles.emptyTitle, { color: textColor }]}>Your request list is empty</Text>
          <Text style={[styles.emptySub, { color: mutedColor }]}>
            Add products or services from the catalog. Your selection count appears on this tab; submit a professional PDF
            summary when you are ready.
          </Text>
          <View style={styles.emptyActions}>
            <TouchableOpacity
              style={[styles.secondaryBtn, styles.emptyActionFirst, { borderColor: '#4F46E5' }]}
              onPress={() => router.push('/(drawer)/(tabs)/services')}
              activeOpacity={0.85}
            >
              <Text style={styles.secondaryBtnText}>Browse services</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => router.push('/(drawer)/(tabs)/products')}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Browse products</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: scrollBottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={[styles.heroIcon, { backgroundColor: t.heroSuccessBg }]}>
            <ClipboardList color="#059669" size={28} />
          </View>
          <Text style={[styles.heroTitle, { color: textColor }]}>Order request</Text>
          <Text style={[styles.heroSub, { color: mutedColor }]}>
            {cartLines.length} {cartLines.length === 1 ? 'item' : 'items'} selected. Review below, then generate your PDF
            confirmation.
          </Text>
        </View>

        {cartLines.map((line) => {
          const entry = getCatalogEntry(line.kind, line.id);
          const cover = entry?.image;
          return (
            <View key={line.key} style={[styles.lineCard, { backgroundColor: surfaceColor, borderColor }]}>
              {cover ? (
                <Image source={cover} style={styles.lineImage} contentFit="cover" />
              ) : (
                <View style={[styles.lineImagePlaceholder, { backgroundColor: t.placeholderSurface }]}>
                  <Package color={mutedColor} size={28} />
                </View>
              )}
              <View style={styles.lineBody}>
                <View style={styles.lineTop}>
                  <View style={styles.lineText}>
                    <Text style={[styles.lineTitle, { color: textColor }]} numberOfLines={2}>
                      {line.title}
                    </Text>
                    <Text style={[styles.lineKind, { color: mutedColor }]}>
                      {line.kind === 'product' ? 'Product' : 'Service'}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => removeFromCart(line.key)}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                    accessibilityLabel="Remove from request"
                  >
                    <Trash2 color="#ef4444" size={22} />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.lineDesc, { color: mutedColor }]} numberOfLines={3}>
                  {entry?.shortDesc ?? line.subtitle}
                </Text>
              </View>
            </View>
          );
        })}

        <TouchableOpacity
          style={[styles.clearRow, { borderColor }]}
          onPress={() => {
            Alert.alert('Clear request list?', 'All selected items will be removed.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear', style: 'destructive', onPress: () => clearCart() },
            ]);
          }}
        >
          <Trash2 color={mutedColor} size={18} />
          <Text style={[styles.clearText, styles.clearTextLabel, { color: mutedColor }]}>Clear all</Text>
        </TouchableOpacity>
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: surfaceColor,
            borderTopColor: borderColor,
            paddingBottom: Math.max(insets.bottom, 10) + 8,
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.submitBtn, submitting && { opacity: 0.75 }]}
          onPress={handleSubmitPdf}
          disabled={submitting}
          activeOpacity={0.88}
        >
          {submitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <FileText color="#fff" size={22} />
              <Text style={[styles.submitBtnText, styles.submitBtnLabel]}>Generate PDF & continue</Text>
            </>
          )}
        </TouchableOpacity>
        <Text style={[styles.hint, { color: mutedColor }]}>
          We will attach your profile details to the PDF. No pricing is shown on this document.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20 },
  emptyGrow: { flexGrow: 1, justifyContent: 'center', minHeight: 480 },
  emptyState: { alignItems: 'center', paddingHorizontal: 28 },
  iconWrap: {
    width: 104,
    height: 104,
    borderRadius: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    elevation: 4,
  },
  emptyTitle: { fontSize: 22, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
  emptySub: { fontSize: 15, textAlign: 'center', lineHeight: 22, marginBottom: 28 },
  emptyActions: { width: '100%' },
  emptyActionFirst: { marginBottom: 12 },
  primaryBtn: {
    backgroundColor: '#0A2540',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  secondaryBtn: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    backgroundColor: 'transparent',
  },
  secondaryBtnText: { color: '#4F46E5', fontSize: 16, fontWeight: '800' },
  hero: { marginBottom: 20 },
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  heroTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.4, marginBottom: 8 },
  heroSub: { fontSize: 14, lineHeight: 21, fontWeight: '500' },
  lineCard: {
    flexDirection: 'row',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    marginBottom: 14,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  lineImage: { width: 108, height: 108 },
  lineImagePlaceholder: { width: 108, height: 108, justifyContent: 'center', alignItems: 'center' },
  lineBody: { flex: 1, padding: 14 },
  lineTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  lineText: { flex: 1, paddingRight: 8 },
  lineTitle: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
  lineKind: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6 },
  lineDesc: { fontSize: 13, lineHeight: 19 },
  clearRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderWidth: 1,
    borderRadius: 14,
    marginTop: 4,
  },
  clearText: { fontSize: 14, fontWeight: '700' },
  clearTextLabel: { marginLeft: 8 },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    elevation: 16,
  },
  submitBtn: {
    backgroundColor: '#0A2540',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 18,
  },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  submitBtnLabel: { marginLeft: 10 },
  hint: { fontSize: 12, textAlign: 'center', marginTop: 12, lineHeight: 18 },
});
