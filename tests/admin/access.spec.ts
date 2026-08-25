import { test, expect } from '../fixtures';
import { AdminDashboardPage } from '../../pages/AdminDashboardPage';

test.describe('Admin Access Rights', () => {
  let dashboard: AdminDashboardPage;

  test.beforeEach(async ({ page }) => {
    // Navigate to the admin dashboard before each test
    dashboard = new AdminDashboardPage(page);
    await dashboard.goto();
  });

  test('Admin should have access to restricted modules', async () => {
    // Use the POM to verify access
    await dashboard.verifyAdminAccess();

    // Verify navigation to an admin-only module
    await dashboard.navigateToMenu('Settings');
    
    // Check if URL reflects successful navigation
    // await expect(dashboard.page).toHaveURL(/.*settings.*/);
  });
});
