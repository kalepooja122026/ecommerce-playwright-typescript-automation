
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  /* Run tests in sequence */
  fullyParallel: false,

  /* Fail the build on CI if test.only is present */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Workers */
  workers: process.env.CI ? 1 : undefined,

  /* HTML Report */
  reporter: 'html',

  /* Common settings */
  use: {

    /* Video Recording */
    video: 'on',

    /* Screenshot */
    screenshot: 'only-on-failure',

    /* Trace Recording */
    trace: 'retain-on-failure',
  },

  /* Browser Configuration */
  projects: [
    {
      name: 'chromium',

      use: {
        ...devices['Desktop Chrome'],

        headless: false,

        launchOptions: {
          slowMo: 2000,
        },
      },
    },
  ],
});
