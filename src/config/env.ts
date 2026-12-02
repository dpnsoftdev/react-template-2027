import { z } from 'zod'

const EnvSchema = z.object({
  VITE_API_BASE_URL: z
    .url()
    .default('http://localhost:8000/api'),
})

export type Env = z.infer<typeof EnvSchema>

const rawEnv = {
  VITE_API_BASE_URL:
    import.meta.env.VITE_API_BASE_URL && import.meta.env.VITE_API_BASE_URL.trim() !== ''
      ? import.meta.env.VITE_API_BASE_URL
      : undefined,
}

export const env: Env = EnvSchema.parse(rawEnv)
