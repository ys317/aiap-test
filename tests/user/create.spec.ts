import { test } from '../../fixtures';
import users from '../../data/users.json';
import { expectImageGenerationPage, expectLoginWorkspace } from '../../utils/assertions';
import { loginAndWaitForWorkspace } from '../../utils/actions';
import { logFailureSummary, logPageState, logStep } from '../../utils/testLogger';

test('AI 创作入口可见且可进入 @smoke', async ({ loginPage, createPage, page }) => {
  try {
    await logStep('打开登录页并完成登录');
    await loginAndWaitForWorkspace(page, loginPage, users.admin.username, users.admin.password);
    await logPageState(page, '登录提交后');

    await logStep('等待工作台主页面稳定');
    await expectLoginWorkspace(page);

    await logStep('点击 AI 创作入口');
    await createPage.openCreate();
    await expectImageGenerationPage(page);
  } catch (error) {
    await logFailureSummary(page, 'AI 创作入口可见且可进入 @smoke', error);
    throw error;
  }
});
