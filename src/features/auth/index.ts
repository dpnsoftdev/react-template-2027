export {
  DEMO_CREDENTIALS,
  TOKEN_TTL_MS,
  createBypassAdminSession,
  mockRefreshToken,
  mockSignIn,
  type DemoCredential,
} from '@/features/auth/api/mockAuth'
export { ForbiddenView } from '@/features/auth/components/ForbiddenView'
export {
  LoginForm,
  type LoginFormProps,
} from '@/features/auth/components/LoginForm'
export { RegisterForm } from '@/features/auth/components/RegisterForm'
export {
  AuthSessionSchema,
  AuthTokensSchema,
  InternalLoginInputSchema,
  LoginInputSchema,
  LoginSearchSchema,
  RegisterInputSchema,
  RequestAccessInputSchema,
  RoleSchema,
  UserSchema,
  WorkspaceRoleSchema,
  type AuthSession,
  type AuthTokens,
  type InternalLoginInput,
  type LoginInput,
  type LoginSearch,
  type RegisterInput,
  type RequestAccessInput,
  type Role,
  type User,
  type WorkspaceRole,
} from '@/features/auth/schemas/authSchemas'
export {
  useAuthStore,
  type AuthState,
} from '@/features/auth/store/useAuthStore'
export {
  getDefaultRouteByRole,
  getDefaultWorkspaceByRole,
  hasRole,
  isTokenExpired,
  type DefaultRoleRoute,
} from '@/features/auth/utils/authUtils'
export {
  requireRoles,
  type RouterAuthContext,
} from '@/features/auth/utils/routeGuards'
