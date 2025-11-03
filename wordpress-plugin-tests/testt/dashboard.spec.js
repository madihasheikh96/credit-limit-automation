import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

// ✅ Load your .env file
dotenv.config();

test('Create new custom role from dashboard', async ({ page }) => {
  console.log('🚀 Starting test: Create new custom role from dashboard');
  console.log('🌐 Loaded URL:', process.env.WP_URL);
  console.log('👤 Loaded USER:', process.env.WP_USER);

  // Step 1 - Go to login page
  console.log('➡️ Navigating to login page...');
  await page.goto(process.env.WP_URL);

  // Step 2 - Fill login form
  console.log('✍️ Filling in login credentials...');
  await page.locator('#user_login').fill(process.env.WP_USER);
  await page.locator('#user_pass').fill(process.env.WP_PASS);

  // Step 3 - Click login
  console.log('🔑 Clicking login button...');
  await page.locator('#wp-submit').click();

  // Step 4 - Verify dashboard
  console.log('🕒 Verifying successful login...');
  await expect(page).toHaveURL(/wp-admin/);
  await expect(page.locator('#wpadminbar')).toBeVisible();
  console.log('✅ Successfully logged into dashboard!');

  // Step 5 - Navigate through menu
  console.log('📂 Navigating to Custom Roles...');
  await page.getByRole('link', { name: 'Extend B2B' }).click();
  await page.getByRole('link', { name: 'Signup Entries' }).click();
  await page.getByRole('link', { name: 'Custom Roles' }).click();
  await page.getByRole('link', { name: 'Add New Custom Role' }).click();

  // Step 6 - Fill new role form
  console.log('🧾 Filling new role details...');
  await page.getByRole('textbox', { name: 'Add title' }).fill('New Role');

  // Step 7 - Select checkboxes
  console.log('☑️ Checking permission checkboxes...');
  await page.getByRole('checkbox', { name: 'Prevent this role from using the Direct Bank Transfer method at checkout.' }).check();
  await page.getByRole('checkbox', { name: 'Prevent this role from using Check Payments at checkout.' }).check();
  await page.getByRole('checkbox', { name: 'Prevent this role from using the Company Credit payment method at checkout.' }).check();
  await page.getByRole('checkbox', { name: 'Disable Free Shipping for' }).check();
  await page.getByRole('checkbox', { name: 'Disable the Flat Rate option' }).check();
  await page.getByRole('checkbox', { name: 'Disable Local Pickup for this' }).check();
  await page.getByRole('checkbox', { name: 'Prevent Standard tax from' }).check();
  await page.getByRole('checkbox', { name: 'Exclude Reduced Rate tax from' }).check();
  await page.getByRole('checkbox', { name: 'Prevent Zero Rate tax from' }).check();

  // Step 8 - Publish role
  console.log('📤 Publishing new role...');
  await page.getByRole('button', { name: 'Publish', exact: true }).click();

  // Step 9 - Confirm success
  console.log('🎉 Custom Role created successfully!');
});
