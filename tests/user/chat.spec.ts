import { test } from '../../fixtures';
import users from '../../data/users.json';
import chatData from '../../data/chat.json';
import { expectChatInputReady, expectLoginWorkspace } from '../../utils/assertions';
import { loginAndWaitForWorkspace } from '../../utils/actions';
import { logFailureSummary, logPageState, logStep } from '../../utils/testLogger';

test('AI 对话入口可见且可进入 @smoke', async ({ loginPage, chatPage, page }) => {
  try {
    await logStep('打开登录页并完成登录');
    await loginAndWaitForWorkspace(page, loginPage, users.admin.username, users.admin.password);
    await logPageState(page, '登录提交后');

    await logStep('等待工作台主页面稳定');
    await expectLoginWorkspace(page);
    await expectChatInputReady(chatPage.chatInput);

    await logStep('点击 AI 对话入口');
    await chatPage.openChat();
    await expectLoginWorkspace(page);
    await expectChatInputReady(chatPage.chatInput);

    await logStep('发送一条对话消息');
    await chatPage.sendMessage(chatData.smokePrompt);
  } catch (error) {
    await logFailureSummary(page, 'AI 对话入口可见且可进入 @smoke', error);
    throw error;
  }
});
