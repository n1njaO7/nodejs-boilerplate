import 'dotenv/config';
import { z } from 'zod';

import envDefaults from './default.js';

// Environment schema
const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default(envDefaults.NODE_ENV),

  PORT: z.coerce.number().int().min(1).max(65535).default(envDefaults.PORT),

  MONGODB_URI: z
    .string()
    .min(1, 'MONGODB_URI is required')
    .refine(
      (value) =>
        value.startsWith('mongodb://') || value.startsWith('mongodb+srv://'),
      'Invalid MongoDB connection string',
    ),

  JWT_ACCESS_SECRET: z
    .string()
    .min(32, 'JWT_ACCESS_SECRET must be at least 32 characters'),

  JWT_REFRESH_SECRET: z
    .string()
    .min(32, 'JWT_REFRESH_SECRET must be at least 32 characters'),

  CLIENT_URL: z.string().url().default('http://localhost:5173'),
});

// Validate environment variables
const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error('Invalid environment configuration:');

  for (const issue of result.error.issues) {
    console.error(`${issue.path.join('.')}: ${issue.message}`);
  }

  process.exit(1);
}

// Export validated configuration
export const env = result.data;

// Export environment type
export type Env = z.infer<typeof envSchema>;
