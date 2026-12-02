import { createFileRoute } from '@tanstack/react-router'
import { RegisterForm } from '@/features/auth'

function RegisterPage() {
  return <RegisterForm />
}

export const Route = createFileRoute('/_public/register')({
  component: RegisterPage,
})
