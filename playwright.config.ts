import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // Set to false to prevent auth conflicts during debugging
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  // reporter: 'html',
  reporter: [['html', { outputFolder: 'test-results/html-report' }], ['list']],
  timeout: 2000000,


  use: {
    baseURL: 'https://demo-staging.ingestro.com/',
    actionTimeout: 10000,
    navigationTimeout: 30000,
        
    /* Basic Auth Credentials */
    httpCredentials: {
      username: 'nuvo-staging',
      password: 'q7!XiQz&dRt9h!hR',
    },

    /* Debugging & Stability Settings */
    trace: 'on',               // Captures a trace for EVERY run so we can see the Shadow DOM
    screenshot: 'on',          // Take screenshots of every step
    video: 'on-first-retry',   // Record video to see if the modal actually pops up
    
    launchOptions: {
      slowMo: 500,             // 0.5s delay between actions. CRITICAL for Shadow DOM hydration.
    },

    /* Mimic a real desktop browser to bypass bot detection */
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  },

  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 }, // Standard desktop size
      },
    },
    // Commenting out others to focus on fixing Chromium first
    /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    */
  ],
  
});