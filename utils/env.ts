export const DEFAULT_BASE_URL = 'https://test-aiap.leapfastai.com';

export function getBaseURL() {
  return process.env.BASE_URL ?? DEFAULT_BASE_URL;
}
