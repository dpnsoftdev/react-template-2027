import {
  AuthSessionSchema,
  AuthTokensSchema,
  type AuthSession,
  type AuthTokens,
  type Role,
  type User,
} from '@/features/auth/schemas/authSchemas'

export const TOKEN_TTL_MS = 24 * 60 * 60 * 1000
const MOCK_API_DELAY_MS = 300

interface MockAccount {
  password: string
  user: User
}

const MOCK_ACCOUNTS: Record<string, MockAccount> = {
  buyer: {
    password: '123456',
    user: {
      id: 'usr-buyer-01',
      username: 'buyer',
      name: 'Alex Morgan',
      email: 'buyer@ordertrack.io',
      role: 'Buyer',
    },
  },
  supplier: {
    password: '123456',
    user: {
      id: 'usr-supplier-01',
      username: 'supplier',
      name: 'Jordan Chen',
      email: 'supplier@ordertrack.io',
      role: 'Supplier',
    },
  },
  admin: {
    password: '123456',
    user: {
      id: 'usr-admin-01',
      username: 'admin',
      name: 'Taylor Brooks',
      email: 'admin@ordertrack.io',
      role: 'SystemAdmin',
    },
  },
}

export interface DemoCredential {
  username: string
  password: string
  role: Role
  label: string
}

export const DEMO_CREDENTIALS: readonly DemoCredential[] = [
  {
    username: 'buyer',
    password: '123456',
    role: 'Buyer',
    label: 'Buyer Account',
  },
  {
    username: 'supplier',
    password: '123456',
    role: 'Supplier',
    label: 'Supplier Account',
  },
  {
    username: 'admin',
    password: '123456',
    role: 'SystemAdmin',
    label: 'System Admin',
  },
] as const

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    globalThis.setTimeout(resolve, ms)
  })
}

function generateNonce(): string {
  return Math.random().toString(36).slice(2, 10)
}

function buildMockTokens(username: string): AuthTokens {
  const issuedAt = Date.now()
  const expiresAt = issuedAt + TOKEN_TTL_MS
  const nonce = generateNonce()

  return AuthTokensSchema.parse({
    accessToken: `mock-access.${username}.${issuedAt}.${nonce}`,
    refreshToken: `mock-refresh.${username}.${issuedAt}.${nonce}`,
    expiresAt,
  })
}

export function createBypassAdminSession(): AuthSession {
  const adminAccount = MOCK_ACCOUNTS.admin
  return AuthSessionSchema.parse({
    user: adminAccount.user,
    tokens: buildMockTokens(adminAccount.user.username),
  })
}

export async function mockSignIn(
  username: string,
  password: string,
): Promise<AuthSession> {
  await delay(MOCK_API_DELAY_MS)

  const normalizedUsername = username.trim().toLowerCase()
  const account = MOCK_ACCOUNTS[normalizedUsername]

  if (!account || account.password !== password) {
    throw new Error('Invalid username or password.')
  }

  return AuthSessionSchema.parse({
    user: account.user,
    tokens: buildMockTokens(account.user.username),
  })
}

export async function mockRefreshToken(
  refreshToken: string,
): Promise<AuthTokens> {
  await delay(MOCK_API_DELAY_MS)

  const segments = refreshToken.split('.')
  if (segments.length < 3 || segments[0] !== 'mock-refresh') {
    throw new Error('Invalid refresh token.')
  }

  const username = segments[1]
  const account = MOCK_ACCOUNTS[username]
  if (!account) {
    throw new Error('Refresh token does not match any active account.')
  }

  return buildMockTokens(account.user.username)
}
