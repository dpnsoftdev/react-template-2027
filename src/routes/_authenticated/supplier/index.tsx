import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/supplier/')({
  beforeLoad: () => {
    throw redirect({
      to: '/supplier/overview',
    })
  },
})
