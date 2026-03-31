import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Pressable,
} from 'react-native';
import { Image } from 'expo-image';
import { useStore } from '../../../store/useStore';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useAppScreenInsets } from '../../../hooks/useAppScreenInsets';
import { useRouter } from 'expo-router';
import { PRODUCT_CATALOG, SERVICE_CATALOG } from '../../../constants/catalog';
import {
  Database,
  Cloud,
  ShieldCheck,
  Zap,
  ArrowRight,
  Check,
  ShoppingCart,
  TrendingUp,
  Users,
  Clock,
  Award,
} from 'lucide-react-native';

const QUICK_ACTIONS = [
  { id: '1', title: 'Data Processing', icon: Database, color: '#4F46E5', tab: 'services' as const },
  { id: '2', title: 'Cloud Hosting', icon: Cloud, color: '#0EA5E9', tab: 'services' as const },
  { id: '3', title: 'Security', icon: ShieldCheck, color: '#10B981', tab: 'services' as const },
  { id: '4', title: 'Analytics', icon: Zap, color: '#F59E0B', tab: 'products' as const },
];

const STATS = [
  { label: 'Uptime', value: '99.9%', icon: TrendingUp, color: '#10B981' },
  { label: 'Support', value: '24/7', icon: Clock, color: '#4F46E5' },
  { label: 'Clients', value: '500+', icon: Users, color: '#0EA5E9' },
  { label: 'Years', value: '10+', icon: Award, color: '#F59E0B' },
];

const FEATURED_SERVICES = SERVICE_CATALOG.slice(0, 3);
const FEATURED_PRODUCTS = PRODUCT_CATALOG.slice(0, 4);

const FEATURED_BLOGS = [
  { id: 'b1', title: 'The Future of Cloud Hosting', category: 'Technology', image: require('../../../assets/images/app/blog-1.jpg') },
  { id: 'b2', title: 'Data Security in 2026', category: 'Security', image: require('../../../assets/images/app/blog-2.jpg') },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function HomePage() {
  const { width } = useWindowDimensions();
  const { tabScrollEnd } = useAppScreenInsets();
  const quickCardW = Math.min((width - 50) / 2, 200);
  const t = useAppTheme();
  const profile = useStore((s) => s.profile);
  const cartLines = useStore((s) => s.cartLines);
  const toggleCartItem = useStore((s) => s.toggleCartItem);
  const router = useRouter();

  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    border: borderColor,
  } = t;

  const cartKeySet = new Set(cartLines.map((c) => c.key));

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bgColor }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: tabScrollEnd }}
    >
      {/* Greeting */}
      <View style={styles.greetingSection}>
        <View>
          <Text style={[styles.greeting, { color: mutedColor }]}>
            {getGreeting()}
            {profile?.name ? `, ${profile.name}` : ''}
          </Text>
          <Text style={[styles.greetingSub, { color: textColor }]}>
            Explore premium data solutions
          </Text>
        </View>
        {profile?.emoji ? (
          <View style={[styles.greetingAvatar, { backgroundColor: surfaceColor, borderColor }]}>
            <Text style={styles.greetingEmoji}>{profile.emoji}</Text>
          </View>
        ) : null}
      </View>

      {/* Hero */}
      <View style={styles.heroSection}>
        <Image
          source={require('../../../assets/images/app/hero-home.jpg')}
          style={StyleSheet.absoluteFillObject}
          contentFit="cover"
        />
        <View style={styles.heroOverlay} />
        <View style={styles.heroTextContainer}>
          <Text style={styles.heroKicker}>ARCHI BASE LTD</Text>
          <Text style={styles.heroTitle}>{'Empower Your\nData Ecosystem'}</Text>
          <TouchableOpacity
            style={styles.heroCta}
            onPress={() => router.push('/(drawer)/(tabs)/services')}
            activeOpacity={0.9}
          >
            <Text style={styles.heroCtaText}>Explore services</Text>
            <ArrowRight color="#fff" size={16} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.section}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.statsRow}>
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <View key={stat.label} style={[styles.statCard, { backgroundColor: surfaceColor, borderColor }]}>
                <View style={[styles.statIcon, { backgroundColor: stat.color + '15' }]}>
                  <Icon color={stat.color} size={18} />
                </View>
                <Text style={[styles.statValue, { color: textColor }]}>{stat.value}</Text>
                <Text style={[styles.statLabel, { color: mutedColor }]}>{stat.label}</Text>
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Quick Actions</Text>
        <View style={styles.quickActionsGrid}>
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <TouchableOpacity
                key={action.id}
                style={[styles.actionCard, { backgroundColor: surfaceColor, borderColor, width: quickCardW }]}
                onPress={() => router.push(`/(drawer)/(tabs)/${action.tab}`)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconCircle, { backgroundColor: action.color + '15' }]}>
                  <Icon color={action.color} size={26} />
                </View>
                <Text style={[styles.actionTitle, { color: textColor }]}>{action.title}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Featured Services */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleInline, { color: textColor }]}>Featured Services</Text>
          <TouchableOpacity onPress={() => router.push('/(drawer)/(tabs)/services')}>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          {FEATURED_SERVICES.map((service) => {
            const inCart = cartKeySet.has(`service:${service.id}`);
            return (
              <View key={service.id} style={[styles.serviceCard, { backgroundColor: surfaceColor, borderColor }]}>
                <Pressable
                  onPress={() => router.push({ pathname: '/details', params: { id: service.id, type: 'service' } })}
                  style={({ pressed }) => [pressed && { opacity: 0.92 }]}
                >
                  <Image source={service.image} style={styles.serviceImage} contentFit="cover" />
                  <View style={styles.serviceContent}>
                    <Text style={[styles.serviceTitle, { color: textColor }]} numberOfLines={1}>
                      {service.title}
                    </Text>
                    <Text style={[styles.serviceDesc, { color: mutedColor }]} numberOfLines={2}>
                      {service.shortDesc}
                    </Text>
                  </View>
                </Pressable>
                <TouchableOpacity
                  style={[
                    styles.miniCartBtn,
                    inCart ? styles.miniCartBtnIn : styles.miniCartBtnOut,
                    { borderColor: inCart ? '#059669' : '#4F46E5' },
                  ]}
                  onPress={() => toggleCartItem('service', service.id, service.title, service.shortDesc)}
                  activeOpacity={0.85}
                >
                  {inCart ? (
                    <>
                      <Check color="#fff" size={14} strokeWidth={3} />
                      <Text style={styles.miniCartTextOn}>In cart</Text>
                    </>
                  ) : (
                    <>
                      <ShoppingCart color="#4F46E5" size={14} />
                      <Text style={[styles.miniCartTextOff, { color: '#4F46E5' }]}>Add to cart</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* Featured Products */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleInline, { color: textColor }]}>Popular Products</Text>
          <TouchableOpacity onPress={() => router.push('/(drawer)/(tabs)/products')}>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          {FEATURED_PRODUCTS.map((product) => {
            const inCart = cartKeySet.has(`product:${product.id}`);
            return (
              <View key={product.id} style={[styles.productCard, { backgroundColor: surfaceColor, borderColor }]}>
                <Pressable
                  onPress={() => router.push({ pathname: '/details', params: { id: product.id, type: 'product' } })}
                  style={({ pressed }) => [pressed && { opacity: 0.92 }]}
                >
                  <Image source={product.image} style={styles.productImage} contentFit="cover" />
                  <View style={styles.productContent}>
                    <Text style={[styles.productTitle, { color: textColor }]} numberOfLines={2}>
                      {product.title}
                    </Text>
                    <Text style={[styles.productDesc, { color: mutedColor }]} numberOfLines={1}>
                      {product.shortDesc}
                    </Text>
                  </View>
                </Pressable>
                <TouchableOpacity
                  style={[
                    styles.miniCartBtn,
                    inCart ? styles.miniCartBtnIn : styles.miniCartBtnOut,
                    { borderColor: inCart ? '#059669' : '#4F46E5' },
                  ]}
                  onPress={() => toggleCartItem('product', product.id, product.title, product.shortDesc)}
                  activeOpacity={0.85}
                >
                  {inCart ? (
                    <>
                      <Check color="#fff" size={14} strokeWidth={3} />
                      <Text style={styles.miniCartTextOn}>In cart</Text>
                    </>
                  ) : (
                    <>
                      <ShoppingCart color="#4F46E5" size={14} />
                      <Text style={[styles.miniCartTextOff, { color: '#4F46E5' }]}>Add</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>
      </View>

      {/* Latest Insights */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitleInline, { color: textColor }]}>Latest Insights</Text>
          <TouchableOpacity onPress={() => router.push('/(drawer)/(tabs)/blog')}>
            <Text style={styles.seeAllText}>Read more</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          {FEATURED_BLOGS.map((blog) => (
            <TouchableOpacity
              key={blog.id}
              style={styles.blogCard}
              activeOpacity={0.8}
              onPress={() => router.push('/(drawer)/(tabs)/blog')}
            >
              <Image source={blog.image} style={StyleSheet.absoluteFillObject} contentFit="cover" />
              <View style={styles.blogOverlay} />
              <View style={styles.blogContent}>
                <View style={styles.blogBadge}>
                  <Text style={styles.blogBadgeText}>{blog.category}</Text>
                </View>
                <Text style={styles.blogTitle} numberOfLines={2}>
                  {blog.title}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <Image
          source={require('../../../assets/images/app/cta-banner.jpg')}
          style={StyleSheet.absoluteFillObject}
          contentFit="cover"
        />
        <View style={styles.ctaOverlay} />
        <View style={styles.ctaContent}>
          <Text style={styles.ctaKicker}>READY TO TRANSFORM?</Text>
          <Text style={styles.ctaTitle}>{"Let\u2019s build your\ndata future"}</Text>
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => router.push('/(drawer)/contact')}
            activeOpacity={0.9}
          >
            <Text style={styles.ctaButtonText}>Contact us</Text>
            <ArrowRight color="#0A2540" size={18} />
          </TouchableOpacity>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  greetingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 4,
  },
  greeting: { fontSize: 14, fontWeight: '600', marginBottom: 4 },
  greetingSub: { fontSize: 22, fontWeight: '800', letterSpacing: -0.4 },
  greetingAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  greetingEmoji: { fontSize: 22 },

  heroSection: {
    margin: 20,
    marginTop: 14,
    borderRadius: 26,
    overflow: 'hidden',
    height: 210,
    justifyContent: 'flex-end',
    elevation: 10,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10,37,64,0.55)',
  },
  heroTextContainer: { padding: 22, zIndex: 1 },
  heroKicker: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 8,
  },
  heroTitle: { fontSize: 26, fontWeight: '800', lineHeight: 32, color: '#fff', marginBottom: 16 },
  heroCta: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  heroCtaText: { color: '#fff', fontSize: 14, fontWeight: '700', marginRight: 8 },

  section: { marginTop: 8, marginBottom: 16 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginLeft: 20,
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitleInline: { fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  seeAllText: { color: '#4F46E5', fontWeight: '700', fontSize: 14 },

  statsRow: { paddingHorizontal: 20 },
  statCard: {
    width: 96,
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1,
    marginRight: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: { fontSize: 18, fontWeight: '800', marginBottom: 2 },
  statLabel: { fontSize: 11, fontWeight: '600' },

  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  actionCard: {
    padding: 18,
    borderRadius: 20,
    marginBottom: 14,
    alignItems: 'center',
    borderWidth: 1,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: { fontSize: 13, fontWeight: '700', textAlign: 'center' },

  horizontalScroll: { paddingHorizontal: 20 },

  serviceCard: {
    width: 260,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    marginRight: 14,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  serviceImage: { width: '100%', height: 140 },
  serviceContent: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8 },
  serviceTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  serviceDesc: { fontSize: 13, lineHeight: 18 },

  productCard: {
    width: 170,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    marginRight: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  productImage: { width: '100%', height: 110 },
  productContent: { paddingHorizontal: 12, paddingTop: 10, paddingBottom: 6 },
  productTitle: { fontSize: 13, fontWeight: '700', marginBottom: 2, lineHeight: 17 },
  productDesc: { fontSize: 11, lineHeight: 15 },

  miniCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    marginHorizontal: 10,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  miniCartBtnOut: { backgroundColor: 'transparent' },
  miniCartBtnIn: { backgroundColor: '#059669', borderColor: '#059669' },
  miniCartTextOff: { fontSize: 12, fontWeight: '700', marginLeft: 6 },
  miniCartTextOn: { color: '#fff', fontSize: 12, fontWeight: '800', marginLeft: 6 },

  blogCard: {
    width: 220,
    height: 160,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: 14,
  },
  blogOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },
  blogContent: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 16,
    zIndex: 1,
  },
  blogBadge: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  blogBadgeText: { color: '#fff', fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  blogTitle: { color: '#fff', fontSize: 16, fontWeight: '800' },

  ctaSection: {
    marginHorizontal: 20,
    borderRadius: 26,
    overflow: 'hidden',
    height: 200,
    justifyContent: 'flex-end',
    elevation: 8,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
  },
  ctaOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(10,37,64,0.65)' },
  ctaContent: { padding: 24, zIndex: 1 },
  ctaKicker: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#20C997',
    marginBottom: 8,
  },
  ctaTitle: { fontSize: 24, fontWeight: '800', lineHeight: 30, color: '#fff', marginBottom: 18 },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },
  ctaButtonText: { color: '#0A2540', fontSize: 14, fontWeight: '800', marginRight: 8 },
});
