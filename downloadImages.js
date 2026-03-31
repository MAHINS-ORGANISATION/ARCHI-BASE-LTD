/**
 * Fetches images for offline use. Every asset maps to the UI section / catalog row it supports.
 * Sharp decodes, applies EXIF orientation, re-encodes JPEG — output has no EXIF/IPTC/XMP/ICC.
 * After adding or replacing PNGs/logo by hand, run: npm run assets:strip-metadata
 *
 * Run: npm run assets:images
 * Partial: node downloadImages.js --onboarding | --shell | --blog | --products | --services
 * (--shell = hero, CTA, app-brand)
 */
const fs = require('fs');
const https = require('https');
const http = require('http');
const sharp = require('sharp');
const path = require('path');

/** 28 entries — one Unsplash photo id per file; themes match catalog + screen copy. */
const IMAGES = [
  // Onboarding: enterprise welcome → operations/analytics → workplace / ordering
  { file: 'onboarding-1.jpg', unsplash: '1518770660439-4636190af475' },
  { file: 'onboarding-2.jpg', unsplash: '1551288049-bebda4e38f71' },
  { file: 'onboarding-3.jpg', unsplash: '1569881106959-d5314d1fa193' },
  // Shell: home hero, CTA strip, app info hero (drawer uses gradient, not a bitmap)
  { file: 'hero-home.jpg', unsplash: '1666875753105-c63a6f3bdc86' },
  { file: 'cta-banner.jpg', unsplash: '1589020456072-899aa3c68ced' },
  { file: 'app-brand.jpg', unsplash: '1519389950473-47ba0277781c' },
  // Blog cards: cloud hosting → security → edge → data warehouse / storage
  { file: 'blog-1.jpg', unsplash: '1451187580459-43490279c0fa' },
  { file: 'blog-2.jpg', unsplash: '1461749280684-dccba630e2f6' },
  { file: 'blog-3.jpg', unsplash: '1581091226825-a6a2a5aee158' },
  { file: 'blog-4.jpg', unsplash: '1531492746076-161ca9bcad58' },
  // Products (p1–p10): rack → vault → cloud kit → analytics → edge → network → backup → NOC → KVM → archive
  { file: 'product-p01.jpg', unsplash: '1558494949-ef010cbdcc31' },
  { file: 'product-p02.jpg', unsplash: '1531492898132-a3dfbc4dbac1' },
  { file: 'product-p03.jpg', unsplash: '1523961131990-5ea7c61b2107' },
  { file: 'product-p04.jpg', unsplash: '1551434678-e076c223a692' },
  { file: 'product-p05.jpg', unsplash: '1627486144847-03f8c678f90d' },
  { file: 'product-p06.jpg', unsplash: '1526374965328-7f61d4dc18c5' },
  { file: 'product-p07.jpg', unsplash: '1583564345823-8606fb448c09' },
  { file: 'product-p08.jpg', unsplash: '1642775196125-38a9eb496568' },
  { file: 'product-p09.jpg', unsplash: '1516321318423-f06f85e504b3' },
  { file: 'product-p10.jpg', unsplash: '1741795821846-84fb40e06f0a' },
  // Services — same order as SERVICE_CATALOG
  { file: 'service-s01.jpg', unsplash: '1460925895917-afdab827c52f' },
  { file: 'service-s02.jpg', unsplash: '1555949963-aa79dcee981c' },
  { file: 'service-s03.jpg', unsplash: '1488229297570-58520851e868' },
  { file: 'service-s04.jpg', unsplash: '1620712943543-bcc4688e7485' },
  { file: 'service-s05.jpg', unsplash: '1582719478250-c89cae4dc85b' },
  { file: 'service-s06.jpg', unsplash: '1579621970795-87facc2f976d' },
  { file: 'service-s07.jpg', unsplash: '1552664730-d307ca884978' },
  { file: 'service-s08.jpg', unsplash: '1573164713714-d95e436ab8d6' },
];

const destFolder = path.join(__dirname, 'assets', 'images', 'app');

function unsplashUrl(id) {
  return `https://images.unsplash.com/photo-${id}?w=1600&q=85&auto=format&fit=max`;
}

function downloadBuffer(url) {
  return new Promise((resolve, reject) => {
    const get = url.startsWith('https') ? https.get : http.get;
    get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307) {
        const loc = response.headers.location;
        if (loc) {
          const next = loc.startsWith('http') ? loc : new URL(loc, url).href;
          return downloadBuffer(next).then(resolve).catch(reject);
        }
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => resolve(Buffer.concat(chunks)));
    }).on('error', reject);
  });
}

async function processOne(entry) {
  const url = unsplashUrl(entry.unsplash);
  const buffer = await downloadBuffer(url);
  const outPath = path.join(destFolder, entry.file);
  await sharp(buffer, { failOn: 'none' })
    .rotate()
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(outPath);
  console.log(`OK ${entry.file} (metadata stripped)`);
}

function filterList() {
  const argv = process.argv.slice(2);
  const tests = [
    { flag: '--onboarding', pred: (f) => f.startsWith('onboarding-') },
    { flag: '--shell', pred: (f) => ['hero-home.jpg', 'cta-banner.jpg', 'app-brand.jpg'].includes(f) },
    { flag: '--blog', pred: (f) => f.startsWith('blog-') },
    { flag: '--products', pred: (f) => f.startsWith('product-') },
    { flag: '--services', pred: (f) => f.startsWith('service-') },
  ];
  const active = tests.filter((t) => argv.includes(t.flag));
  if (active.length === 0) return IMAGES;
  return IMAGES.filter((e) => active.some((t) => t.pred(e.file)));
}

async function main() {
  if (!fs.existsSync(destFolder)) {
    fs.mkdirSync(destFolder, { recursive: true });
  }
  const list = filterList();
  for (const img of list) {
    try {
      await processOne(img);
    } catch (e) {
      console.error(`FAIL ${img.file}:`, e.message);
      process.exitCode = 1;
    }
  }
}

main();
