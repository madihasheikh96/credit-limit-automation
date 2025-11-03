import { test, expect } from '@playwright/test';

test.use({ storageState: 'auth.json' });

test('Click Add New Company button and verify modal opens', async ({ page }) => {
  console.log('🔗 Navigating to Credit Limit app...');
  await page.goto('https://admin.shopify.com/store/extend-commercemadtest/apps/credit-limit-uat', { timeout: 90000 });

  // Wait for the main iframe that contains your app
  const appFrameLocator = page.frameLocator('iframe[name="app-iframe"]');
  await appFrameLocator.locator("button[aria-label='Add New Company']").waitFor({ state: 'visible', timeout: 60000 });

  console.log('🟢 Add New Company button found! Clicking...');
  await appFrameLocator.locator("button[aria-label='Add New Company']").click();

  // Verify modal opens
  await expect(appFrameLocator.locator("text=Add New Company")).toBeVisible({ timeout: 10000 });
  console.log('✅ Add New Company modal verified successfully!');
});
