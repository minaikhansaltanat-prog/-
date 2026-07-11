import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';

const CHROME_CANDIDATES = ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'];
const executablePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
const OUT_DIR = path.join(process.cwd(), 'temporary screenshots');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const url = process.argv[2] || 'http://localhost:3000';
const prefix = process.argv[3] || 'qa';
const isDesktop = process.argv[4] === 'desktop';
const viewport = isDesktop ? { width: 1440, height: 900 } : { width: 390, height: 844, isMobile: true, deviceScaleFactor: 2 };

const browser = await puppeteer.launch({ executablePath });
const page = await browser.newPage();
await page.setViewport(viewport);
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
await new Promise((r) => setTimeout(r, 400));

const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
const step = viewport.height;
let shot = 0;
for (let y = 0; y < totalHeight; y += step) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await new Promise((r) => setTimeout(r, 350));
  shot += 1;
  await page.screenshot({ path: path.join(OUT_DIR, `${prefix}-scroll-${String(shot).padStart(2, '0')}.png`) });
}

const overflow = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
console.log('Overflow check:', overflow, overflow.scrollWidth > overflow.clientWidth ? 'HAS OVERFLOW' : 'OK');
console.log('Total shots:', shot);

await browser.close();
