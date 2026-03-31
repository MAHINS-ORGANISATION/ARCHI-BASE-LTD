/**
 * Single source of truth for products & services (catalog + detail screens).
 * Each entry has its own asset file; images are chosen to match title/theme (see downloadImages.js).
 */

export type CatalogKind = 'product' | 'service';

export type CatalogEntry = {
  id: string;
  title: string;
  shortDesc: string;
  desc: string;
  image: number;
  features: string[];
};

const productImg = {
  p01: require('../assets/images/app/product-p01.jpg'),
  p02: require('../assets/images/app/product-p02.jpg'),
  p03: require('../assets/images/app/product-p03.jpg'),
  p04: require('../assets/images/app/product-p04.jpg'),
  p05: require('../assets/images/app/product-p05.jpg'),
  p06: require('../assets/images/app/product-p06.jpg'),
  p07: require('../assets/images/app/product-p07.jpg'),
  p08: require('../assets/images/app/product-p08.jpg'),
  p09: require('../assets/images/app/product-p09.jpg'),
  p10: require('../assets/images/app/product-p10.jpg'),
};

const serviceImg = {
  s01: require('../assets/images/app/service-s01.jpg'),
  s02: require('../assets/images/app/service-s02.jpg'),
  s03: require('../assets/images/app/service-s03.jpg'),
  s04: require('../assets/images/app/service-s04.jpg'),
  s05: require('../assets/images/app/service-s05.jpg'),
  s06: require('../assets/images/app/service-s06.jpg'),
  s07: require('../assets/images/app/service-s07.jpg'),
  s08: require('../assets/images/app/service-s08.jpg'),
};

export const PRODUCT_CATALOG: CatalogEntry[] = [
  {
    id: 'p1',
    title: 'Baseonix Server Rack',
    shortDesc: 'High-density compute nodes.',
    desc: 'High-performance computing nodes optimized for machine learning and heavy enterprise workloads.',
    image: productImg.p01,
    features: ['Dual CPUs', '2TB RAM capacity', '100Gbps network'],
  },
  {
    id: 'p2',
    title: 'Data Vault Pro',
    shortDesc: 'Encrypted storage arrays.',
    desc: 'Encrypted physical storage arrays built for ultimate data protection and compliance.',
    image: productImg.p02,
    features: ['Hardware encryption', 'Tamper-proof chassis', 'Redundant power'],
  },
  {
    id: 'p3',
    title: 'Cloud Integration Kit',
    shortDesc: 'Hybrid cloud hardware kit.',
    desc: 'Hardware toolkit for seamless synchronization with hybrid cloud environments.',
    image: productImg.p03,
    features: ['Plug & play', 'Edge processing', 'Offline mode'],
  },
  {
    id: 'p4',
    title: 'Analytics Dashboard License',
    shortDesc: 'Enterprise visualization suite.',
    desc: 'Enterprise license for our premium data visualization and reporting software.',
    image: productImg.p04,
    features: ['Unlimited users', 'White-labeling', 'Custom integrations'],
  },
  {
    id: 'p5',
    title: 'Edge Compute Node Mini',
    shortDesc: 'Compact edge processing unit.',
    desc: 'Deploy low-latency processing at the edge with a compact, efficient form factor.',
    image: productImg.p05,
    features: ['Fanless option', 'PoE support', 'Remote provisioning'],
  },
  {
    id: 'p6',
    title: 'Network Fabric Switch',
    shortDesc: 'Low-latency data-center switching.',
    desc: 'High-throughput switching for data centers and hosting clusters with predictable performance.',
    image: productImg.p06,
    features: ['400G uplinks', 'Telemetry built-in', 'Zero-touch config'],
  },
  {
    id: 'p7',
    title: 'Backup Appliance G2',
    shortDesc: 'Immutable backup target.',
    desc: 'Immutable backup target with air-gapped replication options for regulated industries.',
    image: productImg.p07,
    features: ['Immutable snapshots', 'WORM volumes', 'Rapid restore'],
  },
  {
    id: 'p8',
    title: 'Monitoring Sensor Pack',
    shortDesc: 'Infrastructure observability bundle.',
    desc: 'Hardware sensors and agents bundle for deep infrastructure observability.',
    image: productImg.p08,
    features: ['Metrics export', 'Alert routing', 'SLA dashboards'],
  },
  {
    id: 'p9',
    title: 'Secure KVM Console',
    shortDesc: 'Out-of-band management.',
    desc: 'Secure out-of-band access for remote administration without exposing production networks.',
    image: productImg.p09,
    features: ['Hardware root of trust', 'Session recording', 'MFA integration'],
  },
  {
    id: 'p10',
    title: 'Compliance Archive Shelf',
    shortDesc: 'Long-term retention shelving.',
    desc: 'Cold storage tier for long-term retention with audit-ready indexing.',
    image: productImg.p10,
    features: ['Policy-based tiering', 'Legal hold', 'Checksum verification'],
  },
];

export const SERVICE_CATALOG: CatalogEntry[] = [
  {
    id: 's1',
    title: 'Enterprise Data Warehouse',
    shortDesc: 'Scalable analytical storage.',
    desc: 'Secure, scalable, and highly available data storage solutions for enterprise workloads with full integration.',
    image: serviceImg.s01,
    features: ['99.99% uptime', 'Automated backups', '24/7 support'],
  },
  {
    id: 's2',
    title: 'Real-time Data Processing',
    shortDesc: 'Stream processing at scale.',
    desc: 'Process high-volume streams with low latency for analytics and operational use cases.',
    image: serviceImg.s02,
    features: ['Sub-millisecond paths', 'Distributed architecture', 'Fault tolerant'],
  },
  {
    id: 's3',
    title: 'Cloud Infrastructure Setup',
    shortDesc: 'Design & migration.',
    desc: 'Modernize your backend with cloud orchestration, networking, and landing-zone design.',
    image: serviceImg.s03,
    features: ['Multi-cloud', 'Infrastructure as code', 'Auto-scaling'],
  },
  {
    id: 's4',
    title: 'Cybersecurity Audit',
    shortDesc: 'Assessment & remediation plan.',
    desc: 'Comprehensive analysis of your data infrastructure to identify and remediate risk.',
    image: serviceImg.s04,
    features: ['Penetration testing', 'Vulnerability assessment', 'Compliance check'],
  },
  {
    id: 's5',
    title: 'Managed Data Platform',
    shortDesc: 'Fully operated data stack.',
    desc: 'Run your data platform as a managed service with SLAs, patching, and capacity planning.',
    image: serviceImg.s05,
    features: ['Named engineer', 'Monthly reviews', 'Incident response'],
  },
  {
    id: 's6',
    title: 'Disaster Recovery Planning',
    shortDesc: 'RTO/RPO alignment.',
    desc: 'Design and test recovery objectives aligned to your business continuity requirements.',
    image: serviceImg.s06,
    features: ['Runbooks', 'Tabletop exercises', 'Failover drills'],
  },
  {
    id: 's7',
    title: 'API Integration Services',
    shortDesc: 'Connect systems safely.',
    desc: 'Secure APIs to connect internal systems, partners, and SaaS with governance.',
    image: serviceImg.s07,
    features: ['OAuth2', 'Rate limits', 'Audit logs'],
  },
  {
    id: 's8',
    title: 'Data Governance Advisory',
    shortDesc: 'Policies & stewardship.',
    desc: 'Define policies, lineage, and stewardship models for trustworthy enterprise data.',
    image: serviceImg.s08,
    features: ['Data catalog', 'Lineage mapping', 'Role definitions'],
  },
];

export function getCatalogEntry(kind: CatalogKind, id: string): CatalogEntry | undefined {
  const list = kind === 'product' ? PRODUCT_CATALOG : SERVICE_CATALOG;
  return list.find((e) => e.id === id);
}

export const DETAILS_DB = {
  product: PRODUCT_CATALOG,
  service: SERVICE_CATALOG,
};
