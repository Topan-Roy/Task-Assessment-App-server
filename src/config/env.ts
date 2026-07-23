import dotenv from 'dotenv';
import { z } from 'zod';

// Load .env file before anything else
dotenv.config();

/**
 * Zod schema for environment variables.
 * Any missing or malformed variable will throw at startup — failing fast
 * rather than at runtime when the variable is first used.
 */
const envSchema = z.object({
  // Server
  PORT: z
    .string()
    .default('5000')
    .transform((val) => parseInt(val, 10)),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

  // MongoDB
  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),

  // JWT — optional now, required later when auth is enabled
  JWT_SECRET: z.string().default('change_me_in_production'),
  JWT_EXPIRES_IN: z.string().default('7d'),
});

// Parse and validate
const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌  Invalid environment variables:\n', parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;
export type Env = typeof env;
