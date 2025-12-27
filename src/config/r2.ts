import { S3Client } from '@aws-sdk/client-s3';
import { env } from './env.js';

export const r2 = new S3Client({
  region: 'auto',
  endpoint: env.CLOUDFLARE_ENDPOINT,
  credentials: {
    accessKeyId: env.CLOUDFLARE_KEY,
    secretAccessKey: env.CLOUDFLARE_SECRET,
  },
});
