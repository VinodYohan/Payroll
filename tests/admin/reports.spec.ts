import { test, expect } from '../fixtures';

test.describe('Admin Reports Workflow', () => {

  test('Admin should be able to access Monthly Summary', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/payroll/summary');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*payroll\/summary.*/);
  });

  test('Admin should be able to access Pay Slips', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/payroll/slips');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*payroll\/slips.*/);
  });

  test('Admin should be able to access Detail Sheets', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/payroll/detail-sheets');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*payroll\/detail-sheets.*/);
  });

});
