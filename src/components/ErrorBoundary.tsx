import { House, RotateCcw } from 'lucide-react'
import { Component, type ErrorInfo, type ReactNode } from 'react'

import { Button } from '@/components/Button'
import { LogoMark } from '@/components/Logo'
import { brand, errorScreen } from '@/content'

type Props = {
  children: ReactNode
  // When this changes (the route, for example) the boundary resets itself.
  resetKey?: string
}

type State = { error: Error | null }

// Catches render errors from lazy routes and shows a screen with a reload
// button. Without it a failed chunk leaves an empty page.
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  componentDidUpdate(previous: Props) {
    if (this.state.error && previous.resetKey !== this.props.resetKey) {
      this.setState({ error: null })
    }
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children

    return (
      <div className="grid min-h-dvh place-items-center bg-bg px-4">
        <div className="depth relative w-full max-w-[440px] rounded-card bg-surface p-7 shadow-glow sm:p-8">
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="text-[14px] font-semibold">{brand.name}</span>
          </div>
          <h1 className="mt-6 text-balance text-[24px] font-semibold tracking-[-0.02em]">{errorScreen.title}</h1>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">{errorScreen.description}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Button onClick={() => window.location.reload()} className="w-full sm:w-auto">
              <RotateCcw />
              {errorScreen.reload}
            </Button>
            <Button variant="secondary" href="/" className="w-full sm:w-auto">
              <House />
              {errorScreen.home}
            </Button>
          </div>
          <p className="mt-6 break-words text-[12px] leading-relaxed text-faint">{error.message}</p>
        </div>
      </div>
    )
  }
}
