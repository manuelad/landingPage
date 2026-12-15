import { Play } from 'lucide-react'
import { useRef, useState } from 'react'

import { book } from '@/content'

// A thin wrapper on the native <video> element. The browser does the playback
// and the controls, which is the smoothest option on a phone. We only add a
// poster and a large play button, and we load the file on demand.
export function VideoPlayer({ className }: { className?: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  function play() {
    const element = video.current
    if (!element) return
    setStarted(true)
    void element.play().catch(() => setStarted(false))
  }

  return (
    <div className={className}>
      <div className="depth relative aspect-video overflow-hidden rounded-card bg-surface">
        <video
          ref={video}
          src={book.video.src}
          controls={started}
          playsInline
          preload="metadata"
          onEnded={() => setStarted(false)}
          className="size-full object-cover"
        />
        {!started && (
          <button
            type="button"
            onClick={play}
            className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_120%_at_50%_0%,#2a1c16_0%,#0b0908_70%)]"
          >
            <span className="grid size-16 place-items-center rounded-full bg-fg text-bg shadow-[0_18px_40px_-12px_rgb(255_122_69/0.6)]">
              <Play className="size-6 translate-x-0.5 fill-current" />
            </span>
            <span className="sr-only">{book.video.playLabel}</span>
          </button>
        )}
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-bg/70 px-2 py-1 text-[11px] text-muted backdrop-blur">
          {book.video.duration}
        </span>
      </div>
      <p className="mt-2 text-[12px] text-faint">{book.video.note}</p>
    </div>
  )
}
