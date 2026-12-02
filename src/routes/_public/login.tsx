import { createFileRoute } from '@tanstack/react-router'
import { LoginForm, LoginSearchSchema } from '@/features/auth'

function LoginPage() {
  const search = Route.useSearch()
  return <LoginForm redirectTo={search.redirect} />
}

export const Route = createFileRoute('/_public/login')({
  validateSearch: LoginSearchSchema,
  component: LoginPage,
})
