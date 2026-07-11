import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'Photo');
const OUT = path.join(ROOT, 'assets', 'img');

const files = fs.readdirSync(SRC).filter((f) => /\.jpe?g$/i.test(f)).sort();

const sizes = [
  { suffix: 'xl', width: 1920 },
  { suffix: 'lg', width: 1200 },
  { suffix: 'md', width: 800 },
  { suffix: 'sm', width: 480 },
];

let i = 0;
for (const file of files) {
  i += 1;
  const name = `yard-${String(i).padStart(2, '0')}`;
  const srcPath = path.join(SRC, file);
  for (const s of sizes) {
    const outPath = path.join(OUT, `${name}-${s.suffix}.webp`);
    await sharp(srcPath)
      .resize({ width: s.width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(outPath);
  }
  console.log(`Converted ${file} -> ${name}-*.webp`);
}
console.log(`Done. ${files.length} source photos -> ${files.length * sizes.length} webp files.`);
