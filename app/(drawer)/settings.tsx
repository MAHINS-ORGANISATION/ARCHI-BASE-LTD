import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity, Alert } from 'react-native';
import { useStore } from '../../store/useStore';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppScreenInsets } from '../../hooks/useAppScreenInsets';
import { useRouter } from 'expo-router';
import {
  Moon,
  Sun,
  Vibrate,
  Trash2,
  RotateCcw,
  Info,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react-native';

export default function Settings() {
  const { drawerScrollEnd } = useAppScreenInsets();
  const router = useRouter();
  const isDarkMode = useStore((s) => s.isDarkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);
  const hapticsEnabled = useStore((s) => s.hapticsEnabled);
  const toggleHaptics = useStore((s) => s.toggleHaptics);
  const cartCount = useStore((s) => s.cartLines.length);
  const clearCart = useStore((s) => s.clearCart);
  const setHasCompletedOnboarding = useStore((s) => s.setHasCompletedOnboarding);
  const t = useAppTheme();
  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    border: borderColor,
  } = t;

  const handleClearCart = () => {
    if (cartCount === 0) {
      Alert.alert('Cart is empty', 'Nothing to clear.');
      return;
    }
    Alert.alert('Clear request list?', `Remove all ${cartCount} items from your order request?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  };

  const handleResetOnboarding = () => {
    Alert.alert(
      'Replay onboarding?',
      'You will see the welcome screens again on next app launch. This will not delete your profile or cart.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          onPress: () => {
            setHasCompletedOnboarding(false);
            router.replace('/onboarding');
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bgColor }]}
      contentContainerStyle={{ paddingBottom: drawerScrollEnd }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.sectionLabel, { color: mutedColor }]}>Appearance</Text>
      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            {isDarkMode ? <Moon color="#A78BFA" size={22} /> : <Sun color="#F59E0B" size={22} />}
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: textColor }]}>Dark mode</Text>
              <Text style={[styles.desc, { color: mutedColor }]}>Toggle dark theme across the app</Text>
            </View>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#D1D5DB', true: '#20C997' }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: mutedColor }]}>Interaction</Text>
      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Vibrate color="#4F46E5" size={22} />
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: textColor }]}>Haptic feedback</Text>
              <Text style={[styles.desc, { color: mutedColor }]}>Tactile response on key actions</Text>
            </View>
          </View>
          <Switch
            value={hapticsEnabled}
            onValueChange={toggleHaptics}
            trackColor={{ false: '#D1D5DB', true: '#20C997' }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <Text style={[styles.sectionLabel, { color: mutedColor }]}>Data</Text>
      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        <TouchableOpacity style={styles.settingRow} onPress={handleClearCart} activeOpacity={0.7}>
          <View style={styles.settingInfo}>
            <Trash2 color="#EF4444" size={22} />
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: textColor }]}>Clear request list</Text>
              <Text style={[styles.desc, { color: mutedColor }]}>
                {cartCount === 0 ? 'Your list is empty' : `${cartCount} item${cartCount > 1 ? 's' : ''} in your list`}
              </Text>
            </View>
          </View>
          <ChevronRight color={mutedColor} size={18} />
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: borderColor }]} />

        <TouchableOpacity style={styles.settingRow} onPress={handleResetOnboarding} activeOpacity={0.7}>
          <View style={styles.settingInfo}>
            <RotateCcw color="#0EA5E9" size={22} />
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: textColor }]}>Replay onboarding</Text>
              <Text style={[styles.desc, { color: mutedColor }]}>See the welcome screens again</Text>
            </View>
          </View>
          <ChevronRight color={mutedColor} size={18} />
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionLabel, { color: mutedColor }]}>About</Text>
      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => router.push('/(drawer)/app-info')}
          activeOpacity={0.7}
        >
          <View style={styles.settingInfo}>
            <Info color="#10B981" size={22} />
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: textColor }]}>App info</Text>
              <Text style={[styles.desc, { color: mutedColor }]}>Version, developer, technology</Text>
            </View>
          </View>
          <ChevronRight color={mutedColor} size={18} />
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: borderColor }]} />

        <TouchableOpacity
          style={styles.settingRow}
          onPress={() => router.push('/(drawer)/privacy')}
          activeOpacity={0.7}
        >
          <View style={styles.settingInfo}>
            <ShieldCheck color="#F59E0B" size={22} />
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: textColor }]}>Privacy policy</Text>
              <Text style={[styles.desc, { color: mutedColor }]}>Zero data collection</Text>
            </View>
          </View>
          <ChevronRight color={mutedColor} size={18} />
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: mutedColor }]}>Baseonix v1.0.0</Text>
        <Text style={[styles.footerSub, { color: mutedColor }]}>ARCHI BASE LTD</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 4,
    marginTop: 12,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 8,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
  },
  settingInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  textContainer: { marginLeft: 14, flex: 1, marginRight: 8 },
  title: { fontSize: 15, fontWeight: '700', marginBottom: 3 },
  desc: { fontSize: 12, lineHeight: 17, fontWeight: '500' },
  divider: { height: 1, marginLeft: 54 },
  footer: { alignItems: 'center', paddingVertical: 18 },
  footerText: { fontSize: 13, fontWeight: '700', marginBottom: 4 },
  footerSub: { fontSize: 11, fontWeight: '600' },
});
