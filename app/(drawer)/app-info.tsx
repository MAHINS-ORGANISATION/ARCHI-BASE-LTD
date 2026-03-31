import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppScreenInsets } from '../../hooks/useAppScreenInsets';
import { Code, Server, Zap, Layers, Shield, Globe } from 'lucide-react-native';

const TECH_ROWS = [
  { icon: Code, color: '#4F46E5', label: 'Built with React Native & Expo' },
  { icon: Server, color: '#10B981', label: 'Zustand state management' },
  { icon: Zap, color: '#F59E0B', label: 'Offline-first architecture' },
  { icon: Layers, color: '#0EA5E9', label: 'PDF generation with expo-print' },
  { icon: Shield, color: '#EF4444', label: 'Zero data collection' },
  { icon: Globe, color: '#8B5CF6', label: 'iOS, Android & Web support' },
];

export default function AppInfo() {
  const { drawerScrollEnd } = useAppScreenInsets();
  const t = useAppTheme();
  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    border: borderColor,
  } = t;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bgColor }]}
      contentContainerStyle={[styles.content, { paddingBottom: drawerScrollEnd }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { backgroundColor: surfaceColor, borderColor }]}>
        <Image
          source={require('../../assets/images/app/app-brand.jpg')}
          style={styles.logo}
          contentFit="cover"
        />
        <Text style={[styles.title, { color: textColor }]}>Baseonix</Text>
        <Text style={[styles.version, { color: mutedColor }]}>Version 1.0.0 (Premium)</Text>
      </View>

      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>About</Text>
        <Text style={[styles.desc, { color: mutedColor }]}>
          Baseonix is the premier portal for professional data processing, hosting, and IT service
          acquisition. Built by ARCHI BASE LTD with an ultra-premium aesthetic and offline-first
          architecture, it delivers a seamless ordering experience across iOS, Android, and the web.
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Developer</Text>
        <Text style={[styles.devName, { color: textColor }]}>ARCHI BASE LTD</Text>
        <Text style={[styles.devSub, { color: mutedColor }]}>
          Data Processing & Hosting Division
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>Technology</Text>
        {TECH_ROWS.map((row, i) => {
          const Icon = row.icon;
          return (
            <View
              key={row.label}
              style={[
                styles.row,
                i < TECH_ROWS.length - 1 && [styles.rowBorder, { borderBottomColor: borderColor }],
              ]}
            >
              <View style={[styles.rowIcon, { backgroundColor: row.color + '15' }]}>
                <Icon color={row.color} size={18} />
              </View>
              <Text style={[styles.rowText, { color: textColor }]}>{row.label}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: mutedColor }]}>
          {'\u00A9'} 2026 ARCHI BASE LTD. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  header: {
    alignItems: 'center',
    padding: 30,
    borderRadius: 24,
    borderWidth: 1,
    marginBottom: 16,
    elevation: 3,
  },
  logo: { width: 80, height: 80, borderRadius: 24, marginBottom: 16 },
  title: { fontSize: 26, fontWeight: '800', marginBottom: 6, letterSpacing: -0.3 },
  version: { fontSize: 14, fontWeight: '600' },
  card: {
    padding: 22,
    borderRadius: 22,
    borderWidth: 1,
    marginBottom: 16,
    elevation: 3,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 14, letterSpacing: -0.2 },
  desc: { fontSize: 15, lineHeight: 24, fontWeight: '400' },
  devName: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  devSub: { fontSize: 14, fontWeight: '500' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowBorder: { borderBottomWidth: 1 },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  rowText: { fontSize: 14, fontWeight: '600', flex: 1 },
  footer: { alignItems: 'center', paddingVertical: 20 },
  footerText: { fontSize: 12, fontWeight: '600' },
});
