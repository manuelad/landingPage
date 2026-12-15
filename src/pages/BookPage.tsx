import { CalendarDays, Check, ChevronRight, Clock } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'

import { Aurora } from '@/components/Aurora'
import { Button } from '@/components/Button'
import { CalendlyBooking } from '@/components/CalendlyBooking'
import { CalendlyEmbed } from '@/components/CalendlyEmbed'
import { Logo } from '@/components/Logo'
import { VideoPlayer } from '@/components/VideoPlayer'
import { book, brand } from '@/content'
import { buildCalendlyUrl } from '@/lib/calendly'
import { cx } from '@/lib/cx'

export function BookPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [mode, setMode] = useState<'api' | 'iframe'>(book.calendar.mode)
  const complete = book.qualifier.questions.every((question) => answers[question.id])
  const answered = Object.keys(answers).length
  const total = book.qualifier.questions.length
  const frameUrl = useMemo(() => buildCalendlyUrl(answers), [answers])

  useEffect(() => {
    document.title = `${book.calendar.title} · ${brand.name}`
  }, [])

  function pick(questionId: string, option: string) {
    setAnswers((current) => ({ ...current, [questionId]: option }))
  }

  function openCalendar() {
    document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="relative isolate min-h-dvh overflow-hidden bg-bg">
      <Aurora intensity={0.5} />
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-[560px] px-4 pb-16 sm:px-6">
        <header className="flex h-16 items-center justify-between">
          <Logo />
          <Link to="/" className="text-[13px] text-muted transition-colors hover:text-fg">
            {book.backToSite}
          </Link>
        </header>

        <section className="pt-2">
          <p className="depth relative inline-flex h-7 items-center gap-2 rounded-full bg-white/[0.04] px-3 text-[12px] text-muted">
            <span aria-hidden className="round size-1.5 rounded-full bg-accent-2" />
            {book.badge}
          </p>
          <h1 className="mt-4 text-balance text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[38px]">
            {book.title}
          </h1>
          <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{book.description}</p>
        </section>

        <VideoPlayer className="mt-6" />

        <section id="questions" className="mt-10 scroll-mt-4">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-faint">{book.qualifier.eyebrow}</p>
          <div className="mt-2 flex items-baseline justify-between gap-3">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em]">{book.qualifier.title}</h2>
            <span className="shrink-0 text-[12px] text-faint">
              {answered}/{total}
            </span>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">{book.qualifier.description}</p>

          <div className="mt-5 flex flex-col gap-5">
            {book.qualifier.questions.map((question) => (
              <fieldset key={question.id}>
                <legend className="text-[14px] font-medium text-fg">{question.label}</legend>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {question.options.map((option) => {
                    const active = answers[question.id] === option
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => pick(question.id, option)}
                        className={cx(
                          'depth relative flex min-h-12 items-center justify-between gap-2 rounded-control px-3 text-left text-[13px] transition-colors',
                          active
                            ? 'bg-accent/15 text-fg [--depth-edge:rgb(255_122_69/0.6)]'
                            : 'bg-white/[0.04] text-muted hover:bg-white/[0.07] hover:text-fg',
                        )}
                      >
                        <span>{option}</span>
                        {active && <Check className="size-4 shrink-0 text-accent" />}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <Button size="lg" onClick={openCalendar} disabled={!complete} className="mt-6 w-full">
            {book.qualifier.cta}
            <ChevronRight />
          </Button>
          {!complete && <p className="mt-2 text-center text-[12px] text-faint">{book.qualifier.hint}</p>}
        </section>

        <section id="calendar" className="mt-12 scroll-mt-4">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-faint">{book.calendar.eyebrow}</p>
          <h2 className="mt-2 flex items-center gap-2 text-[22px] font-semibold tracking-[-0.02em]">
            <CalendarDays className="size-5 text-accent" />
            {book.calendar.title}
          </h2>
          <p className="mt-2 flex items-center gap-1.5 text-[13px] text-muted">
            <Clock className="size-3.5 text-faint" />
            {book.calendar.description}
          </p>

          <div className="mt-5">
            {complete ? (
              <>
                <div
                  role="tablist"
                  aria-label={book.calendar.tabsLabel}
                  className="mb-4 grid grid-cols-2 gap-1 rounded-control bg-white/[0.04] p-1"
                >
                  {(['api', 'iframe'] as const).map((option) => {
                    const active = mode === option
                    return (
                      <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setMode(option)}
                        className={cx(
                          'h-10 rounded-[10px] text-[13px] transition-colors',
                          active ? 'bg-fg font-medium text-bg' : 'text-muted hover:text-fg',
                        )}
                      >
                        {book.calendar.tabs[option]}
                      </button>
                    )
                  })}
                </div>
                {mode === 'iframe' ? (
                  <CalendlyEmbed
                    key={frameUrl}
                    url={frameUrl}
                    loading={book.calendar.loading}
                    error={book.calendar.error}
                    openLabel={book.calendar.openInNewTab}
                  />
                ) : (
                  <CalendlyBooking answers={answers} onUseFrame={() => setMode('iframe')} />
                )}
              </>
            ) : (
              <div className="depth relative grid min-h-40 place-items-center rounded-card bg-white/[0.03] px-6 py-8 text-center">
                <div>
                  <span className="mx-auto grid size-10 place-items-center rounded-full bg-accent/15 text-accent">
                    <CalendarDays className="size-4" />
                  </span>
                  <p className="mt-3 text-[15px] font-medium">{book.calendar.emptyTitle}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{book.calendar.emptyBody}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-[18px] font-semibold tracking-[-0.01em]">{book.next.title}</h2>
          <ol className="mt-4 flex flex-col gap-4">
            {book.next.items.map((item, index) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[12px] text-muted">
                  {index + 1}
                </span>
                <div>
                  <p className="text-[14px] font-medium text-fg">{item.title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
