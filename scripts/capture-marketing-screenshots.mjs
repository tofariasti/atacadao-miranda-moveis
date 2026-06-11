import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'docs', 'marketing');

const baseUrl = process.env.SCREENSHOT_URL || `file://${path.join(root, 'site/index.html')}`;
const demoUrl = process.env.DEMO_URL || `file://${path.join(root, 'index.html')}`;

const shots = [
  {
    file: '01-hero-mobile-390.png',
    url: baseUrl,
    viewport: { width: 390, height: 844, deviceScaleFactor: 2 },
    selector: '#inicio',
    padding: 0,
  },
  {
    file: '02-hero-mobile-320.png',
    url: baseUrl,
    viewport: { width: 320, height: 568, deviceScaleFactor: 2 },
    selector: '#inicio',
    padding: 0,
  },
  {
    file: '03-hero-desktop.png',
    url: baseUrl,
    viewport: { width: 1280, height: 800, deviceScaleFactor: 2 },
    selector: '#inicio',
    padding: 0,
  },
  {
    file: '04-departamentos.png',
    url: baseUrl,
    viewport: { width: 1280, height: 800, deviceScaleFactor: 2 },
    selector: '#departamentos',
    padding: 16,
  },
  {
    file: '04b-ofertas.png',
    url: baseUrl,
    viewport: { width: 1280, height: 800, deviceScaleFactor: 2 },
    selector: '#ofertas',
    padding: 16,
  },
  {
    file: '05-televendas.png',
    url: baseUrl,
    viewport: { width: 1280, height: 800, deviceScaleFactor: 2 },
    selector: '#televendas',
    padding: 16,
  },
  {
    file: '06-galeria.png',
    url: baseUrl,
    viewport: { width: 1280, height: 800, deviceScaleFactor: 2 },
    selector: '#galeria',
    padding: 16,
  },
  {
    file: '07-localizacao.png',
    url: baseUrl,
    viewport: { width: 1280, height: 800, deviceScaleFactor: 2 },
    selector: '#localizacao',
    padding: 16,
  },
  {
    file: '08-televendas-mobile.png',
    url: baseUrl,
    viewport: { width: 390, height: 844, deviceScaleFactor: 2 },
    selector: '#televendas',
    padding: 0,
  },
  {
    file: '09-tablet-768.png',
    url: baseUrl,
    viewport: { width: 768, height: 1024, deviceScaleFactor: 2 },
    fullPage: true,
  },
  {
    file: '10-desktop-1440.png',
    url: baseUrl,
    viewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
    fullPage: true,
  },
  {
    file: '11-demo-moldura.png',
    url: demoUrl,
    viewport: { width: 1440, height: 900, deviceScaleFactor: 2 },
    fullPage: false,
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  },
];

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  return candidates.find((p) => p && fs.existsSync(p));
}

async function capture(page, shot) {
  await page.setViewport(shot.viewport);
  await page.goto(shot.url, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 800));

  const dest = path.join(outDir, shot.file);

  if (shot.fullPage) {
    await page.screenshot({ path: dest, fullPage: true });
    return;
  }

  if (shot.clip) {
    await page.screenshot({ path: dest, clip: shot.clip });
    return;
  }

  const el = await page.$(shot.selector);
  if (!el) {
    await page.screenshot({ path: dest, fullPage: false });
    return;
  }

  const box = await el.boundingBox();
  if (!box) {
    await page.screenshot({ path: dest, fullPage: false });
    return;
  }

  const pad = shot.padding || 0;
  await page.screenshot({
    path: dest,
    clip: {
      x: Math.max(0, box.x - pad),
      y: Math.max(0, box.y - pad),
      width: box.width + pad * 2,
      height: Math.min(box.height + pad * 2, shot.viewport.height),
    },
  });
}

async function main() {
  const chrome = findChrome();
  if (!chrome) {
    console.error('Chrome/Chromium não encontrado. Defina CHROME_PATH.');
    process.exit(1);
  }

  fs.mkdirSync(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  for (const shot of shots) {
    try {
      await capture(page, shot);
      console.log(`OK: ${shot.file}`);
    } catch (err) {
      console.warn(`Falha ${shot.file}:`, err.message);
    }
  }

  await browser.close();
  console.log(`Screenshots em ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
