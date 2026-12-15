import { Check, LoaderCircle } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { Button } from '@/components/Button'
import { book } from '@/content'
import { cx } from '@/lib/cx'

type Booking = {
  booked: true
  inviteeUri: string | null
  rescheduleUrl: string | null
  cancelUrl: string | null
}

const dayKey = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' })
const dayLabel = new Intl.DateTimeFormat('es-ES', { weekday: 'short', day: 'numeric', month: 'short' })
const timeLabel = new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit' })
const longLabel = new Intl.DateTimeFormat('es-ES', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
})
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function FallbackLink() {
  return (
    <a
      href={book.calendar.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-flex h-10 items-center rounded-full bg-white/[0.06] px-4 text-[13px] text-fg transition-colors hover:bg-white/[0.1]"
    >
      {book.calendar.openInNewTab}
    </a>
  )
}

// Books through our own API routes, which call the Calendly API. No iframe:
// the visitor picks a day and a time here, enters their details, and the
// booking lands in Calendly with the three answers attached.
export function CalendlyBooking({ answers, onUseFrame }: { answers: Record<string, string>; onUseFrame: () => void }) {
  const [load, setLoad] = useState<'loading' | 'ready' | 'error'>('loading')
  const [loadError, setLoadError] = useState('')
  const [slots, setSlots] = useState<string[]>([])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [formError, setFormError] = useState('')
  const [sending, setSending] = useState(false)
  const [booking, setBooking] = useState<Booking | null>(null)
  const [bookedTime, setBookedTime] = useState('')

  const fetchSlots = useCallback(async () => {
    setLoad('loading')
    setLoadError('')
    try {
      const response = await fetch('/api/calendly/availability')
      const data = (await response.json().catch(() => null)) as {
        slots?: unknown
        error?: string
      } | null
      if (!response.ok || !data) {
        throw new Error(data?.error || book.calendar.loadError)
      }
      const list = Array.isArray(data.slots) ? data.slots.filter((slot): slot is string => typeof slot === 'string') : []
      setSlots(list)
      setDate(list.length ? list[0] : '')
      setTime('')
      setLoad('ready')
    } catch (error) {
      setLoadError(error instanceof Error && error.message ? error.message : book.calendar.loadError)
      setLoad('error')
    }
  }, [])

  useEffect(() => {
    void fetchSlots()
  }, [fetchSlots])

  const days = useMemo(() => {
    const groups = new Map<string, string[]>()
    for (const slot of slots) {
      const key = dayKey.format(new Date(slot))
      const group = groups.get(key) ?? []
      group.push(slot)
      groups.set(key, group)
    }
    return [...groups.entries()].map(([key, items]) => ({ key, items }))
  }, [slots])

  const times = days.find((day) => day.key === date)?.items ?? []

  async function confirm() {
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    if (!time) {
      setFormError(book.calendar.pickTimeFirst)
      return
    }
    if (trimmedName.length < 2) {
      setFormError(book.calendar.invalidName)
      return
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setFormError(book.calendar.invalidEmail)
      return
    }

    setFormError('')
    setSending(true)
    try {
      const response = await fetch('/api/calendly/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startTime: time,
          name: trimmedName,
          email: trimmedEmail,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
          answers,
        }),
      })
      const data = (await response.json().catch(() => null)) as (Booking & { error?: string }) | null
      if (!response.ok || !data?.booked) {
        throw new Error(data?.error || book.calendar.bookingError)
      }
      setBooking(data)
      setBookedTime(time)
    } catch (error) {
      setFormError(error instanceof Error && error.message ? error.message : book.calendar.bookingError)
    } finally {
      setSending(false)
    }
  }

  if (booking) {
    return (
      <div className="depth relative rounded-card bg-white/[0.03] p-6 text-center" role="status">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent/15 text-accent">
          <Check className="size-5" />
        </span>
        <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em]">{book.calendar.successTitle}</h3>
        {bookedTime && (
          <p className="mt-1 text-[14px] text-fg first-letter:uppercase">{longLabel.format(new Date(bookedTime))}</p>
        )}
        <p className="mt-2 text-[13px] leading-relaxed text-muted">{book.calendar.successBody}</p>
        {(booking.rescheduleUrl || booking.cancelUrl) && (
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {booking.rescheduleUrl && (
              <a
                href={booking.rescheduleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-full bg-white/[0.06] px-4 text-[13px] text-fg transition-colors hover:bg-white/[0.1]"
              >
                {book.calendar.reschedule}
              </a>
            )}
            {booking.cancelUrl && (
              <a
                href={booking.cancelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-full bg-white/[0.04] px-4 text-[13px] text-muted transition-colors hover:bg-white/[0.08] hover:text-fg"
              >
                {book.calendar.cancel}
              </a>
            )}
          </div>
        )}
      </div>
    )
  }

  if (load === 'loading') {
    return (
      <div
        className="depth relative flex min-h-40 items-center justify-center gap-2 rounded-card bg-white/[0.03] px-6 py-8 text-[13px] text-muted"
        role="status"
      >
        <LoaderCircle className="size-4 animate-spin text-accent" />
        {book.calendar.loadingSlots}
      </div>
    )
  }

  if (load === 'error') {
    return (
      <div className="depth relative grid min-h-40 place-items-center rounded-card bg-white/[0.03] px-6 py-8 text-center">
        <div>
          <p className="text-[13px] leading-relaxed text-muted" role="alert">
            {loadError}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => void fetchSlots()}
              className="inline-flex h-10 items-center rounded-full bg-white/[0.06] px-4 text-[13px] text-fg transition-colors hover:bg-white/[0.1]"
            >
              {book.calendar.retry}
            </button>
            <button
              type="button"
              onClick={onUseFrame}
              className="inline-flex h-10 items-center rounded-full bg-white/[0.06] px-4 text-[13px] text-fg transition-colors hover:bg-white/[0.1]"
            >
              {book.calendar.useEmbedded}
            </button>
            <FallbackLink />
          </div>
        </div>
      </div>
    )
  }

  if (!days.length) {
    return (
      <div className="depth relative grid min-h-40 place-items-center rounded-card bg-white/[0.03] px-6 py-8 text-center">
        <div>
          <p className="text-[13px] leading-relaxed text-muted">{book.calendar.noSlots}</p>
          <FallbackLink />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="depth relative rounded-card bg-white/[0.03] p-4">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-faint">{book.calendar.pickDate}</p>
        <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
          {days.map((day) => {
            const active = day.key === date
            const count = day.items.length
            return (
              <button
                key={day.key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setDate(day.key)
                  setTime('')
                }}
                className={cx(
                  'flex min-w-[84px] shrink-0 flex-col items-center rounded-control px-3 py-2 text-[12px] transition-colors',
                  active
                    ? 'bg-accent/15 text-fg [--depth-edge:rgb(255_122_69/0.6)]'
                    : 'bg-white/[0.04] text-muted hover:bg-white/[0.07] hover:text-fg',
                )}
              >
                <span className="capitalize">{dayLabel.format(new Date(day.items[0]))}</span>
                <span className="mt-0.5 text-[11px] text-faint">
                  {count} {count === 1 ? book.calendar.hourSingular : book.calendar.hourPlural}
                </span>
              </button>
            )
          })}
        </div>

        <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.14em] text-faint">{book.calendar.pickTime}</p>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {times.map((slot) => {
            const active = time === slot
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={active}
                onClick={() => setTime(slot)}
                className={cx(
                  'h-11 rounded-control text-[13px] transition-colors',
                  active
                    ? 'bg-fg font-medium text-bg'
                    : 'bg-white/[0.04] text-muted hover:bg-white/[0.07] hover:text-fg',
                )}
              >
                {timeLabel.format(new Date(slot))}
              </button>
            )
          })}
        </div>
      </div>

      {time && (
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            void confirm()
          }}
          className="depth relative flex flex-col gap-3 rounded-card bg-white/[0.03] p-4"
        >
          <p className="text-[14px] font-medium">{book.calendar.formTitle}</p>
          <label className="flex flex-col gap-1.5 text-[13px] text-muted">
            {book.calendar.nameLabel}
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={book.calendar.namePlaceholder}
              maxLength={120}
              className="h-11 rounded-control bg-white/[0.04] px-3 text-[14px] text-fg outline-none transition-colors placeholder:text-faint focus:bg-white/[0.07]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] text-muted">
            {book.calendar.emailLabel}
            <input
              type="email"
              name="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={book.calendar.emailPlaceholder}
              maxLength={254}
              className="h-11 rounded-control bg-white/[0.04] px-3 text-[14px] text-fg outline-none transition-colors placeholder:text-faint focus:bg-white/[0.07]"
            />
          </label>
          {formError && (
            <p role="alert" className="text-[13px] text-accent-2">
              {formError}
            </p>
          )}
          <Button type="submit" size="lg" disabled={sending} className="mt-1 w-full">
            {sending ? book.calendar.submitting : book.calendar.submit}
          </Button>
        </form>
      )}
    </div>
  )
}
