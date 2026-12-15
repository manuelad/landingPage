import { Suspense, useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { ErrorBoundary } from '@/components/ErrorBoundary'
import { LogoMark } from '@/components/Logo'
import { installChunkErrorHandler } from '@/lib/chunkReload'
import { lazyWithRetry } from '@/lib/lazyWithRetry'

// Each page is its own chunk, loaded when its route is used. An old chunk name
// fails after a deploy; lazyWithRetry reloads once to get the new build.
const LandingPage = lazyWithRetry(() => import('@/pages/LandingPage').then((m) => ({ default: m.LandingPage })))
const BookPage = lazyWithRetry(() => import('@/pages/BookPage').then((m) => ({ default: m.BookPage })))

// Every route of the site sits in this list. Add a page here and it works,
// as long as the Worker keeps serving index.html for unknown paths.
const routes = [
  { path: '/', element: <LandingPage /> },
  { path: '/book', element: <BookPage /> },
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

const pageTransition = { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const }

// If a chunk fails twice, lazyWithRetry throws and the boundary shows the
// recovery screen instead of a blank page. It resets on every route change.
function AppRoutes() {
  const location = useLocation()
  const { pathname } = location
  const reduceMotion = useReducedMotion()

  return (
    <ErrorBoundary resetKey={pathname}>
      {/* The old page fades out first, then the new one fades in. Scroll goes
          back to the top between the two, so the new page starts at the top. */}
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}
      >
        <motion.div
          key={pathname}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={reduceMotion ? { duration: 0 } : pageTransition}
        >
          <Suspense fallback={<PageLoader />}>
            <Routes location={location}>
              {routes.map(({ path, element }) => (
                <Route key={path} path={path} element={element} />
              ))}
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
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
