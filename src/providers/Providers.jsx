import { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import router from '../constants/router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
      cachTime: 0,
      refetchOnMount: 'always',
    },
  },
})

const Providers = ({ children }) => {
  useEffect(() => {
    queryClient.invalidateQueries()
    queryClient.refetchQueries()
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router}>{children}</RouterProvider>
    </QueryClientProvider>
  )
}

export default Providers
