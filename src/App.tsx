import { useEffect } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { useAuthStore } from '@/features/auth'
import { setUnauthorizedHandler } from '@/lib/http'
import { queryClient } from '@/lib/queryClient'
import { router } from '@/router'

export function App() {
  const auth = useAuthStore()

  useEffect(() => {
    setUnauthorizedHandler(() => {
      router.update({
        context: {
          queryClient,
          auth: useAuthStore.getState(),
        },
      })
      void router.navigate({ to: '/login', replace: true })
    })

    return () => {
      setUnauthorizedHandler(null)
    }
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider
        router={router}
        context={{
          queryClient,
          auth,
        }}
      />
    </QueryClientProvider>
  )
}
