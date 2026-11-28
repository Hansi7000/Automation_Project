/// <reference types="node" />
import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'fs';


if (existsSync('.env')) process.loadEnvFile('.env');

export default defineConfig({
  testDir: './tests',
  
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
     baseURL: 'https://www.saucedemo.com/',
     screenshot: 'only-on-failure',
     video: { mode: 'on', size: { width: 1280, height: 720 } },
     
     

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  reporter: [['html', { open: 'on-failure' }], ['list'],

],

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    
  ],

  
});