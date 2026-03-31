/**
 * Fetches unique images for offline use. Unsplash IDs are verified (HTTP 200);
 * Picsum seeds fill remaining slots — each seed maps to one stable, distinct photo.
 * Sharp re-encodes JPEG and strips all metadata (EXIF/IPTC).
 *
 * Run: npm run assets:images
 */
const fs = require('fs');
const https = require('https');
const http = require('http');
const sharp = require('sharp');
const path = require('path');

/** 29 entries: 20 Unsplash (unique IDs) + 9 Picsum (unique seeds) — no duplicate sources. */
const IMAGES = [
  // Onboarding (3) — Unsplash
  { file: 'onboarding-1.jpg', unsplash: '1518770660439-4636190af475' },
  { file: 'onboarding-2.jpg', unsplash: '1551288049-bebda4e38f71' },
  { file: 'onboarding-3.jpg', unsplash: '1451187580459-43490279c0fa' },
  // Shell / marketing (4) — Unsplash
  { file: 'drawer-bg.jpg', unsplash: '1550751827-4bd374c3f58b' },
  { file: 'hero-home.jpg', unsplash: '1504384308090-c894fdcc538d' },
  { file: 'cta-banner.jpg', unsplash: '1558494949-ef010cbdcc31' },
  { file: 'app-brand.jpg', unsplash: '1519389950473-47ba0277781c' },
  // Blog (4): 3 Unsplash + 1 Picsum (Unsplash ID for blog-4 often 404s)
  { file: 'blog-1.jpg', unsplash: '1498050108023-c5249f4df085' },
  { file: 'blog-2.jpg', unsplash: '1461749280684-dccba630e2f6' },
  { file: 'blog-3.jpg', unsplash: '1522071820081-009f0129c71c' },
  { file: 'blog-4.jpg', picsum: 'archibase-blog-4-v1' },
  // Products: 7 Unsplash + 3 Picsum
  { file: 'product-p01.jpg', picsum: 'archibase-prod-p01' },
  { file: 'product-p02.jpg', picsum: 'archibase-prod-p02' },
  { file: 'product-p03.jpg', unsplash: '1563986768609-322da13575f3' },
  { file: 'product-p04.jpg', unsplash: '1551434678-e076c223a692' },
  { file: 'product-p05.jpg', picsum: 'archibase-prod-p05' },
  { file: 'product-p06.jpg', unsplash: '1526374965328-7f61d4dc18c5' },
  { file: 'product-p07.jpg', unsplash: '1485827404703-89b55fcc595e' },
  { file: 'product-p08.jpg', unsplash: '1488590528505-98d2b5aba04b' },
  { file: 'product-p09.jpg', unsplash: '1516321318423-f06f85e504b3' },
  { file: 'product-p10.jpg', unsplash: '1531482615713-2afd69097998' },
  // Services: 3 Unsplash + 5 Picsum
  { file: 'service-s01.jpg', picsum: 'archibase-srv-s01' },
  { file: 'service-s02.jpg', picsum: 'archibase-srv-s02' },
  { file: 'service-s03.jpg', picsum: 'archibase-srv-s03' },
  { file: 'service-s04.jpg', unsplash: '1611162617474-5b21e879e113' },
  { file: 'service-s05.jpg', picsum: 'archibase-srv-s05' },
  { file: 'service-s06.jpg', picsum: 'archibase-srv-s06' },
  { file: 'service-s07.jpg', unsplash: '1618005182384-a83a8bd57fbe' },
  { file: 'service-s08.jpg', unsplash: '1556761175-5973dc0f32e7' },
];

const destFolder = path.join(__dirname, 'assets', 'images', 'app');

function unsplashUrl(id) {
  return `https://images.unsplash.com/photo-${id}?w=1600&q=85&auto=format&fit=max`;
}

function picsumUrl(seed) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/1600/1000`;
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
  const url = entry.unsplash ? unsplashUrl(entry.unsplash) : picsumUrl(entry.picsum);
  const buffer = await downloadBuffer(url);
  const outPath = path.join(destFolder, entry.file);
  await sharp(buffer).jpeg({ quality: 88, mozjpeg: true }).toFile(outPath);
  console.log(`OK ${entry.file} (metadata stripped)`);
}

async function main() {
  if (!fs.existsSync(destFolder)) {
    fs.mkdirSync(destFolder, { recursive: true });
  }
  for (const img of IMAGES) {
    try {
      await processOne(img);
    } catch (e) {
      console.error(`FAIL ${img.file}:`, e.message);
      process.exitCode = 1;
    }
  }
}

main();
