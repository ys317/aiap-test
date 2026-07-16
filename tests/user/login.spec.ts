import { test } from '../../fixtures';
import users from '../../data/users.json';
import { expectChatInputReady, expectLoginWorkspace } from '../../utils/assertions';
import { loginAndWaitForWorkspace } from '../../utils/actions';
import { logFailureSummary, logPageState, logStep } from '../../utils/testLogger';

test('登录成功 @smoke', async ({ loginPage, page, chatPage }) => {
  try {
    await logStep('打开登录页并完成登录');
    await loginAndWaitForWorkspace(page, loginPage, users.admin.username, users.admin.password);
    await logPageState(page, '登录提交后');

    await logStep('校验登录成功后的主页面');
    await expectLoginWorkspace(page);
    await expectChatInputReady(chatPage.chatInput);
  } catch (error) {
    await logFailureSummary(page, '登录成功 @smoke', error);
    throw error;
  }
});
