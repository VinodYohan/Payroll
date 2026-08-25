import { test, expect } from '../fixtures';

test.describe('System Administration - Access Management', () => {
  test('Admin should be able to access the Access Management module', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/admin/access-management');
    await page.waitForLoadState('networkidle');
    
    // Verify the page loaded by checking the URL or a key element
    await expect(page).toHaveURL(/.*admin\/access-management.*/);
  });
});
