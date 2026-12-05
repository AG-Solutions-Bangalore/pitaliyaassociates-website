import { useMemo } from 'react'
import { RouterProvider } from 'react-router-dom'
import { createAppRouter } from '@/router'
import { SeoProvider } from '@/seo'

type AppRouter = ReturnType<typeof createAppRouter>

function App({ router }: { router?: AppRouter }) {
  const appRouter = useMemo(() => router ?? createAppRouter(), [router])

  return (
    <SeoProvider>
      <RouterProvider router={appRouter} />
    </SeoProvider>
  )
}

export default App
