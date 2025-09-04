import { createEnv } from '@t3-oss/env-nextjs';

/**
 * @see https://env.t3.gg/docs/nextjs
 */
export const env = createEnv({
  client: {},
  runtimeEnv: {},
  emptyStringAsUndefined: true,
  skipValidation: !!(process.env.SKIP_ENV_VALIDATION || process.env.CI),
});
