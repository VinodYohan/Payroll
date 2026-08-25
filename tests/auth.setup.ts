import { test as setup, expect } from '@playwright/test';
import * as path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/admin.json');

setup('authenticate as admin', async ({ page }) => {
  // 1. Go to login page
  await page.goto('https://jayani.edusl.net/panda_payroll_v2');

  // 2. Perform login
  await page.fill('#email', 'admin@suswebapp.com');
  await page.fill('#password', 'Admin@1234');
  await page.click('button[type="submit"]');

  // 3. Wait until the page reaches a state where login is confirmed.
  // Wait for the network to be idle so all session cookies/tokens are stored.
  await page.waitForLoadState('networkidle');

  // Optionally, you can wait for a specific dashboard URL or element to ensure successful login:
  // await expect(page).toHaveURL(/.*dashboard.*/);

  // 4. Save the storage state (cookies + local storage)
  await page.context().storageState({ path: authFile });
});
