// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  retries: 1,
  workers:3,

  timeout: 40 * 1000,

  expect: {
    timeout: 40 * 1000,
  },

 // reporter: 'html',

    reporter: [
  ['line'],
  ['allure-playwright']
],


  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        ignoreHTTPSErrors:true,
        permissions: ['geolocation'],
        trace: 'on',
        viewport: {width:720,height:720}
      },
    },


     {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        ignoreHTTPSErrors:true,
        permissions: ['geolocation'],
        trace: 'on',
       // viewport: {width:720,height:720}
      },
    },
  ],
});