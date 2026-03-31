import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppScreenInsets } from '../../hooks/useAppScreenInsets';
import { ShieldCheck, Lock, Eye, Globe, FileText } from 'lucide-react-native';

const SECTIONS = [
  {
    icon: Eye,
    color: '#10B981',
    title: '1. Zero Data Collection',
    body: 'Baseonix is built on a strict zero data collection policy. We do not collect, transmit, or store any of your personal data on our servers. Profile details, preferences, and your order list are stored only on this device (local storage); they are not uploaded. PDFs and order summaries are generated on-device and only leave your phone when you explicitly share them.',
  },
  {
    icon: Lock,
    color: '#4F46E5',
    title: '2. No Permissions Required',
    body: 'This application does not request or require any invasive permissions (such as location, contacts, or camera) to function. We respect your device boundaries.',
  },
  {
    icon: FileText,
    color: '#F59E0B',
    title: '3. Document Generation',
    body: 'Any PDF documents or order summaries generated through this app are created entirely offline on your local device. They are only shared when you explicitly choose to do so using your device\u2019s native sharing capabilities.',
  },
  {
    icon: Globe,
    color: '#0EA5E9',
    title: '4. Third-Party Services',
    body: 'We do not integrate with third-party tracking, analytics, or advertising SDKs. Your usage behavior within the app is completely private.',
  },
];

export default function PrivacyPolicy() {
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
        <View style={[styles.iconWrap, { backgroundColor: '#10B98115' }]}>
          <ShieldCheck color="#10B981" size={36} />
        </View>
        <Text style={[styles.title, { color: textColor }]}>Privacy Policy</Text>
        <Text style={[styles.subtitle, { color: mutedColor }]}>
          Your privacy is our absolute priority. This app collects no personal data.
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        {SECTIONS.map((section, i) => {
          const Icon = section.icon;
          return (
            <View
              key={section.title}
              style={[
                styles.sectionRow,
                i < SECTIONS.length - 1 && [styles.sectionBorder, { borderBottomColor: borderColor }],
              ]}
            >
              <View style={[styles.sectionIcon, { backgroundColor: section.color + '15' }]}>
                <Icon color={section.color} size={20} />
              </View>
              <View style={styles.sectionBody}>
                <Text style={[styles.sectionTitle, { color: textColor }]}>{section.title}</Text>
                <Text style={[styles.paragraph, { color: mutedColor }]}>{section.body}</Text>
              </View>
            </View>
          );
        })}
      </View>

      <View style={[styles.footer, { borderTopColor: borderColor }]}>
        <Text style={[styles.footerText, { color: mutedColor }]}>Last updated: March 31, 2026</Text>
        <Text style={[styles.footerText, { color: mutedColor }]}>ARCHI BASE LTD</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  header: {
    alignItems: 'center',
    padding: 28,
    borderRadius: 24,
    borderWidth: 1,
    marginBottom: 16,
    elevation: 3,
  },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 24, fontWeight: '800', marginBottom: 8, letterSpacing: -0.3 },
  subtitle: { fontSize: 14, textAlign: 'center', lineHeight: 21, fontWeight: '500' },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 3,
  },
  sectionRow: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'flex-start',
  },
  sectionBorder: { borderBottomWidth: 1 },
  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    marginTop: 2,
  },
  sectionBody: { flex: 1 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  paragraph: { fontSize: 14, lineHeight: 22, fontWeight: '400' },
  footer: {
    marginTop: 24,
    paddingTop: 20,
    borderTopWidth: 1,
    alignItems: 'center',
  },
  footerText: { fontSize: 12, marginBottom: 4, fontWeight: '600' },
});
