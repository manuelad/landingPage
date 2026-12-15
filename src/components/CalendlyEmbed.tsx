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

export function CalendlyEmbed({ url, loading, error }: { url: string; loading: string; error: string }) {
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
      {state !== 'ready' && (
        <p className="absolute inset-x-0 top-0 z-10 px-4 py-3 text-center text-[13px] text-muted" role="status">
          {state === 'loading' ? loading : error}
        </p>
      )}
      {state === 'loading' && (
        <div aria-hidden className="absolute inset-0 animate-pulse bg-gradient-to-b from-surface-2 to-surface" />
      )}
      <div ref={host} className="relative min-h-[620px] w-full sm:min-h-[700px]" />
    </div>
  )
}
