# aiap-qa-platform

AIAP 平台 UI 自动化测试项目，基于 [Playwright](https://playwright.dev/) + TypeScript，采用 Page Object 模式。

## 项目概览

本仓库用于建设 AIAP 自动化测试体系，目标是沉淀一套可扩展、可维护、可复用的 UI 自动化框架。当前已覆盖登录、AI 对话、AI 创作等核心业务的自动化验证。

## 当前能力

- 统一的目录结构
- 基础 Page Object Model
- 自定义 fixture 注入
- 环境变量驱动的测试环境配置
- HTML 报告、Trace、失败截图与失败视频
- 登录、AI 对话、AI 创作等核心场景已打通

## 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 安装浏览器（首次需要）
npx playwright install

# 3. 运行全部测试
npm test

# 4. 查看测试报告
npm run report
```

## 目录结构

```
aiap-qa-platform/
├── pages/                 # Page Object，每个页面一个类
├── tests/                 # 测试用例，按业务模块分目录
├── fixtures/              # 自定义 fixture，向用例注入 Page Object
├── data/                  # 测试数据（账号、参数等）
├── utils/                 # 公共工具函数
├── docs/                  # 项目文档
├── 阶段一交付物/         # 第一阶段交付产物
├── 阶段二交付物/         # 第二阶段交付产物
├── playwright.config.ts   # Playwright 配置
└── package.json
```

说明：测试报告由 Playwright 自动生成到 `playwright-report/`，不需要手动维护报告目录。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm test` | 运行全部测试（chromium / firefox / webkit） |
| `npm run test:smoke` | 只跑冒烟用例（标题含 `@smoke` 的用例） |
| `npm run test:chromium` | 只在 Chromium 上运行，日常开发用 |
| `npm run test:ui` | UI 模式，调试用例首选 |
| `npm run test:headed` | 有头模式运行，可看到浏览器操作 |
| `npm run codegen` | 录制生成用例代码，辅助定位元素 |
| `npm run report` | 打开最近一次的 HTML 报告 |

运行单个文件：`npx playwright test tests/user/login.spec.ts`

## 环境配置

被测环境地址通过环境变量 `BASE_URL` 指定，默认值为测试环境地址 `https://test-aiap.leapfastai.com`。如需切换环境，可覆盖：

```bash
BASE_URL=https://test.example.com npm test
```

## 如何写一条新用例

1. 阅读 `docs/testing-guide.md`
2. 如果涉及新页面，先在 `pages/` 下创建 Page Object（继承 `BasePage`），并在 `fixtures/index.ts` 中注册
3. 在 `tests/` 对应模块目录下创建 `xxx.spec.ts`，从 `fixtures` 导入 `test` / `expect`
4. 测试数据放 `data/`，不要硬编码在用例里
5. 本地跑通后执行 `npm run test:chromium`

可参考现成示例：`tests/user/login.spec.ts`
