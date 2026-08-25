import { test, expect } from '@playwright/test';

test('Check Panda Payroll v2 website', async ({ page }) => {
  // Navigate to the target URL
  await page.goto('https://jayani.edusl.net/panda_payroll_v2');

  // Verify that the URL is correct
  await expect(page).toHaveURL(/.*panda_payroll_v2.*/);

  // Wait for the page to fully load
  await page.waitForLoadState('networkidle');

  // Take a screenshot of the loaded page to visually confirm it works
  await page.screenshot({ path: 'panda_payroll_v2_screenshot.png', fullPage: true });
});
