import { test, expect } from '../fixtures';

test.describe('Payroll & Time - Attendance Upload', () => {
  test('Admin should be able to access the Attendance Upload module', async ({ page }) => {
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/payroll/attendance-upload');
    await page.waitForLoadState('networkidle');
    
    // Verify the page loaded by checking the URL or a key element
    await expect(page).toHaveURL(/.*payroll\/attendance-upload.*/);
  });
});
