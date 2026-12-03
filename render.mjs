import { chromium } from '/tmp/pwtest/node_modules/playwright-core/index.mjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const browser = await chromium.launch({
  executablePath: '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--no-sandbox', '--disable-gpu', '--force-device-scale-factor=1'],
});
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto('file://' + path.resolve(__dirname, 'page.html'), { waitUntil: 'load' });
await page.waitForTimeout(400);
await page.screenshot({ path: path.resolve(__dirname, 'entry.png'), clip: { x: 0, y: 0, width: 1024, height: 1024 } });
await browser.close();
console.log('screenshot written');
