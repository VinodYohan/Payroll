import { test as base, expect } from '@playwright/test';

// We extend the base test object to automatically apply our "trick" to EVERY test
export const test = base.extend({
  page: async ({ page }, use) => {
    
    // Set up global network monitoring for every test
    page.on('response', response => {
      // Check if it's an API call and if it failed (status 400 or above)
      if (response.url().includes('/api/') && response.status() >= 400) {
        console.error(`❌ GLOBAL API CHECK FAILED: ${response.request().method()} ${response.url()} returned ${response.status()}`);
        
        // Uncomment the line below if you want the entire test suite to immediately STOP and fail when an API fails:
        expect(response.ok(), `API Endpoint ${response.url()} failed with status ${response.status()}`).toBeTruthy();
      }
    });

    // Pass the modified page object to the tests
    await use(page);
  }
});

export { expect };
