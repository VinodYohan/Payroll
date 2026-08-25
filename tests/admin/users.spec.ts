import { test, expect } from '../fixtures';

test.describe('System Administration - Users', () => {
  test('Admin should be able to access the Users module', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/admin/users');
    await page.waitForLoadState('networkidle');
    
    // Verify the page loaded by checking the URL or a key element
    await expect(page).toHaveURL(/.*admin\/users.*/);
  });
});
