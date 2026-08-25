import { test, expect } from '@playwright/test';

// Tell Playwright NOT to use the saved Admin login state for this specific test.
// We want to test the login page as a brand new, unauthenticated user!
test.use({ storageState: { cookies: [], origins: [] } });

test('Login to Panda Payroll v2', async ({ page }) => {
  // 1. Navigate to the login page
  await page.goto('https://jayani.edusl.net/panda_payroll_v2');

  // 2. Fill in the email and password fields
  // NOTE: Please replace these placeholder values with real testing credentials
  await page.fill('#email', 'admin@suswebapp.com');
  await page.fill('#password', 'Admin@1234');

  // 3. Click the login button
  await page.click('button[type="submit"]');

  // 4. Wait for the page to finish loading after the login attempt
  await page.waitForLoadState('networkidle');

  // 5. Check if login was successful (Update the URL check if needed)
  // For example, if it redirects to a dashboard:
  // await expect(page).toHaveURL(/.*dashboard.*/);

  // Take a screenshot of the state after the login attempt to see if it worked
  await page.screenshot({ path: 'login_attempt_result.png', fullPage: true });
});
