const { test, expect } = require('@playwright/test');

test.use({ storageState: 'auth.json' });

test('Verify company credit limit is 5000', async ({ page }) => {
  console.log('🔐 Using saved Shopify session...');
  await page.goto('https://admin.shopify.com/store/extend-commercemadtest/apps/credit-limit-uat');
  await page.waitForEvent('domcontentloaded')

  // Wait for the credit table to load
  await page.waitForSelector('table');

  // Locate the credit cell
  const creditElement = page.locator('xpath=//table//tr[1]//td[1]//p');
  await expect(creditElement).toBeVisible({ timeout: 10000 });

  // Extract and validate the value
  const creditText = await creditElement.innerText();
  console.log('Found Credit Value:', creditText);
  expect(creditText.replace(/[^\d]/g, '')).toContain('5000]');

  console.log('✅ Company credit limit verified successfully!');
});