import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/buyer/')({
  beforeLoad: () => {
    throw redirect({
      to: '/buyer/overview',
    })
  },
})
