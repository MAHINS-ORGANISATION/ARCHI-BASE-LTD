import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
  Platform,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import { useAppTheme } from '../../hooks/useAppTheme';
import { useAppScreenInsets } from '../../hooks/useAppScreenInsets';
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Clock,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from 'lucide-react-native';

const CONTACT_EMAIL = 'contact@archibase.com';

const FAQ_ITEMS = [
  {
    q: 'How quickly will you respond to my inquiry?',
    a: 'We aim to reply to all emails within one business day. Enterprise clients on a support plan receive priority routing.',
  },
  {
    q: 'Do you offer consultations before I place an order?',
    a: 'Yes. Share your goals when you reach out and we will schedule a short discovery call or follow up with tailored recommendations—no obligation.',
  },
  {
    q: 'Is my data stored on your servers when I use the app?',
    a: 'No. Baseonix keeps your profile and messages on your device. We do not collect analytics from this app. Any email you send goes through your own mail client.',
  },
  {
    q: 'Can I request a quote for multiple products or services?',
    a: 'Absolutely. Add items to your order list in the app, then submit a single PDF request from the Orders tab, or describe everything when you email us.',
  },
  {
    q: 'What are your support hours for emergencies?',
    a: 'Standard support follows the hours below. Critical infrastructure customers with an active contract have access to our on-call rotation outside these hours.',
  },
];

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function Contact() {
  const { drawerScrollEnd } = useAppScreenInsets();
  const t = useAppTheme();

  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    border: borderColor,
    accentSoft,
  } = t;

  const toggleFaq = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedFaq((prev) => (prev === index ? null : index));
  };

  const handleCall = () => {
    Linking.openURL('tel:+18001234567').catch(() =>
      Alert.alert('Error', 'Unable to open phone dialer.')
    );
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${CONTACT_EMAIL}`).catch(() =>
      Alert.alert('Error', 'Unable to open email client.')
    );
  };

  const openMaps = () => {
    const q = encodeURIComponent('123 Tech Boulevard, Innovation City, TX 75001');
    const url = Platform.select({
      ios: `maps:0,0?q=${q}`,
      android: `geo:0,0?q=${q}`,
      default: `https://www.google.com/maps/search/?api=1&query=${q}`,
    });
    if (url) Linking.openURL(url).catch(() => {});
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={[styles.container, { backgroundColor: bgColor }]}
        contentContainerStyle={{ paddingBottom: drawerScrollEnd }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: textColor }]}>Get in Touch</Text>
          <Text style={[styles.subtitle, { color: mutedColor }]}>
            We are here to help with your data processing and hosting needs. Reach out by email, phone,
            or visit our headquarters—tap any card below to open maps, dial, or compose an email.
          </Text>
        </View>

        <View style={styles.cardsContainer}>
          <TouchableOpacity
            style={[styles.contactCard, { backgroundColor: surfaceColor, borderColor }]}
            activeOpacity={0.7}
            onPress={openMaps}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#4F46E515' }]}>
              <MapPin color="#4F46E5" size={22} />
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, { color: textColor }]}>Headquarters</Text>
              <Text style={[styles.cardDesc, { color: mutedColor }]}>
                123 Tech Boulevard, Innovation City, TX 75001
              </Text>
            </View>
            <ExternalLink color={mutedColor} size={16} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.contactCard, { backgroundColor: surfaceColor, borderColor }]}
            activeOpacity={0.7}
            onPress={handleCall}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#10B98115' }]}>
              <Phone color="#10B981" size={22} />
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, { color: textColor }]}>Phone</Text>
              <Text style={[styles.cardDesc, { color: mutedColor }]}>+1 (800) 123-4567</Text>
            </View>
            <ExternalLink color={mutedColor} size={16} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.contactCard, { backgroundColor: surfaceColor, borderColor }]}
            activeOpacity={0.7}
            onPress={handleEmail}
          >
            <View style={[styles.iconCircle, { backgroundColor: '#F59E0B15' }]}>
              <Mail color="#F59E0B" size={22} />
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.cardTitle, { color: textColor }]}>Email</Text>
              <Text style={[styles.cardDesc, { color: mutedColor }]}>{CONTACT_EMAIL}</Text>
            </View>
            <ExternalLink color={mutedColor} size={16} />
          </TouchableOpacity>

          <View style={[styles.hoursCard, { backgroundColor: surfaceColor, borderColor }]}>
            <View style={[styles.iconCircle, { backgroundColor: '#6366F115' }]}>
              <Clock color="#6366F1" size={22} />
            </View>
            <View style={styles.hoursBody}>
              <Text style={[styles.cardTitle, { color: textColor }]}>Working hours</Text>
              <Text style={[styles.hoursLine, { color: textColor }]}>Monday – Friday</Text>
              <Text style={[styles.hoursTime, { color: mutedColor }]}>8:00 AM – 6:00 PM (CST)</Text>
              <View style={[styles.hoursDivider, { backgroundColor: borderColor }]} />
              <Text style={[styles.hoursLine, { color: textColor }]}>Saturday</Text>
              <Text style={[styles.hoursTime, { color: mutedColor }]}>10:00 AM – 2:00 PM (CST)</Text>
              <View style={[styles.hoursDivider, { backgroundColor: borderColor }]} />
              <Text style={[styles.hoursClosed, { color: mutedColor }]}>Sunday — closed</Text>
              <Text style={[styles.hoursNote, { color: mutedColor }]}>
                Email is monitored for urgent requests outside these hours.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.faqSection}>
          <View style={styles.faqHeader}>
            <View style={[styles.faqIconWrap, { backgroundColor: accentSoft }]}>
              <HelpCircle color="#4F46E5" size={22} />
            </View>
            <View>
              <Text style={[styles.faqKicker, { color: '#4F46E5' }]}>Help center</Text>
              <Text style={[styles.faqTitle, { color: textColor }]}>Frequently asked questions</Text>
            </View>
          </View>
          <Text style={[styles.faqIntro, { color: mutedColor }]}>
            Quick answers about response times, privacy, and how orders work with Archi Base.
          </Text>

          {FAQ_ITEMS.map((item, index) => {
            const open = expandedFaq === index;
            return (
              <TouchableOpacity
                key={item.q}
                style={[styles.faqItem, { backgroundColor: surfaceColor, borderColor }]}
                onPress={() => toggleFaq(index)}
                activeOpacity={0.85}
              >
                <View style={styles.faqRow}>
                  <Text style={[styles.faqQuestion, { color: textColor }]}>{item.q}</Text>
                  {open ? (
                    <ChevronUp color={mutedColor} size={20} />
                  ) : (
                    <ChevronDown color={mutedColor} size={20} />
                  )}
                </View>
                {open && (
                  <Text style={[styles.faqAnswer, { color: mutedColor }]}>{item.a}</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 24, paddingTop: 24, paddingBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 8, letterSpacing: -0.4 },
  subtitle: { fontSize: 15, lineHeight: 22, fontWeight: '500' },

  cardsContainer: { paddingHorizontal: 20, marginBottom: 8 },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  hoursCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  hoursBody: { flex: 1, paddingLeft: 2 },
  hoursLine: { fontSize: 14, fontWeight: '700', marginTop: 2 },
  hoursTime: { fontSize: 14, fontWeight: '500', marginTop: 4 },
  hoursDivider: { height: 1, marginVertical: 12, opacity: 0.8 },
  hoursClosed: { fontSize: 14, fontWeight: '600', fontStyle: 'italic' },
  hoursNote: { fontSize: 12, lineHeight: 18, marginTop: 14, fontWeight: '500' },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 3 },
  cardDesc: { fontSize: 13, lineHeight: 19, fontWeight: '500' },

  faqSection: { paddingHorizontal: 20, marginTop: 8, marginBottom: 8 },
  faqHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  faqIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  faqKicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 4 },
  faqTitle: { fontSize: 22, fontWeight: '800', letterSpacing: -0.3 },
  faqIntro: { fontSize: 14, lineHeight: 21, marginBottom: 18, fontWeight: '500' },
  faqItem: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    marginBottom: 10,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  faqRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  faqQuestion: { flex: 1, fontSize: 15, fontWeight: '700', lineHeight: 22 },
  faqAnswer: { fontSize: 14, lineHeight: 22, marginTop: 14, fontWeight: '500' },
});
