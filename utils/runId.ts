function pad(value: number) {
  return String(value).padStart(2, '0');
}

export function getRunId() {
  const existing = process.env.TEST_RUN_ID?.trim();
  if (existing) return existing;

  const now = new Date();
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
}
