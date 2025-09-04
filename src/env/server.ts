import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

/**
 * @see https://env.t3.gg/docs/nextjs
 */
export const env = createEnv({
  server: {
    PAYLOAD_SECRET: z.string().min(16),
    DATABASE_URI: z.url().startsWith('postgres://'),

    // S3 storage
    S3_BUCKET: z.string(),
    S3_ENDPOINT: z.string().url(),
    S3_ACCESS_KEY_ID: z.string(),
    S3_SECRET_ACCESS_KEY: z.string(),
    S3_REGION: z.string().optional().default('us-east-1'),
  },

  experimental__runtimeEnv: process.env,
  emptyStringAsUndefined: true,
  skipValidation: !!(process.env.SKIP_ENV_VALIDATION || process.env.CI),
});
