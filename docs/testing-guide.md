# 测试编写规范

## 目录约定

- 测试用例按业务模块放在 `tests/` 下的子目录（如 `tests/user/`、`tests/project/`）
- 每个页面对应一个 Page Object，放在 `pages/`，继承 `BasePage`
- 测试数据放在 `data/`，不要把账号密码硬编码在用例里
- 公共工具函数放在 `utils/`

## 用例编写

1. **从 fixtures 导入 test/expect**，不要直接从 `@playwright/test` 导入：

   ```ts
   import { test, expect } from '../../fixtures';
   ```

2. **用例只写业务步骤**，页面细节（选择器、等待）都封装在 Page Object 里。用例里出现 `page.locator(...)` 通常说明该封装了。

3. **冒烟用例加 `@smoke` 标记**（写在用例标题里），会被 `npm run test:smoke` 命中：

   ```ts
   test('登录成功 @smoke', async ({ loginPage }) => { ... });
   ```

## 选择器优先级

1. `page.getByRole()` — 首选，贴近用户视角
2. `page.getByTestId()` — 需要开发配合加 `data-testid`
3. `page.getByText()` / `getByLabel()` / `getByPlaceholder()`
4. CSS/XPath — 最后手段，尽量避免

## 断言

- 使用 web-first 断言（`await expect(locator).toBeVisible()`），自带自动等待
- 禁止使用 `page.waitForTimeout()` 固定等待

## 提交前检查

- 本地跑通：`npm test`
- 不提交 `test.only`
- 不提交 `playwright-report/`、`test-results/`（已在 .gitignore 中）
