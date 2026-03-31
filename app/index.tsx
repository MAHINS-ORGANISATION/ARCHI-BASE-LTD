import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useStore } from '../store/useStore';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { usePersistHydration } from '../hooks/usePersistHydration';
import { useAppTheme } from '../hooks/useAppTheme';

export default function Index() {
  const router = useRouter();
  const hydrated = usePersistHydration();
  const hasCompletedOnboarding = useStore((state) => state.hasCompletedOnboarding);
  const t = useAppTheme();

  useEffect(() => {
    if (!hydrated) return;
    if (hasCompletedOnboarding) {
      router.replace('/(drawer)/(tabs)');
    } else {
      router.replace('/onboarding');
    }
  }, [hydrated, hasCompletedOnboarding, router]);

  return (
    <View style={[styles.wrap, { backgroundColor: t.background }]}>
      <ActivityIndicator size="large" color={t.tabActive} />
      <Text style={[styles.label, { color: t.muted }]}>Loading Baseonix…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  label: {
    marginTop: 16,
    fontSize: 15,
    fontWeight: '600',
  },
});
