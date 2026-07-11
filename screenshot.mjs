import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(ROOT, 'temporary screenshots');

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';
const viewportArg = process.argv[4] || 'mobile'; // mobile | desktop | both

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

function nextIndex() {
  const files = fs.readdirSync(OUT_DIR).filter((f) => /^screenshot-(\d+)/.test(f));
  const nums = files.map((f) => parseInt(f.match(/^screenshot-(\d+)/)[1], 10));
  return nums.length ? Math.max(...nums) + 1 : 1;
}

const viewports = {
  mobile: { width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 },
  desktop: { width: 1440, height: 900, isMobile: false, deviceScaleFactor: 1 },
};

const targets = viewportArg === 'both' ? ['mobile', 'desktop'] : [viewportArg];

import fsSync from 'node:fs';
const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const executablePath = CHROME_CANDIDATES.find((p) => fsSync.existsSync(p));

const browser = await puppeteer.launch(executablePath ? { executablePath } : {});
try {
  const page = await browser.newPage();
  for (const t of targets) {
    await page.setViewport(viewports[t]);
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
    const idx = nextIndex();
    const suffix = [label, targets.length > 1 ? t : null].filter(Boolean).join('-');
    const fileName = `screenshot-${idx}${suffix ? '-' + suffix : ''}.png`;
    const filePath = path.join(OUT_DIR, fileName);
    await page.screenshot({ path: filePath, fullPage: true });
    console.log('Saved', filePath);
  }
} finally {
  await browser.close();
}
