import { Suspense, useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { LogoMark } from '@/components/Logo'
import { installChunkErrorHandler } from '@/lib/chunkReload'
import { lazyWithRetry } from '@/lib/lazyWithRetry'

// Each page is its own chunk, loaded when its route is used. An old chunk name
// fails after a deploy; lazyWithRetry reloads once to get the new build.
const LandingPage = lazyWithRetry(() => import('@/pages/LandingPage').then((m) => ({ default: m.LandingPage })))
const BookPage = lazyWithRetry(() => import('@/pages/BookPage').then((m) => ({ default: m.BookPage })))
const SignInPage = lazyWithRetry(() => import('@/pages/SignInPage').then((m) => ({ default: m.SignInPage })))
const SignUpPage = lazyWithRetry(() => import('@/pages/SignUpPage').then((m) => ({ default: m.SignUpPage })))

// Every route of the site sits in this list. Add a page here and it works,
// as long as the Worker keeps serving index.html for unknown paths.
const routes = [
  { path: '/', element: <LandingPage /> },
  { path: '/book', element: <BookPage /> },
  { path: '/signin', element: <SignInPage /> },
  { path: '/signup', element: <SignUpPage /> },
  // Unknown paths fall back to the landing page.
  { path: '*', element: <LandingPage /> },
]

function PageLoader() {
  return (
    <div className="grid min-h-dvh place-items-center bg-bg">
      <div className="flex items-center gap-3 text-muted">
        <LogoMark />
        <span className="flex items-center gap-2 text-[14px]">
          <Loader2 className="size-4 animate-spin" />
          Cargando…
        </span>
      </div>
    </div>
  )
}

// If a chunk fails twice, lazyWithRetry throws and the boundary shows the
// recovery screen instead of a blank page. It resets on every route change.
function AppRoutes() {
  const { pathname } = useLocation()

  return (
    <ErrorBoundary resetKey={pathname}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {routes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}

export function Router() {
  // A failed preload of a dynamic chunk reloads the page once (Vite 5+).
  useEffect(() => installChunkErrorHandler(), [])

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
