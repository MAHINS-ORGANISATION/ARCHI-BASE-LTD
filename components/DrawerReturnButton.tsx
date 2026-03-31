import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { dropShadow } from '../utils/boxShadow';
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
    boxShadow: dropShadow('#000', 0.06, 0, 1, 4),
    ...Platform.select({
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
