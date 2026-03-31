import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Image } from 'expo-image';
import { useAppTheme } from '../../../hooks/useAppTheme';
import { useAppScreenInsets } from '../../../hooks/useAppScreenInsets';
import { ChevronDown, ChevronUp, Clock } from 'lucide-react-native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type BlogPost = {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: number;
  body: string;
};

const BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Cloud Hosting',
    category: 'Technology',
    date: 'Mar 31, 2026',
    readTime: '5 min read',
    image: require('../../../assets/images/app/blog-1.jpg'),
    body: 'Cloud hosting has evolved from simple virtual machines to sophisticated, auto-scaling platforms that adapt in real time. Businesses of all sizes now leverage container orchestration, serverless functions, and edge computing to deliver faster experiences.\n\nAt Archi Base, we help enterprises navigate this landscape\u2014choosing the right mix of public, private, and hybrid cloud to meet compliance, latency, and cost targets. The next frontier is AI-driven provisioning: infrastructure that anticipates demand before it arrives.\n\nKey takeaways:\n\u2022 Multi-cloud strategies reduce vendor lock-in.\n\u2022 Edge compute cuts latency for global audiences.\n\u2022 FinOps practices keep cloud spend predictable.',
  },
  {
    id: '2',
    title: 'Data Security in 2026',
    category: 'Security',
    date: 'Mar 28, 2026',
    readTime: '8 min read',
    image: require('../../../assets/images/app/blog-2.jpg'),
    body: 'With data breaches costing enterprises an average of \u20AC4.5 million per incident, security is no longer optional\u2014it\u2019s foundational. Modern approaches go beyond perimeter defense, embracing zero-trust architectures that verify every request.\n\nEncryption at rest and in transit, hardware security modules, and immutable audit logs form the baseline. But the real shift is towards data-centric security: protecting the data itself regardless of where it travels.\n\nArchi Base\u2019s cybersecurity audits cover penetration testing, vulnerability assessments, and compliance mapping for GDPR, HIPAA, and SOC 2. Prevention is always cheaper than remediation.',
  },
  {
    id: '3',
    title: 'Why Edge Computing Matters',
    category: 'Architecture',
    date: 'Mar 25, 2026',
    readTime: '6 min read',
    image: require('../../../assets/images/app/blog-3.jpg'),
    body: 'As IoT devices proliferate and users demand instantaneous responses, pushing compute closer to the source of data becomes essential. Edge computing reduces round-trip latency from hundreds of milliseconds to single digits.\n\nUse cases range from autonomous vehicle telemetry to real-time fraud detection at the point of sale. Our Edge Compute Node Mini is designed for exactly these workloads\u2014compact, fanless, and remotely provisioned.\n\nThe combination of edge processing with centralized data lakes creates a powerful two-tier architecture: speed where it matters, depth where it counts.',
  },
  {
    id: '4',
    title: 'Scaling Your Data Warehouse',
    category: 'Database',
    date: 'Mar 20, 2026',
    readTime: '10 min read',
    image: require('../../../assets/images/app/blog-4.jpg'),
    body: 'A data warehouse that worked at 10 TB may crumble at 100 TB. Scaling is not just about adding storage\u2014it\u2019s about query optimization, partitioning strategies, and choosing the right engine for your workload.\n\nColumnar stores excel at analytics, while row-based engines handle transactional queries. Increasingly, lakehouse architectures blur the line, offering both in a unified platform with open table formats like Delta Lake and Apache Iceberg.\n\nArchi Base\u2019s Enterprise Data Warehouse service handles the complexity so you can focus on insights, not infrastructure plumbing.',
  },
];

export default function Blog() {
  const { tabScrollEnd } = useAppScreenInsets();
  const t = useAppTheme();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const {
    background: bgColor,
    surface: surfaceColor,
    text: textColor,
    muted: mutedColor,
    border: borderColor,
  } = t;

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderItem = ({ item }: { item: BlogPost }) => {
    const expanded = expandedId === item.id;
    return (
      <View style={[styles.card, { backgroundColor: surfaceColor, borderColor }]}>
        <TouchableOpacity activeOpacity={0.88} onPress={() => toggleExpand(item.id)}>
          <Image source={item.image} style={styles.image} contentFit="cover" />
          <View style={styles.content}>
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.category}</Text>
              </View>
            </View>
            <Text style={[styles.title, { color: textColor }]}>{item.title}</Text>
            <View style={styles.meta}>
              <Clock color={mutedColor} size={13} />
              <Text style={[styles.metaText, styles.metaGap, { color: mutedColor }]}>{item.date}</Text>
              <View style={[styles.dot, { backgroundColor: mutedColor }]} />
              <Text style={[styles.metaText, { color: mutedColor }]}>{item.readTime}</Text>
              <View style={{ flex: 1 }} />
              {expanded ? (
                <ChevronUp color={mutedColor} size={18} />
              ) : (
                <ChevronDown color={mutedColor} size={18} />
              )}
            </View>
          </View>
        </TouchableOpacity>

        {expanded && (
          <View style={[styles.bodyContainer, { borderTopColor: borderColor }]}>
            <Text style={[styles.bodyText, { color: mutedColor }]}>{item.body}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <FlatList
        data={BLOGS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={[styles.list, { paddingBottom: tabScrollEnd }]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.pageTitle, { color: textColor }]}>Insights & Articles</Text>
            <Text style={[styles.pageSub, { color: mutedColor }]}>
              Explore the latest thinking on data, security, cloud, and architecture from the Archi Base team.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 20 },
  header: { marginBottom: 16 },
  pageTitle: { fontSize: 28, fontWeight: '800', letterSpacing: -0.4, marginBottom: 8 },
  pageSub: { fontSize: 14, lineHeight: 21, fontWeight: '500' },
  card: {
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    marginBottom: 18,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 4,
  },
  image: { width: '100%', height: 180 },
  content: { padding: 20, paddingBottom: 16 },
  badgeRow: { flexDirection: 'row', marginBottom: 10 },
  badge: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 12, lineHeight: 26, letterSpacing: -0.2 },
  meta: { flexDirection: 'row', alignItems: 'center' },
  metaGap: { marginLeft: 6 },
  metaText: { fontSize: 13, fontWeight: '500' },
  dot: { width: 4, height: 4, borderRadius: 2, marginHorizontal: 8 },
  bodyContainer: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20, borderTopWidth: 1 },
  bodyText: { fontSize: 14, lineHeight: 22, fontWeight: '400' },
});
