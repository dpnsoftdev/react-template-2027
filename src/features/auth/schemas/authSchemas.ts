import { z } from 'zod'

export const RoleSchema = z.enum(['SystemAdmin', 'Buyer', 'Supplier'])

export const WorkspaceRoleSchema = z.enum(['SystemAdmin', 'Buyer', 'Supplier'])

export const RegisterRoleSchema = z.enum(['Buyer', 'Supplier'])

export const UserSchema = z.object({
  id: z.string(),
  username: z.string(),
  name: z.string(),
  email: z.email(),
  role: RoleSchema,
})

export const AuthTokensSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
  expiresAt: z.number().int().positive(),
})

export const AuthSessionSchema = z.object({
  user: UserSchema,
  tokens: AuthTokensSchema,
})

export const LoginInputSchema = z.object({
  username: z.string().trim().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})

export const InternalLoginInputSchema = z.object({
  userSso: z.string().trim().min(1, 'User SSO is required'),
  password: z.string().min(1, 'Password is required'),
})

export const RequestAccessInputSchema = z.object({
  userSso: z.string().trim().min(1, 'User SSO is required'),
  userRole: z.string().trim().min(1, 'User Role is required'),
  userGroup: z.string().trim().min(1, 'User Group is required'),
  manufacturingSite: z.string().trim().optional(),
})

export const RegisterInputSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required'),
  username: z.string().trim().min(2, 'Username must be at least 2 characters'),
  email: z.email('Please enter a valid work email'),
  role: RegisterRoleSchema,
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const LoginSearchSchema = z.object({
  redirect: z.string().optional().catch(undefined),
})

export type Role = z.infer<typeof RoleSchema>
export type WorkspaceRole = z.infer<typeof WorkspaceRoleSchema>
export type RegisterRole = z.infer<typeof RegisterRoleSchema>
export type User = z.infer<typeof UserSchema>
export type AuthTokens = z.infer<typeof AuthTokensSchema>
export type AuthSession = z.infer<typeof AuthSessionSchema>
export type LoginInput = z.infer<typeof LoginInputSchema>
export type InternalLoginInput = z.infer<typeof InternalLoginInputSchema>
export type RequestAccessInput = z.infer<typeof RequestAccessInputSchema>
export type RegisterInput = z.infer<typeof RegisterInputSchema>
export type LoginSearch = z.infer<typeof LoginSearchSchema>
