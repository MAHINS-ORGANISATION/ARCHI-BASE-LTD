/**
 * Re-encodes every JPEG/PNG under assets/images so embedded privacy-sensitive metadata is removed.
 * Pipeline: Sharp decode → rotate (honor EXIF orientation once) → encode without keepMetadata().
 * Per Sharp defaults: JPEG output has no EXIF/IPTC/XMP/ICC; PNG has no ICC profile or embedded EXIF.
 * (PNG may still report physical pixel density via standard image properties — not camera/GPS data.)
 *
 * Run: npm run assets:strip-metadata
 * Also runs automatically after: npm run assets:images
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..', 'assets', 'images');

async function walk(dir) {
  const entries = await fs.promises.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    if (e.name === '.DS_Store') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function stripOne(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) return;

  const buf = await fs.promises.readFile(filePath);
  const tmp = `${filePath}.strip-tmp`;

  const pipeline = sharp(buf, { failOn: 'none' }).rotate();

  if (ext === '.jpg' || ext === '.jpeg') {
    await pipeline.jpeg({ quality: 90, mozjpeg: true }).toFile(tmp);
  } else {
    await pipeline.png({ compressionLevel: 9, effort: 10 }).toFile(tmp);
  }

  await fs.promises.unlink(filePath);
  await fs.promises.rename(tmp, filePath);
}

async function main() {
  if (!fs.existsSync(ROOT)) {
    console.error('No assets/images folder');
    process.exit(1);
  }
  const files = await walk(ROOT);
  const targets = files.filter((f) => /\.(jpe?g|png)$/i.test(f));
  for (const f of targets) {
    try {
      await stripOne(f);
      console.log('OK', path.relative(path.join(__dirname, '..'), f));
    } catch (e) {
      console.error('FAIL', f, e.message);
      process.exitCode = 1;
    }
  }
}

main();
