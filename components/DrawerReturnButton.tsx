import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useAppTheme } from '@/hooks/useAppTheme';

export function DrawerReturnButton() {
  const router = useRouter();
  const t = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Back to main app"
      onPress={() => router.replace('/(drawer)/(tabs)')}
      style={({ pressed }) => [
        styles.wrap,
        {
          backgroundColor: t.surface,
          borderColor: t.border,
          opacity: pressed ? 0.88 : 1,
        },
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: t.iconCircleBg }]}>
        <ArrowLeft color={t.text} size={20} strokeWidth={2.5} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginLeft: 4,
    padding: 4,
    borderRadius: 999,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
      },
      android: { elevation: 2 },
      default: {},
    }),
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
