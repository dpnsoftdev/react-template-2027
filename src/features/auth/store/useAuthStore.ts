import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { env } from '@/config/env'
import {
  createBypassAdminSession,
  mockSignIn,
} from '@/features/auth/api/mockAuth'
import {
  AuthTokensSchema,
  LoginInputSchema,
  UserSchema,
  WorkspaceRoleSchema,
  type AuthSession,
  type AuthTokens,
  type Role,
  type User,
  type WorkspaceRole,
} from '@/features/auth/schemas/authSchemas'
import {
  getDefaultWorkspaceByRole,
  hasRole as checkUserRole,
  isTokenExpired,
} from '@/features/auth/utils/authUtils'
import { queryClient } from '@/lib/queryClient'

const AUTH_STORAGE_KEY = 'ordertrack-auth-storage'

export interface AuthState {
  user: User | null
  tokens: AuthTokens | null
  isAuthenticated: boolean
  activeWorkspace: WorkspaceRole
  login: (username: string, password: string) => Promise<AuthSession>
  logout: () => void
  setTokens: (tokens: AuthTokens) => void
  switchWorkspace: (workspace: WorkspaceRole) => void
  initAuth: () => void
  hasRole: (allowedRoles: readonly Role[]) => boolean
}

type PersistedAuthSlice = Pick<
  AuthState,
  'user' | 'tokens' | 'isAuthenticated' | 'activeWorkspace'
>

const UNAUTHENTICATED_STATE: PersistedAuthSlice = {
  user: null,
  tokens: null,
  isAuthenticated: false,
  activeWorkspace: 'Buyer',
}

function getSafeStorage() {
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    return window.localStorage
  }

  return {
    getItem: () => null,
    setItem: () => undefined,
    removeItem: () => undefined,
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      ...UNAUTHENTICATED_STATE,

      login: async (username: string, password: string): Promise<AuthSession> => {
        const parsedInput = LoginInputSchema.parse({ username, password })
        const session = await mockSignIn(parsedInput.username, parsedInput.password)

        set({
          user: session.user,
          tokens: session.tokens,
          isAuthenticated: true,
          activeWorkspace: getDefaultWorkspaceByRole(session.user.role),
        })

        return session
      },

      logout: () => {
        set(UNAUTHENTICATED_STATE)
        queryClient.clear()
      },

      setTokens: (tokens: AuthTokens) => {
        const validatedTokens = AuthTokensSchema.parse(tokens)
        const currentUser = get().user

        set({
          tokens: validatedTokens,
          isAuthenticated:
            currentUser !== null && !isTokenExpired(validatedTokens.expiresAt),
        })
      },

      switchWorkspace: (workspace: WorkspaceRole) => {
        const currentUser = get().user
        if (currentUser?.role !== 'SystemAdmin') {
          return
        }

        const validatedWorkspace = WorkspaceRoleSchema.parse(workspace)
        set({ activeWorkspace: validatedWorkspace })
      },

      initAuth: () => {
        const { user, tokens, activeWorkspace } = get()
        const validUser = UserSchema.safeParse(user)
        const validTokens = AuthTokensSchema.safeParse(tokens)
        const hasValidSession =
          validUser.success &&
          validTokens.success &&
          !isTokenExpired(validTokens.data.expiresAt)

        if (env.VITE_BYPASS_AUTH) {
          if (hasValidSession && validUser.data.role === 'SystemAdmin') {
            const validWorkspace = WorkspaceRoleSchema.safeParse(activeWorkspace)
            set({
              user: validUser.data,
              tokens: validTokens.data,
              isAuthenticated: true,
              activeWorkspace: validWorkspace.success
                ? validWorkspace.data
                : 'Buyer',
            })
            return
          }

          const bypassSession = createBypassAdminSession()
          set({
            user: bypassSession.user,
            tokens: bypassSession.tokens,
            isAuthenticated: true,
            activeWorkspace: getDefaultWorkspaceByRole(bypassSession.user.role),
          })
          return
        }

        if (!hasValidSession) {
          set(UNAUTHENTICATED_STATE)
          return
        }

        const validWorkspace = WorkspaceRoleSchema.safeParse(activeWorkspace)
        const resolvedWorkspace =
          validUser.data.role === 'SystemAdmin' && validWorkspace.success
            ? validWorkspace.data
            : getDefaultWorkspaceByRole(validUser.data.role)

        set({
          user: validUser.data,
          tokens: validTokens.data,
          isAuthenticated: true,
          activeWorkspace: resolvedWorkspace,
        })
      },

      hasRole: (allowedRoles: readonly Role[]) =>
        checkUserRole(get().user, allowedRoles),
    }),
    {
      name: AUTH_STORAGE_KEY,
      storage: createJSONStorage(getSafeStorage),
      partialize: (state): PersistedAuthSlice => ({
        user: state.user,
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
        activeWorkspace: state.activeWorkspace,
      }),
    },
  ),
)
