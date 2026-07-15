# aiap-qa-platform

AIAP 平台 UI 自动化测试项目，基于 [Playwright](https://playwright.dev/) + TypeScript，采用 Page Object 模式。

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
├── tests/                 # 测试用例，按业务模块分目录
│   ├── user/              #   用户模块（登录、注册等）
│   └── project/           #   项目模块
├── pages/                 # Page Object，每个页面一个类
│   ├── BasePage.ts        #   基类，封装公共行为
│   ├── LoginPage.ts
│   └── HomePage.ts
├── fixtures/              # 自定义 fixture，向用例注入 Page Object
├── data/                  # 测试数据（账号、参数等）
├── utils/                 # 公共工具函数
├── docs/                  # 项目文档
│   └── testing-guide.md   #   测试编写规范（新人必读）
├── playwright.config.ts   # Playwright 配置
└── package.json
```

说明：测试报告由 Playwright 自动生成到 `playwright-report/`（已 gitignore），不需要手动维护报告目录。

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

被测环境地址通过环境变量 `BASE_URL` 指定，默认 `http://localhost:3000`：

```bash
BASE_URL=https://test.example.com npm test
```

## 如何写一条新用例

1. 阅读 [docs/testing-guide.md](docs/testing-guide.md)
2. 如果涉及新页面，先在 `pages/` 下创建 Page Object（继承 `BasePage`），并在 `fixtures/index.ts` 中注册
3. 在 `tests/` 对应模块目录下创建 `xxx.spec.ts`，从 `fixtures` 导入 `test` / `expect`
4. 测试数据放 `data/`，不要硬编码在用例里
5. 本地跑通后提交：`npm run test:chromium`

可参考现成示例：[tests/user/login.spec.ts](tests/user/login.spec.ts)
