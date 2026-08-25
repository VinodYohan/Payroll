import { test, expect } from '../fixtures';

test.describe('Configuration Modules', () => {

  test('Admin should be able to access Products & Rates', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/payroll/rates');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*payroll\/rates.*/);
  });

  test('Admin should be able to access Departments & Positions', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/payroll/departments');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*payroll\/departments.*/);
  });

});
