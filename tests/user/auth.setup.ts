import { test as setup, expect } from '@playwright/test';
import users from '../../data/users.json';

setup('authenticate', async ({ page }) => {
  await page.goto('/login', { waitUntil: 'domcontentloaded' });
  await page.locator('input[name="email"]').fill(users.admin.username);
  await page.locator('input[name="password"]').fill(users.admin.password);
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/\/c\/new$/);
  await expect(page.context().storageState()).resolves;
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
