import { book } from '../content'

// Server-side connection to the Calendly API (v2 + Scheduling API). The token
// stays in a Worker secret; the browser only talks to our own /api routes.
export type CalendlyEnv = {
  CALENDLY_TOKEN?: string
  CALENDLY_EVENT_TYPE_URI?: string
}

export class CalendlyApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

const API_BASE = 'https://api.calendly.com'
const WINDOW_DAYS = 14
const CACHE_MS = 10 * 60 * 1000

type EventType = {
  uri: string
  name?: string | null
  duration?: number | null
  scheduling_url?: string | null
  locations?: { kind?: string | null }[] | null
}

type AvailableTime = {
  status?: string
  invitees_remaining?: number
  start_time: string
}

type InviteeResource = {
  uri?: string
  reschedule_url?: string
  cancel_url?: string
}

// Location kinds that Calendly fills by itself. Other kinds need extra input
// from the invitee, so we leave them out.
const HOST_LOCATION_KINDS = new Set([
  'zoom_conference',
  'google_conference',
  'microsoft_teams_conference',
  'webex_conference',
  'gotomeeting_conference',
  'inbound_call',
])

let cachedEventType: { value: EventType; at: number } | null = null

async function request<T>(env: CalendlyEnv, path: string, init?: RequestInit): Promise<T> {
  const token = env.CALENDLY_TOKEN?.trim()
  if (!token) {
    throw new CalendlyApiError(503, 'La agenda no está configurada. Falta el token de Calendly.')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 10_000)
  let response: Response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...(init?.headers as Record<string, string> | undefined),
      },
      signal: controller.signal,
    })
  } catch {
    throw new CalendlyApiError(502, 'No pudimos conectar con Calendly. Inténtalo de nuevo.')
  } finally {
    clearTimeout(timer)
  }

  const data = (await response.json().catch(() => null)) as T | null
  if (!response.ok || !data) {
    if (response.status === 401 || response.status === 403) {
      throw new CalendlyApiError(502, 'Calendly rechazó la conexión. Revisa el token y sus permisos.')
    }
    if (response.status === 404) {
      throw new CalendlyApiError(404, 'No encontramos ese tipo de evento en Calendly.')
    }
    if (response.status === 400 || response.status === 409 || response.status === 422) {
      throw new CalendlyApiError(409, 'Calendly no aceptó la reserva. Prueba con otra hora.')
    }
    throw new CalendlyApiError(502, 'Calendly no respondió bien. Inténtalo de nuevo.')
  }
  return data
}

async function getEventType(env: CalendlyEnv): Promise<EventType> {
  const now = Date.now()
  if (cachedEventType && now - cachedEventType.at < CACHE_MS) return cachedEventType.value

  let eventType: EventType
  const configured = env.CALENDLY_EVENT_TYPE_URI?.trim()
  if (configured) {
    const path = /^https?:\/\//i.test(configured)
      ? new URL(configured).pathname
      : `/event_types/${encodeURIComponent(configured)}`
    const data = await request<{ resource?: EventType }>(env, path)
    if (!data.resource?.uri) throw new CalendlyApiError(404, 'No encontramos ese tipo de evento en Calendly.')
    eventType = data.resource
  } else {
    const me = await request<{ resource?: { uri?: string } }>(env, '/users/me')
    const user = me.resource?.uri
    if (!user) throw new CalendlyApiError(404, 'No encontramos tu usuario de Calendly.')
    const list = await request<{ collection?: EventType[] }>(
      env,
      `/event_types?user=${encodeURIComponent(user)}&active=true`,
    )
    const first = list.collection?.find((item) => item.uri)
    if (!first) throw new CalendlyApiError(404, 'No hay tipos de evento activos en Calendly.')
    eventType = first
  }

  cachedEventType = { value: eventType, at: now }
  return eventType
}

// Free slots for the next two weeks. The browser turns the UTC times into the
// visitor's local time.
export async function listAvailability(env: CalendlyEnv) {
  const eventType = await getEventType(env)
  const start = new Date()
  const end = new Date(start.getTime() + WINDOW_DAYS * 24 * 60 * 60 * 1000)
  const params = new URLSearchParams({
    event_type: eventType.uri,
    start_time: start.toISOString(),
    end_time: end.toISOString(),
  })
  const data = await request<{ collection?: AvailableTime[] }>(env, `/event_type_available_times?${params}`)
  const now = Date.now()
  const slots = (data.collection ?? [])
    .filter((slot) => {
      const when = Date.parse(slot.start_time)
      if (Number.isNaN(when) || when <= now) return false
      if (slot.status && slot.status !== 'available') return false
      return (slot.invitees_remaining ?? 1) > 0
    })
    .map((slot) => slot.start_time)

  return {
    eventType: { name: eventType.name ?? '', duration: eventType.duration ?? null },
    bookingUrl: eventType.scheduling_url ?? null,
    slots,
  }
}

export type BookingBody = {
  startTime?: unknown
  name?: unknown
  email?: unknown
  timezone?: unknown
  answers?: unknown
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateBooking(body: BookingBody | null) {
  const startTime = typeof body?.startTime === 'string' ? body.startTime : ''
  const when = Date.parse(startTime)
  if (!startTime || Number.isNaN(when) || when <= Date.now()) {
    throw new CalendlyApiError(400, 'Elige una hora válida.')
  }

  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  if (name.length < 2 || name.length > 120) {
    throw new CalendlyApiError(400, 'Escribe tu nombre.')
  }

  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    throw new CalendlyApiError(400, 'Escribe un correo válido.')
  }

  const timezone = typeof body?.timezone === 'string' && body.timezone ? body.timezone : 'UTC'
  try {
    new Intl.DateTimeFormat('en', { timeZone: timezone })
  } catch {
    throw new CalendlyApiError(400, 'La zona horaria no es válida.')
  }

  const answers =
    typeof body?.answers === 'object' && body.answers !== null ? (body.answers as Record<string, unknown>) : {}
  const questionsAndAnswers = book.qualifier.questions.map((question, index) => {
    const value = answers[question.id]
    if (typeof value !== 'string' || !question.options.includes(value)) {
      throw new CalendlyApiError(400, 'Responde las tres preguntas antes de agendar.')
    }
    return { question: question.label, answer: value, position: index + 1 }
  })

  return { startTime: new Date(when).toISOString(), name, email, timezone, questionsAndAnswers }
}

// Books the call with POST /invitees. Calendly sends the usual emails,
// calendar invites and workflows, the same as a booking made on its own page.
export async function createBooking(env: CalendlyEnv, body: BookingBody | null) {
  const input = validateBooking(body)
  const eventType = await getEventType(env)
  const locationKind = eventType.locations?.find(
    (location) => location.kind && HOST_LOCATION_KINDS.has(location.kind),
  )?.kind

  const payload = {
    event_type: eventType.uri,
    start_time: input.startTime,
    invitee: { name: input.name, email: input.email, timezone: input.timezone },
    questions_and_answers: input.questionsAndAnswers,
    ...(locationKind ? { location: { kind: locationKind } } : {}),
  }

  const data = await request<{ resource?: InviteeResource }>(env, '/invitees', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  const resource = data.resource ?? {}

  return {
    booked: true,
    inviteeUri: resource.uri ?? null,
    rescheduleUrl: resource.reschedule_url ?? null,
    cancelUrl: resource.cancel_url ?? null,
  }
}

// For tests: forget the cached event type between cases.
export function resetCalendlyCache() {
  cachedEventType = null
}
