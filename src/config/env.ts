import { z } from 'zod'

const EnvSchema = z.object({
  VITE_API_BASE_URL: z
    .url()
    .default('http://localhost:8000/api'),
  VITE_BYPASS_AUTH: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
})

export type Env = z.infer<typeof EnvSchema>

function normalizeEnvValue(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined
  }
  const trimmed = value.trim()
  return trimmed !== '' ? trimmed : undefined
}

const rawEnv = {
  VITE_API_BASE_URL: normalizeEnvValue(import.meta.env.VITE_API_BASE_URL),
  VITE_BYPASS_AUTH: normalizeEnvValue(import.meta.env.VITE_BYPASS_AUTH),
}

export const env: Env = EnvSchema.parse(rawEnv)
