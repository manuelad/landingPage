import { motion } from 'motion/react'
import { CalendarDays, Check, Play } from 'lucide-react'
import type { ReactElement } from 'react'

import { Container } from '@/components/Container'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { features } from '@/content'
import { cx } from '@/lib/cx'

const visuals: Record<string, () => ReactElement> = {
  vsl: VslVisual,
  mobile: MobileVisual,
  calendar: CalendarVisual,
  form: QualifierVisual,
}

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={features.eyebrow} title={features.title} description={features.description} />
        <div className="mt-14 grid auto-rows-[320px] grid-cols-1 gap-4 md:grid-cols-3">
          {features.items.map((item, i) => {
            const Visual = visuals[item.key]
            return (
              <Reveal key={item.key} delay={(i % 3) * 0.08} className={cx(item.span === 2 && 'md:col-span-2')}>
                <article className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-glow transition-colors duration-300 hover:[--depth-edge:rgb(255_236_224/0.22)]">
                  <div className="relative flex-1 overflow-hidden">
                    <Visual />
                  </div>
                  {/* Fixed height so dividers line up across a row regardless of copy length. */}
                  <div className="relative h-[96px] border-t border-line px-6 pt-4">
                    <h3 className="text-[16px] font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[14px] leading-snug text-muted">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function VslVisual() {
  return (
    <div className="absolute inset-0 p-6">
      <div className="depth relative h-full w-full overflow-hidden rounded-[16px] bg-[radial-gradient(120%_120%_at_50%_0%,#2a1c16_0%,#0b0908_70%)]">
        <div className="grid h-full place-items-center">
          <span className="grid size-14 place-items-center rounded-full bg-fg text-bg shadow-[0_18px_40px_-12px_rgb(255_122_69/0.6)]">
            <Play className="size-5 translate-x-0.5 fill-current" />
          </span>
        </div>
        <div className="absolute inset-x-5 bottom-4">
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <span>Mini-VSL</span>
            <span className="ml-auto tabular-nums">1:30</span>
          </div>
          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-accent to-accent-2" />
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="depth relative h-full max-h-[220px] w-[116px] overflow-hidden rounded-[22px] bg-bg/70 p-2.5">
        <div className="mx-auto h-1 w-8 rounded-full bg-white/15" />
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-full rounded bg-white/15" />
          <div className="h-2 w-3/4 rounded bg-white/15" />
          <div className="h-1.5 w-5/6 rounded bg-white/[0.08]" />
        </div>
        <div className="mt-3 grid h-14 place-items-center rounded-[10px] bg-[radial-gradient(120%_120%_at_50%_0%,#2a1c16_0%,#0b0908_70%)]">
          <span className="grid size-6 place-items-center rounded-full bg-fg text-bg">
            <Play className="size-2.5 translate-x-px fill-current" />
          </span>
        </div>
        <div className="mt-3 grid h-7 place-items-center rounded-[9px] bg-fg text-[10px] font-medium text-bg">
          Agendar llamada
        </div>
      </div>
    </div>
  )
}

function CalendarVisual() {
  const days = ['L', 'M', 'X', 'J', 'V']
  const hours = ['9:00', '10:30', '12:00', '16:00']
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="depth relative w-full max-w-[230px] rounded-[16px] bg-bg/60 p-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] text-muted">
            <CalendarDays className="size-3.5 text-accent" />
            Esta semana
          </span>
          <span className="text-[10px] text-faint">Calendly</span>
        </div>
        <div className="mt-3 grid grid-cols-5 gap-1.5 text-center text-[10px]">
          {days.map((d, i) => (
            <div
              key={d}
              className={i === 2 ? 'rounded-[8px] bg-accent/15 py-1 text-accent' : 'rounded-[8px] bg-white/[0.04] py-1 text-muted'}
            >
              {d}
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {hours.map((h, i) => (
            <span
              key={h}
              className={
                i === 1
                  ? 'rounded-[8px] bg-accent/20 py-1.5 text-center text-[10px] text-fg [box-shadow:inset_0_0_0_1px_rgb(255_122_69/0.5)]'
                  : 'rounded-[8px] bg-white/[0.04] py-1.5 text-center text-[10px] text-muted'
              }
            >
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const qualifierPreview = [
  { q: '¿Qué necesitas?', a: 'Landing B2B nueva' },
  { q: '¿Cuándo la quieres?', a: 'En 2 semanas' },
  { q: '¿Tamaño del equipo?', a: '11–50' },
]

function QualifierVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <ol className="flex w-full max-w-[360px] flex-col gap-2.5">
        {qualifierPreview.map((item, i) => (
          <motion.li
            key={item.q}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.45 }}
            className="depth relative flex items-center gap-2.5 rounded-[12px] bg-bg/60 px-3 py-2.5 text-[12px] backdrop-blur"
          >
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[10px] text-muted">
              {i + 1}
            </span>
            <span className="flex-1 truncate text-muted">{item.q}</span>
            <span className="flex shrink-0 items-center gap-1 rounded-[8px] bg-accent/15 px-2 py-1 text-[11px] text-accent">
              <Check className="size-3" />
              {item.a}
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
