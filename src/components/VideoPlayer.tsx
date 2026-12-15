import { LoaderCircle, Play, RotateCcw } from 'lucide-react'
import { useRef, useState } from 'react'

import { book } from '@/content'

type State = 'idle' | 'loading' | 'playing' | 'error'

// Native <video> with the browser controls, which gives the smoothest
// playback on a phone. The file is not requested until the visitor presses
// play, so the page loads fast on mobile data.
export function VideoPlayer({ className }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<State>('idle')

  function start() {
    const element = video.current
    if (!element) return
    setState('loading')
    if (!element.src) {
      element.src = book.video.src
    }
    element.load()
    void element.play().catch(() => setState('error'))
  }

  function retry() {
    setState('idle')
  }

  const active = state === 'playing'

  return (
    <div className={className}>
      <div className="depth relative aspect-video overflow-hidden rounded-card bg-surface">
        <video
          ref={video}
          controls={active || state === 'loading'}
          playsInline
          preload="none"
          onLoadedData={() => setState('playing')}
          onCanPlay={() => setState((current) => (current === 'loading' ? 'playing' : current))}
          onWaiting={() => setState((current) => (current === 'playing' ? 'loading' : current))}
          onPlaying={() => setState('playing')}
          onError={() => setState('error')}
          onEnded={() => setState('idle')}
          className="size-full object-cover"
        />

        {!active && state !== 'loading' && state !== 'error' && (
          <button
            type="button"
            onClick={start}
            className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_120%_at_50%_0%,#2a1c16_0%,#0b0908_70%)]"
          >
            <span className="grid size-16 place-items-center rounded-full bg-fg text-bg shadow-[0_18px_40px_-12px_rgb(255_122_69/0.6)]">
              <Play className="size-6 translate-x-0.5 fill-current" />
            </span>
            <span className="sr-only">{book.video.playLabel}</span>
          </button>
        )}

        {state === 'loading' && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/30">
            <span className="inline-flex items-center gap-2 rounded-full bg-bg/80 px-3 py-1.5 text-[12px] text-fg backdrop-blur">
              <LoaderCircle className="size-4 animate-spin text-accent" />
              {book.video.loading}
            </span>
          </div>
        )}

        {state === 'error' && (
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_120%_at_50%_0%,#2a1c16_0%,#0b0908_70%)] px-6 text-center">
            <div>
              <p className="text-[13px] leading-relaxed text-muted">{book.video.error}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-3 inline-flex h-9 items-center gap-2 rounded-full bg-white/[0.06] px-4 text-[13px] text-fg transition-colors hover:bg-white/[0.1]"
              >
                <RotateCcw className="size-3.5" />
                {book.video.playLabel}
              </button>
            </div>
          </div>
        )}

        {!active && state !== 'loading' && state !== 'error' && (
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-bg/70 px-2 py-1 text-[11px] text-muted backdrop-blur">
            {book.video.duration}
          </span>
        )}
      </div>
      <p className="mt-2 text-[12px] text-faint">{book.video.note}</p>
    </div>
  )
}
