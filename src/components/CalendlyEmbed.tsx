import { useEffect, useRef, useState } from 'react'

type CalendlyWindow = {
  Calendly?: { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void }
}

const SCRIPT_URL = 'https://assets.calendly.com/assets/external/widget.js'
let scriptPromise: Promise<void> | null = null

// The widget script is fetched once and only when the calendar is needed, so
// the page stays light on a phone.
function loadScript(): Promise<void> {
  if (scriptPromise) return scriptPromise
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => {
      scriptPromise = null
      reject(new Error('No se pudo cargar el script de Calendly'))
    }
    document.head.appendChild(script)
  })
  return scriptPromise
}

// The classic Calendly embed. It shows the calendar inside a frame, with all
// the Calendly UI.
export function CalendlyEmbed({
  url,
  loading,
  error,
  openLabel,
}: {
  url: string
  loading: string
  error: string
  openLabel: string
}) {
  const host = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let cancelled = false
    setState('loading')

    loadScript()
      .then(() => {
        if (cancelled || !host.current) return
        const widget = (window as CalendlyWindow).Calendly
        if (!widget) {
          setState('error')
          return
        }
        host.current.replaceChildren()
        widget.initInlineWidget({ url, parentElement: host.current })
        // The widget creates an iframe with height 100%, so we also force it to
        // fill the whole panel on every screen size.
        host.current.querySelectorAll('iframe').forEach((frame) => {
          frame.style.width = '100%'
          frame.style.height = '100%'
          frame.style.border = '0'
        })
        setState('ready')
      })
      .catch(() => {
        if (!cancelled) setState('error')
      })

    return () => {
      cancelled = true
    }
  }, [url])

  return (
    <div className="depth relative overflow-hidden rounded-card bg-surface">
      {state === 'loading' && (
        <>
          <p className="absolute inset-x-0 top-0 z-10 px-4 py-3 text-center text-[13px] text-muted" role="status">
            {loading}
          </p>
          <div aria-hidden className="absolute inset-0 animate-pulse bg-gradient-to-b from-surface-2 to-surface" />
        </>
      )}
      {state === 'error' && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-surface px-6 text-center">
          <div>
            <p className="text-[13px] leading-relaxed text-muted" role="alert">
              {error}
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex h-10 items-center rounded-full bg-fg px-4 text-[13px] font-medium text-bg"
            >
              {openLabel}
            </a>
          </div>
        </div>
      )}
      <div ref={host} className="relative h-[680px] w-full sm:h-[720px] [&_.calendly-inline-widget]:h-full [&_iframe]:h-full [&_iframe]:w-full" />
    </div>
  )
}
