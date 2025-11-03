import { test as setup, chromium } from '@playwright/test';
import path from 'path';

const authFile = path.resolve(__dirname, '../auth.json');
const STORE_URL = 'https://admin.shopify.com/store/extend-commercemadtest'; // ✅ base admin URL

setup('Login to Shopify Admin and save session', async () => {
  console.log('🌐 Launching Chrome...');
  const browser = await chromium.launch({
    headless: false,
    channel: 'chrome',
    slowMo: 100,
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('🌐 Opening Shopify Admin login page...');
  await page.goto(`${STORE_URL}/admin`, { timeout: 120000 });

  console.log('🔑 Please log in manually (Google/Shopify login)...');
  await page.waitForURL('**/admin**', { timeout: 180000 });

  console.log('✅ Login successful, saving session...');
  await context.storageState({ path: authFile });
  console.log('🎉 Session saved to auth.json.');

  console.log('⏸️ Paused — confirm you are on the dashboard.');
  await page.pause();
});
