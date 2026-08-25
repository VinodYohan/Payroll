import { test, expect } from '../fixtures';

test.describe('Payroll & Time - Time Cards', () => {
  test('Admin should be able to access the Time Cards module', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/payroll/time-cards');
    await page.waitForLoadState('networkidle');
    
    // Verify the page loaded by checking the URL or a key element
    await expect(page).toHaveURL(/.*payroll\/time-cards.*/);
  });
});
