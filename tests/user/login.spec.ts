import { test, expect } from '../../fixtures';
import users from '../../data/users.json';

// @smoke 标记的用例属于冒烟集，通过 npm run test:smoke 执行
test('登录成功 @smoke', async ({ loginPage, page }) => {
  await loginPage.goto();
  await loginPage.login(users.admin.username, users.admin.password);

  // TODO: 按实际登录后的页面调整断言
  await expect(page).toHaveURL('/');
});
