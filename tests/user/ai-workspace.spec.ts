import { test } from '../../fixtures';
import users from '../../data/users.json';
import { expectLoginWorkspace } from '../../utils/assertions';
import { loginAndWaitForWorkspace } from '../../utils/actions';
import { logFailureSummary, logPageState, logStep } from '../../utils/testLogger';

test('AI 工作台基础可见性 @smoke', async ({ loginPage, page, chatPage, createPage }) => {
  try {
    await logStep('打开登录页并完成登录');
    await loginAndWaitForWorkspace(page, loginPage, users.admin.username, users.admin.password);
    await logPageState(page, '登录提交后');

    await logStep('校验工作台核心区域');
    await expectLoginWorkspace(page);
    await chatPage.chatInput.waitFor({ state: 'visible', timeout: 90000 });
    await createPage.createNav.waitFor({ state: 'visible', timeout: 90000 });
  } catch (error) {
    await logFailureSummary(page, 'AI 工作台基础可见性 @smoke', error);
    throw error;
  }
});
