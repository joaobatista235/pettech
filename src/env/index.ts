import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  ENV: z.enum(['development', 'production', 'test']).default('development'),
  PGUSER: z.string(),
  PGHOST: z.string(),
  PGDATABASE: z.string(),
  PGPASSWORD: z.string(),
  PGPORT: z.coerce.number(),
  JWT_SECRET: z.string(),
})

const _env = envSchema.safeParse(process.env)

if (_env.success === false) {
  console.error('❌ Invalid environment variables:', _env.error.format())
  throw new Error('Invalid environment variables.')
}

export const env = envSchema.parse(process.env)
