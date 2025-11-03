import { test, expect } from '@playwright/test';

test.use({ storageState: 'auth.json' });

test('Click "Add New Company" button in Credit Limit app', async ({ page }) => {
  // Step 1: Go to the Credit Limit app dashboard
  await page.goto('https://admin.shopify.com/store/extend-commercemadtest/apps/credit-limit-uat', {
    timeout: 90000,
  });

  // Step 2: Wait for the embedded Shopify app iframe
  const appFrame = page.frameLocator('iframe[name="app-iframe"]');
  await appFrame.locator('button[aria-label="Add New Company"]').waitFor({ timeout: 60000 });

  // Step 3: Click on the Add New Company button
  await appFrame.locator('button[aria-label="Add New Company"]').click();

  // Step 4: Verify that the modal or form appears after clicking
  await expect(appFrame.locator('text=Add New Company')).toBeVisible();
});