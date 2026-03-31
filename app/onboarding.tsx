import React, { useState, useRef, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Platform,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { useStore } from '../store/useStore';
import { useAppTheme } from '../hooks/useAppTheme';
import { ChevronRight } from 'lucide-react-native';

type Slide = {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: number;
};

const SLIDES: Slide[] = [
  {
    id: '1',
    kicker: 'Enterprise platform',
    title: 'Welcome to Baseonix',
    description:
      'Data processing, hosting, and related services in one place—built for ARCHI BASE LTD with a focus on clarity, security, and reliability.',
    image: require('../assets/images/app/onboarding-1.jpg'),
  },
  {
    id: '2',
    kicker: 'Operations',
    title: 'Processing & hosting',
    description:
      'Structure your requests and follow a consistent workflow from first touch through delivery—without unnecessary complexity.',
    image: require('../assets/images/app/onboarding-2.jpg'),
  },
  {
    id: '3',
    kicker: 'Services',
    title: 'Order with confidence',
    description:
      'Request professional products and services, receive polished PDF summaries, and keep everything organized in one place.',
    image: require('../assets/images/app/onboarding-3.jpg'),
  },
];

const BRAND_GREEN = '#0f5132';

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width: winW, height: winH } = useWindowDimensions();
  const setHasCompletedOnboarding = useStore((state) => state.setHasCompletedOnboarding);
  const isDarkMode = useStore((state) => state.isDarkMode);
  const t = useAppTheme();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const horizontalPad = 20;
  const carouselHeight = useMemo(
    () => Math.min(Math.round(winH * 0.36), 320),
    [winH]
  );
  const slideWidth = winW;

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const x = e.nativeEvent.contentOffset.x;
      const idx = Math.round(x / Math.max(slideWidth, 1));
      if (idx >= 0 && idx < SLIDES.length) {
        setCurrentIndex(idx);
      }
    },
    [slideWidth]
  );

  const onScrollToIndexFailed = useCallback(
    (info: { index: number }) => {
      const offset = slideWidth * info.index;
      setTimeout(() => {
        flatListRef.current?.scrollToOffset({ offset, animated: false });
      }, 80);
    },
    [slideWidth]
  );

  const finish = () => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
    setHasCompletedOnboarding(true);
    router.replace('/(drawer)/(tabs)');
  };

  const handleNext = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    if (currentIndex < SLIDES.length - 1) {
      const next = currentIndex + 1;
      setCurrentIndex(next);
      flatListRef.current?.scrollToIndex({ index: next, animated: true });
    } else {
      finish();
    }
  };

  const handleSkip = () => {
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync().catch(() => {});
    }
    finish();
  };

  const active = SLIDES[currentIndex];

  const renderImageSlide = useCallback(
    ({ item }: { item: Slide }) => (
      <View style={[styles.slideWrap, { width: slideWidth }]}>
        <View
          style={[
            styles.imageCard,
            {
              height: carouselHeight,
              marginHorizontal: horizontalPad,
              backgroundColor: t.placeholderSurface,
            },
          ]}
        >
          <Image source={item.image} style={StyleSheet.absoluteFillObject} contentFit="cover" />
          <LinearGradient
            colors={['rgba(15,23,42,0)', 'rgba(15,23,42,0.38)']}
            locations={[0.55, 1]}
            style={StyleSheet.absoluteFillObject}
          />
        </View>
      </View>
    ),
    [carouselHeight, slideWidth, horizontalPad, t.placeholderSurface]
  );

  const bottomInset = Math.max(insets.bottom, 16);

  return (
    <View style={[styles.root, { backgroundColor: t.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 12,
            paddingHorizontal: horizontalPad + 4,
          },
        ]}
      >
        <View>
          <Text style={[styles.brandName, { color: t.text }]}>Baseonix</Text>
          <Text style={[styles.brandCo, { color: t.muted }]}>ARCHI BASE LTD</Text>
        </View>
        <TouchableOpacity
          onPress={handleSkip}
          style={styles.skipTouch}
          hitSlop={{ top: 14, bottom: 14, left: 14, right: 14 }}
          accessibilityRole="button"
          accessibilityLabel="Skip onboarding"
        >
          <Text style={[styles.skipLabel, { color: t.tabActive }]}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: carouselHeight + 12 }}>
        <FlatList
          ref={flatListRef}
          data={SLIDES}
          keyExtractor={(item) => item.id}
          renderItem={renderImageSlide}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
          onScrollToIndexFailed={onScrollToIndexFailed}
          getItemLayout={(_, index) => ({
            length: slideWidth,
            offset: slideWidth * index,
            index,
          })}
          windowSize={3}
          initialNumToRender={3}
          maxToRenderPerBatch={3}
        />
      </View>

      <View
        style={[
          styles.contentCard,
          {
            marginHorizontal: horizontalPad,
            marginBottom: bottomInset,
            paddingBottom: 22,
            paddingTop: 26,
            paddingHorizontal: 22,
            backgroundColor: t.surface,
            borderColor: t.border,
          },
        ]}
      >
        <View style={styles.kickerRow}>
          <View style={[styles.kickerAccent, { backgroundColor: BRAND_GREEN }]} />
          <Text style={[styles.kicker, { color: BRAND_GREEN }]}>{active.kicker}</Text>
        </View>

        <Text style={[styles.title, { color: t.text }]} key={`t-${currentIndex}`}>
          {active.title}
        </Text>
        <Text style={[styles.description, { color: t.muted }]} key={`d-${currentIndex}`}>
          {active.description}
        </Text>

        <View style={styles.metaRow}>
          <Text style={[styles.stepText, { color: t.muted }]}>
            {currentIndex + 1} / {SLIDES.length}
          </Text>
          <View style={styles.dots}>
            {SLIDES.map((s, index) => (
              <View
                key={s.id}
                style={[
                  styles.dotBase,
                  index === currentIndex
                    ? [styles.dotOn, { backgroundColor: t.tabActive }]
                    : [styles.dotOff, { backgroundColor: t.border }],
                  index > 0 ? styles.dotGap : null,
                ]}
              />
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.cta, { backgroundColor: t.tabActive }]}
          onPress={handleNext}
          activeOpacity={0.9}
          accessibilityRole="button"
          accessibilityLabel={currentIndex === SLIDES.length - 1 ? 'Enter app' : 'Continue'}
        >
          <Text style={styles.ctaLabel}>
            {currentIndex === SLIDES.length - 1 ? 'Get started' : 'Continue'}
          </Text>
          <ChevronRight color="#FFFFFF" size={20} strokeWidth={2.5} style={styles.ctaIcon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  brandName: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  brandCo: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  skipTouch: {
    paddingVertical: 6,
    paddingHorizontal: 4,
    minWidth: 48,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  skipLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  slideWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageCard: {
    width: '100%',
    borderRadius: 22,
    overflow: 'hidden',
    ...Platform.select({
      web: {
        boxShadow: '0 12px 40px rgba(15, 23, 42, 0.12)',
      },
      default: {
        elevation: 8,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
      },
    }),
  },
  contentCard: {
    flex: 1,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    ...Platform.select({
      web: {
        boxShadow: '0 4px 24px rgba(15, 23, 42, 0.08)',
      },
      default: {
        elevation: 4,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 16,
      },
    }),
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  kickerAccent: {
    width: 3,
    height: 14,
    borderRadius: 2,
    marginRight: 10,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: Platform.OS === 'web' ? 26 : 24,
    fontWeight: '700',
    letterSpacing: -0.4,
    lineHeight: Platform.OS === 'web' ? 32 : 30,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '400',
    marginBottom: 22,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  stepText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotBase: {
    height: 7,
    borderRadius: 4,
  },
  dotGap: {
    marginLeft: 8,
  },
  dotOn: {
    width: 22,
  },
  dotOff: {
    width: 7,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    minHeight: 52,
  },
  ctaLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  ctaIcon: {
    marginLeft: 6,
  },
});
