import fs from 'node:fs';
import path from 'node:path';
import { getRunId } from '../utils/runId';
import type {
  Reporter,
  FullConfig,
  Suite,
  TestCase,
  TestResult,
  FullResult,
} from '@playwright/test/reporter';

function ensureDir(dirPath: string) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function formatStatus(result: TestResult) {
  return result.status === 'passed' ? '通过' : result.status === 'failed' ? '失败' : result.status;
}

function getArtifactPaths(result: TestResult) {
  const attachments = result.attachments || [];
  const screenshot = attachments.find((item) => item.name === 'screenshot' || item.contentType?.startsWith('image/'));
  const video = attachments.find((item) => item.name === 'video' || item.contentType?.startsWith('video/'));
  const trace = attachments.find((item) => item.name === 'trace' || item.path?.endsWith('.zip'));

  return {
    screenshot: screenshot?.path ?? '',
    video: video?.path ?? '',
    trace: trace?.path ?? '',
  };
}

function stringifyError(result: TestResult) {
  return result.error?.message || result.errors?.[0]?.message || '';
}

class SummaryReporter implements Reporter {
  private outputDir = path.resolve(process.cwd(), 'reports');
  private lines: string[] = [];
  private startTime = 0;
  private total = 0;
  private passed = 0;
  private failed = 0;
  private runId = getRunId();

  onBegin(config: FullConfig, suite: Suite) {
    void config;
    void suite;
    this.startTime = Date.now();
    this.lines = [];
    this.total = 0;
    this.passed = 0;
    this.failed = 0;
    ensureDir(this.outputDir);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    this.total += 1;
    if (result.status === 'passed') this.passed += 1;
    if (result.status === 'failed') this.failed += 1;

    const artifacts = getArtifactPaths(result);
    const duration = (result.duration / 1000).toFixed(1);

    this.lines.push(`### ${test.title}`);
    this.lines.push(`- 文件：${test.location.file}:${test.location.line}`);
    this.lines.push(`- 结果：${formatStatus(result)}`);
    this.lines.push(`- 耗时：${duration} 秒`);
    if (result.retry) {
      this.lines.push(`- 重试次数：${result.retry}`);
    }
    if (artifacts.screenshot) this.lines.push(`- 截图：${artifacts.screenshot}`);
    if (artifacts.video) this.lines.push(`- 视频：${artifacts.video}`);
    if (artifacts.trace) this.lines.push(`- Trace：${artifacts.trace}`);
    const errorMessage = stringifyError(result);
    if (errorMessage) this.lines.push(`- 错误：${errorMessage}`);
    this.lines.push('');
  }

  onEnd(result: FullResult) {
    const endTime = Date.now();
    const elapsedSeconds = ((endTime - this.startTime) / 1000).toFixed(1);
    const summaryFile = path.join(this.outputDir, `summary-${this.runId}.md`);

    const header = [
      '# AIAP 自动化测试执行总结报告',
      '',
      `- 执行结果：${result.status}`,
      `- runId：${this.runId}`,
      `- 总用例数：${this.total}`,
      `- 通过：${this.passed}`,
      `- 失败：${this.failed}`,
      `- 总耗时：${elapsedSeconds} 秒`,
      '',
      '## 用例明细',
      '',
    ];

    const content = [...header, ...this.lines, '## 结论', '', this.failed === 0 ? '本次执行全部通过。' : '本次执行存在失败用例，请结合截图、视频和 Trace 继续排查。', ''].join('\n');
    fs.writeFileSync(summaryFile, content, 'utf-8');
    console.log(`总结报告已生成：${summaryFile}`);
  }
}

export default SummaryReporter;
