const { test, expect } = require('@playwright/test');
require('dotenv').config();

test('Login to WordPress Dashboard', async ({ page }) => {
  await page.goto(process.env.WP_URL);
  await page.locator('#user_login').fill(process.env.WP_USER);
  await page.locator('#user_pass').fill(process.env.WP_PASS);
  await page.locator('#wp-submit').click();

  await expect(page).toHaveURL(/wp-admin/);
});
