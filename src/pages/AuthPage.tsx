import { ArrowRight, Check, Eye, EyeOff, Loader2, Lock, Mail, User } from 'lucide-react'
import { useEffect, useState, type ComponentPropsWithoutRef, type FormEvent } from 'react'
import { Link } from 'react-router'

import { Aurora } from '@/components/Aurora'
import { Button } from '@/components/Button'
import { Logo } from '@/components/Logo'
import { auth, brand, testimonials } from '@/content'
import { cx } from '@/lib/cx'

type Mode = 'signin' | 'signup'

const fieldInput =
  'depth relative h-13 w-full rounded-control-lg bg-bg/60 pl-11 pr-4 text-[15px] text-fg placeholder:text-faint backdrop-blur focus:outline-none focus:[--depth-edge:rgb(255_122_69/0.7)]'
const fieldLabel = 'text-[13px] font-medium text-fg'

function Field({ id, label, ...rest }: { id: string; label: string } & ComponentPropsWithoutRef<'input'>) {
  const Icon = rest.type === 'password' ? Lock : rest.type === 'email' ? Mail : User
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={fieldLabel}>
        {label}
      </label>
      <div className="relative">
        <Icon aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-faint" />
        <input id={id} className={fieldInput} {...rest} />
      </div>
    </div>
  )
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-.9 8-2.8l-3.9-3a7.2 7.2 0 0 1-10.7-3.8H1.4v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.4 14.4a7.1 7.1 0 0 1 0-4.8V6.5H1.4a12 12 0 0 0 0 11z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.5l4 3.1A7.2 7.2 0 0 1 12 4.8z" />
    </svg>
  )
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  )
}

export function AuthPage({ mode }: { mode: Mode }) {
  const copy = mode === 'signin' ? auth.signIn : auth.signUp
  const [showPassword, setShowPassword] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [social, setSocial] = useState<string | null>(null)
  const quote = testimonials.items[0]

  useEffect(() => {
    document.title = `${copy.title} · ${brand.name}`
  }, [copy.title])

  async function submit(event: FormEvent) {
    event.preventDefault()
    setState('sending')
    await new Promise((resolve) => setTimeout(resolve, 700))
    setState('done')
  }

  return (
    <div className="relative isolate min-h-dvh overflow-hidden bg-bg">
      <Aurora intensity={0.65} />
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0" />
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-[1120px] flex-col px-5 sm:px-8">
        <header className="flex h-20 shrink-0 items-center justify-between">
          <Logo />
          <Link to="/" className="text-[14px] text-muted transition-colors hover:text-fg">
            {auth.backToSite}
          </Link>
        </header>

        <main className="grid flex-1 items-center gap-12 pb-16 pt-4 lg:grid-cols-[1fr_minmax(0,430px)] lg:gap-16 lg:pb-20">
          <aside className="hidden lg:block">
            <p className="depth relative inline-flex h-8 items-center gap-2 rounded-full bg-white/[0.04] px-3 text-[12px] text-muted">
              <span aria-hidden className="round size-1.5 rounded-full bg-accent" />
              {auth.aside.badge}
            </p>
            <h1 className="mt-6 max-w-md text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.03em]">
              {auth.aside.title}
            </h1>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted">{auth.aside.description}</p>
            <ul className="mt-8 flex flex-col gap-3">
              {auth.aside.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[14px] text-muted">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <figure className="depth relative mt-10 max-w-md rounded-card bg-white/[0.03] p-5">
              <blockquote className="text-[14px] leading-relaxed text-fg">“{quote.quote}”</blockquote>
              <figcaption className="mt-3 text-[13px] text-faint">
                {quote.name} · {quote.role}
              </figcaption>
            </figure>
          </aside>

          <div className="depth relative rounded-[28px] bg-surface/85 p-6 shadow-glow backdrop-blur-xl sm:p-8">
            {state === 'done' ? (
              <div className="flex flex-col items-start py-4">
                <span className="grid size-11 place-items-center rounded-full bg-accent-2/15 text-accent-2">
                  <Check className="size-5" />
                </span>
                <h2 className="mt-5 text-[24px] font-semibold tracking-[-0.02em]">{auth.demoTitle}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{auth.demoBody}</p>
                <Button variant="secondary" href="/" className="mt-6">
                  {auth.backToSite}
                </Button>
              </div>
            ) : (
              <>
                <h2 className="text-[26px] font-semibold tracking-[-0.02em]">{copy.title}</h2>
                <p className="mt-2 text-[14px] text-muted">{copy.description}</p>

                <div className="mt-6 grid grid-cols-2 gap-2">
                  {[
                    { label: 'Google', mark: <GoogleMark /> },
                    { label: 'GitHub', mark: <GitHubMark /> },
                  ].map((provider) => (
                    <button
                      key={provider.label}
                      type="button"
                      onClick={() => setSocial(provider.label)}
                      className="depth relative inline-flex h-11 items-center justify-center gap-2 rounded-control bg-white/[0.04] text-[14px] text-fg transition-colors hover:bg-white/[0.08] hover:[--depth-edge:rgb(255_236_224/0.24)]"
                    >
                      {provider.mark}
                      {provider.label}
                    </button>
                  ))}
                </div>
                {social && <p className="mt-2 text-[12px] text-faint">{auth.socialNotice(social)}</p>}

                <div className="my-6 flex items-center gap-3 text-[12px] uppercase tracking-wide text-faint">
                  <span className="h-px flex-1 bg-line" />
                  {auth.divider}
                  <span className="h-px flex-1 bg-line" />
                </div>

                <form onSubmit={submit} className="flex flex-col gap-4">
                  {mode === 'signup' && (
                    <Field id="auth-name" label={auth.fields.name} type="text" name="name" autoComplete="name" required placeholder={auth.placeholders.name} />
                  )}
                  <Field
                    id="auth-email"
                    label={auth.fields.email}
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder={auth.placeholders.email}
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-baseline justify-between">
                      <label htmlFor="auth-password" className={fieldLabel}>
                        {auth.fields.password}
                      </label>
                      {mode === 'signin' && (
                        <button type="button" className="text-[12px] text-muted transition-colors hover:text-fg">
                          {auth.forgot}
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-faint" />
                      <input
                        id="auth-password"
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                        minLength={8}
                        required
                        placeholder={auth.placeholders.password}
                        className={cx(fieldInput, 'pr-12')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                        className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-[10px] text-faint transition-colors hover:bg-white/[0.06] hover:text-fg"
                      >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                  </div>

                  <Button type="submit" size="lg" disabled={state === 'sending'} className="mt-1 w-full">
                    {state === 'sending' ? (
                      <>
                        <Loader2 className="animate-spin" />
                        {auth.sending}
                      </>
                    ) : (
                      <>
                        {copy.submit}
                        <ArrowRight />
                      </>
                    )}
                  </Button>
                </form>

                <p className="mt-4 text-[12px] leading-relaxed text-faint">{auth.demoNotice}</p>
                <p className="mt-5 text-center text-[13px] text-muted">
                  {copy.switchPrompt}{' '}
                  <Link to={copy.switchHref} className="font-medium text-fg underline-offset-4 hover:underline">
                    {copy.switchLabel}
                  </Link>
                </p>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
