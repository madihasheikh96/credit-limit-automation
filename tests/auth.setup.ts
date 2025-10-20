import { test as setup } from '@playwright/test';

const authFile = 'auth.json';
const STORE_URL = 'https://extend-commercemadtest.myshopify.com'

setup('Login to Shopify Admin and save session', async ({ page }) => {
  console.log('🌐 Opening Shopify Admin login page...');
  await page.goto(`${STORE_URL}/admin`, { timeout: 1000000 });

  console.log('🔑 Please log in manually with your Google account...');
  
  // Wait for login to complete — up to 3 minutes
  await page.waitForURL('**/admin**', { timeout: 180000 });

  console.log('✅ Login successful, saving session...');
  await page.context().storageState({ path: authFile });  
  
  console.log('🎉 Session saved to auth.json. You can close the browser now.');
});