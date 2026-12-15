import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

import { CalendlyApiError, createBooking, listAvailability, type BookingBody } from './calendly'

// The Worker in front of the static site. Add API routes here; everything
// else falls through to the built assets (single-page-application mode).
type Env = {
  ASSETS: Fetcher
  CALENDLY_TOKEN?: string
  CALENDLY_EVENT_TYPE_URI?: string
}

const app = new Hono<{ Bindings: Env }>()

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'La petición es demasiado grande.' }, 413) }))

function calendlyError(error: unknown) {
  if (error instanceof CalendlyApiError) {
    return { error: error.message, status: error.status }
  }
  console.error(error)
  return { error: 'Ocurrió un error inesperado. Inténtalo de nuevo.', status: 500 }
}

app.get('/api/health', (c) => c.json({ ok: true }))

// Calendly integration. The browser calls these routes; the Worker talks to
// the Calendly API with the secret token.
app.get('/api/calendly/availability', async (c) => {
  try {
    return c.json(await listAvailability(c.env))
  } catch (error) {
    const { error: message, status } = calendlyError(error)
    return c.json({ error: message }, status as 400)
  }
})

app.post('/api/calendly/bookings', async (c) => {
  const body = await c.req.json<BookingBody>().catch(() => null)
  try {
    return c.json(await createBooking(c.env, body), 201)
  } catch (error) {
    const { error: message, status } = calendlyError(error)
    return c.json({ error: message }, status as 400)
  }
})

// Newsletter / waitlist capture. Wire this to your email provider or a D1
// table; it currently just acknowledges the address.
app.post('/api/subscribe', async (c) => {
  const body = await c.req.json<{ email?: unknown }>().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return c.json({ error: 'Escribe un correo electrónico válido.' }, 400)
  }
  return c.json({ ok: true, demo: true })
})

app.all('/api/*', (c) => c.json({ error: 'No encontrado.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
