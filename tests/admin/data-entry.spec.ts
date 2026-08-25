import { test, expect } from '../fixtures';

test.describe('Admin Data Entry Workflow', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate directly to the employees page
    await page.goto('https://jayani.edusl.net/panda_payroll_v2/payroll/employees');
  });

  test('Admin should be able to add a new employee successfully', async ({ page }) => {
    // 1. Click the 'Add' button to open the new employee form
    await page.getByRole('button', { name: 'Add' }).click();

    // We use getByLabel() with regular expressions (e.g., /Full Name/i) to easily match labels 
    // even if they have required asterisks (*) or special spacing next to them.
    await page.getByLabel(/Full Name/i).fill('Vinod Yohan');
    await page.getByLabel(/NIC/i).fill('200312345678');
    await page.getByLabel(/Email/i).fill('venuravinodyohan2003@gmail.com');
    await page.getByLabel(/Phone/i).first().fill('0712345678');
    
    // For dropdowns, you would use something like: 
    // await page.getByLabel(/Department/i).click();
    // await page.getByRole('option', { name: 'IT' }).click();

    // 3. Submit the form using the exact save button we found
    await page.getByRole('button', { name: 'Save Employee' }).click();

    // IMPORTANT: Wait for the network traffic to finish! 
    // If the test ends immediately here, the API request gets cancelled before we can check its response.
    await page.waitForLoadState('networkidle');

    // 4. Verify the success result (e.g., wait for a success notification or check if the employee is in the table)
    // await expect(page.locator('text=Employee added successfully')).toBeVisible();

    // Take a screenshot of the result
    await page.screenshot({ path: 'add_employee_result.png', fullPage: true });
  });
});
