import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const screenshotDir = path.join(__dirname, 'temporary screenshots');

if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

// node screenshot.mjs <url> [label] [desktop|mobile] [full]
const url   = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] ? `-${process.argv[3]}` : '';
const device = (process.argv[4] || 'desktop').toLowerCase();
const fullPage = (process.argv[5] || '').toLowerCase() === 'full';

const viewports = {
  desktop: { width: 1440, height: 900,  deviceScaleFactor: 2 },
  mobile:  { width: 390,  height: 844,  deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

let n = 1;
while (fs.existsSync(path.join(screenshotDir, `screenshot-${n}${label}.png`))) n++;
const outPath = path.join(screenshotDir, `screenshot-${n}${label}.png`);

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport(viewports[device] || viewports.desktop);
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
await new Promise(r => setTimeout(r, 1200)); // let animations settle

if (fullPage) {
  // trigger scroll-reveal animations before capturing the whole page
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 220));
    }
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 600));
}

// report horizontal overflow — the main mobile failure mode
const overflow = await page.evaluate(() =>
  document.documentElement.scrollWidth - document.documentElement.clientWidth);

await page.screenshot({ path: outPath, fullPage });
await browser.close();

console.log(`Saved: ${outPath}${overflow > 0 ? `  ⚠ horizontale overflow: ${overflow}px` : ''}`);
