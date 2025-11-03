// playwright.config.js
const { defineConfig } = require('@playwright/test');
require('dotenv').config({ path: './wordpress-plugin-tests/.env' }); // ✅ explicitly load .env from subfolder

module.exports = defineConfig({
  testDir: 'wordpress-plugin-tests/testt',   // ✅ your test folder
  use: {
    headless: false,
    baseURL: process.env.WP_URL,
  },
  reporter: [
    ['list'],                  // show results in terminal
    ['allure-playwright'],     // generate Allure reports
  ],
});
