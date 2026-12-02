import { createFileRoute } from '@tanstack/react-router'
import { ForbiddenView } from '@/features/auth'

export const Route = createFileRoute('/_authenticated/403')({
  component: ForbiddenView,
})
