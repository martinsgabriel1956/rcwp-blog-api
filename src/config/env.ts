import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  API_PORT: z.coerce.number().default(3333),
  WEB_URL: z.string(),
  JWT_SECRET: z.string(),
  CLOUDFLARE_KEY: z.string(),
  CLOUDFLARE_SECRET: z.string(),
  CLOUDFLARE_ENDPOINT: z.string(),
  BUCKET: z.string(),
  RESEND_SECRET_KEY: z.string(),
  REDIS_REST_URL: z.string(),
  REDIS_REST_TOKEN: z.string(),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error("Invalid environment variables", z.treeifyError(_env.error));
  throw new Error("Invalid environment variables");
}

export const env = _env.data;
