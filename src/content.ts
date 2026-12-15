// Todos los textos viven aquí, para poder cambiar el tema de la página sin
// tocar el diseño. Las secciones leen de este archivo; quita una sección
// borrándola de src/pages/LandingPage.tsx.
//
// El sitio es una landing page B2B de alta conversión: el tráfico llega desde
// redes sociales, ve un Mini-VSL, responde preguntas de calificación y agenda
// una llamada en Calendly.

export const brand = {
  name: 'Tu Empresa',
  tagline: 'Landing pages B2B que convierten tráfico social en llamadas',
}

export const nav = {
  links: [
    { label: 'Qué incluye', href: '#features' },
    { label: 'Cómo funciona', href: '#how' },
    { label: 'Resultados', href: '#customers' },
    { label: 'Preguntas', href: '#faq' },
  ],
  book: { label: 'Agendar llamada', href: '/book' },
}

export const hero = {
  badge: 'Landing pages B2B de alta conversión',
  title: ['Tu tráfico de redes', 'se convierte en llamadas'],
  highlight: 'llamadas',
  description:
    'Tú entregas la estructura, los copys, el diseño y los vídeos. Yo hago la ejecución técnica: una landing rápida, perfecta en móvil, con un Mini-VSL fluido y tu agenda de Calendly con preguntas de calificación.',
  primary: { label: 'Ver el vídeo y agendar', href: '/book' },
  secondary: { label: 'Ver qué incluye', href: '#features' },
  footnote: 'Mini-VSL de 90 segundos. Tres preguntas de calificación. Llamada de 15 minutos.',
}

export const logos = ['Northwind', 'Vertex', 'Lumen', 'Halcyon', 'Fathom', 'Orbital', 'Meridian', 'Quill']

export const features = {
  eyebrow: 'Qué incluye',
  title: 'Todo listo para convertir tráfico social en llamadas',
  description: 'Cada pieza está pensada para una sola cosa: que el visitante vea tu Mini-VSL y agende sin fricción.',
  items: [
    {
      key: 'vsl',
      title: 'Mini-VSL que se ve fluido',
      description: 'Se carga solo cuando hace falta y usa los controles nativos del móvil. Sin cortes ni esperas.',
      span: 2,
    },
    {
      key: 'mobile',
      title: 'Diseño 100% móvil',
      description: 'Textos cortos, botones grandes y la llamada a la acción siempre a un toque.',
      span: 1,
    },
    {
      key: 'calendar',
      title: 'Agenda con Calendly',
      description: 'El calendario se abre dentro de la página, sin pestañas nuevas ni distracciones.',
      span: 1,
    },
    {
      key: 'form',
      title: 'Preguntas de calificación',
      description: 'Tres respuestas viajan con la reserva a Calendly, así llegas a la llamada con contexto.',
      span: 2,
    },
  ],
}

export const steps = {
  eyebrow: 'Cómo funciona',
  title: 'Del clic en redes a la llamada agendada',
  items: [
    {
      title: 'Entra desde redes sociales',
      description: 'Abre una página ligera que carga en segundos, también con datos móviles.',
    },
    {
      title: 'Mira el Mini-VSL',
      description: 'En 90 segundos entiende qué ofreces, para quién es y qué pasa después.',
    },
    {
      title: 'Responde y agenda',
      description: 'Contesta tres preguntas de calificación y elige la hora en Calendly.',
    },
  ],
}

export const metrics: { value: number; label: string; suffix?: string; decimals?: number }[] = [
  { value: 100, suffix: '%', label: 'Optimizada para móvil' },
  { value: 90, suffix: ' s', label: 'Duración del Mini-VSL' },
  { value: 3, label: 'Preguntas de calificación' },
  { value: 15, suffix: ' min', label: 'Llamada de diagnóstico' },
]

export const testimonials = {
  eyebrow: 'Resultados',
  title: 'Empresas B2B que cambiaron clics por llamadas',
  items: [
    {
      quote:
        'Antes perdíamos a la gente entre el anuncio y el formulario. Con el Mini-VSL y las preguntas, cada llamada empieza con el prospecto ya informado.',
      name: 'Marta Segura',
      role: 'Directora Comercial, Northwind',
      hue: 250,
    },
    {
      quote: 'La página carga al instante en el móvil. Eso se nota: la gente ve el vídeo entero y agenda sin escribirnos antes.',
      name: 'Daniel Okafor',
      role: 'Fundador, Vertex',
      hue: 170,
    },
    {
      quote: 'Las preguntas de Calendly nos ahorran media hora por llamada. Solo hablamos con empresas que encajan.',
      name: 'Sofía Marín',
      role: 'Responsable de Marketing, Lumen',
      hue: 20,
    },
    {
      quote: 'Teníamos todo el contenido, pero tardábamos semanas en publicarlo. Con la ejecución técnica estuvo listo en días.',
      name: 'Jonas Weber',
      role: 'CEO, Halcyon',
      hue: 300,
    },
    {
      quote: 'El vídeo se reproduce fluido incluso con mala cobertura. Ya no recibimos mensajes preguntando cómo funciona.',
      name: 'Priya Natarajan',
      role: 'Directora de Ventas, Fathom',
      hue: 120,
    },
    {
      quote: 'Es la primera landing que mis comerciales quieren compartir por WhatsApp.',
      name: 'Lucas Ferreira',
      role: 'Socio, Orbital',
      hue: 40,
    },
  ],
}

export const faq = {
  title: 'Preguntas frecuentes',
  items: [
    {
      q: '¿Qué necesito entregar para empezar?',
      a: 'La estructura, los copys, el diseño visual y los vídeos. Si falta algo, te digo justo qué necesito antes de montar la página.',
    },
    {
      q: '¿Cuánto tarda la ejecución?',
      a: 'Cuando el material está listo, la landing se publica en pocos días. Primero revisas una versión de prueba y luego sale a producción.',
    },
    {
      q: '¿Cómo funciona el Mini-VSL en móvil?',
      a: 'Se abre con un toque y usa los controles del propio teléfono. El vídeo solo se descarga cuando la persona pulsa reproducir, así la página carga rápido.',
    },
    {
      q: '¿Cómo se conectan las preguntas con Calendly?',
      a: 'La página usa la API de Calendly. Las horas libres y la reserva van por la API, y las tres respuestas se guardan como preguntas y respuestas de la reserva en Calendly.',
    },
    {
      q: '¿Dónde pongo mi enlace de Calendly y mi vídeo?',
      a: 'Todo vive en un archivo de configuración. Puedes cambiar el vídeo, los textos, las preguntas y el enlace sin tocar el diseño.',
    },
    {
      q: '¿Puedo cambiar textos o vídeos después de publicar?',
      a: 'Sí. Los cambios se hacen en ese mismo archivo y la página se actualiza en minutos.',
    },
  ],
}

export const cta = {
  title: '¿Listo para que tu tráfico social agende llamadas?',
  description: 'Mira el Mini-VSL, responde las tres preguntas y elige la hora de tu llamada.',
  button: 'Agendar llamada',
  href: '/book',
}

// La página de reserva: un Mini-VSL, tres preguntas y el calendario de
// Calendly incrustado. Cambia book.video.src y book.calendar.url para
// publicarla.
export const book = {
  backToSite: 'Volver al sitio',
  badge: 'Mini-VSL + llamada de 15 minutos',
  title: 'Mira cómo funciona en 90 segundos',
  description: 'Mira el vídeo corto, responde tres preguntas y elige la hora que te venga bien.',
  video: {
    src: 'https://mdn.github.io/shared-assets/videos/flower.mp4',
    duration: '1:30',
    note: 'Vídeo de ejemplo. Cámbialo por tu Mini-VSL.',
    playLabel: 'Reproducir el Mini-VSL',
    loading: 'Cargando el vídeo…',
    error: 'El vídeo no se pudo reproducir. Revisa tu conexión e inténtalo de nuevo.',
  },
  qualifier: {
    eyebrow: 'Paso 1 de 2',
    title: 'Tres preguntas rápidas',
    description: 'Tus respuestas viajan con la reserva, así la llamada empieza donde tú estás.',
    cta: 'Continuar al calendario',
    hint: 'Responde las tres para abrir el calendario.',
    questions: [
      {
        id: 'size',
        label: '¿Cómo de grande es tu equipo?',
        options: ['1–10 personas', '11–50 personas', '51–200 personas', 'Más de 200'],
      },
      {
        id: 'need',
        label: '¿Qué necesitas ahora mismo?',
        options: ['Una landing B2B nueva', 'Mejorar la que ya tengo', 'Mini-VSL + agenda'],
      },
      {
        id: 'when',
        label: '¿Cuándo quieres publicarla?',
        options: ['En 2 semanas', 'Este mes', 'Más adelante'],
      },
    ],
  },
  calendar: {
    eyebrow: 'Paso 2 de 2',
    title: 'Elige una hora',
    description: '15 minutos por videollamada. Sin diapositivas ni presión.',
    emptyTitle: 'El calendario se abre aquí',
    emptyBody: 'Responde las tres preguntas y las horas aparecerán en este sitio.',
    // 'api' reserva por la API REST de Calendly (necesita CALENDLY_TOKEN en
    // el Worker). 'iframe' muestra el calendario incrustado de Calendly.
    // El visitante puede cambiar entre las dos opciones con las pestañas.
    mode: 'api' as 'api' | 'iframe',
    tabsLabel: 'Forma de reservar',
    tabs: {
      api: 'Reserva con API',
      iframe: 'Calendario Calendly',
    },
    loading: 'Cargando el calendario…',
    error: 'El calendario no se pudo cargar.',
    useEmbedded: 'Ver el calendario aquí',
    loadingSlots: 'Buscando horas disponibles…',
    loadError: 'No pudimos cargar las horas disponibles.',
    retry: 'Reintentar',
    noSlots: 'No hay horas libres en los próximos días. Prueba de nuevo más tarde.',
    pickDate: 'Elige un día',
    pickTime: 'Elige una hora',
    hourSingular: 'hora',
    hourPlural: 'horas',
    formTitle: 'Tus datos',
    nameLabel: 'Nombre y apellidos',
    namePlaceholder: 'Ana García',
    emailLabel: 'Correo de trabajo',
    emailPlaceholder: 'ana@empresa.com',
    submit: 'Confirmar llamada',
    submitting: 'Confirmando…',
    invalidName: 'Escribe tu nombre.',
    invalidEmail: 'Escribe un correo válido.',
    pickTimeFirst: 'Elige una hora primero.',
    bookingError: 'No pudimos confirmar la llamada. Prueba con otra hora.',
    successTitle: 'Llamada agendada',
    successBody: 'Te enviamos la confirmación por correo con el enlace de la videollamada.',
    reschedule: 'Reagendar',
    cancel: 'Cancelar cita',
    // Enlace público de tu página de Calendly. Se usa como respaldo si la API
    // falla. La reserva normal va por la API de Calendly.
    url: 'https://calendly.com/your-company/intro-call',
    openInNewTab: 'Abrir Calendly en otra pestaña',
  },
  next: {
    title: 'Qué pasa en la llamada',
    items: [
      { title: 'Revisamos tu oferta', body: 'Vemos a quién vendes y qué quieres que haga el visitante.' },
      { title: 'Dibujamos el embudo', body: 'Del clic en redes al Mini-VSL y a la agenda, paso a paso.' },
      { title: 'Te vas con un plan', body: 'Una lista corta de pasos y plazos, trabajemos juntos o no.' },
    ],
  },
}

// Pantalla que aparece si una página no se puede cargar, por ejemplo cuando
// un trozo del build viejo ya no existe y la recarga automática no lo arregla.
export const errorScreen = {
  title: 'No pudimos cargar la página',
  description: 'El archivo de esta página no llegó. Suele pasar cuando publicamos una versión nueva mientras la anterior sigue abierta.',
  reload: 'Recargar la página',
  home: 'Ir al inicio',
}

export const footer = {
  blurb: 'Landing pages B2B que convierten tráfico social en llamadas calificadas.',
  columns: [
    { title: 'Servicio', links: ['Mini-VSL', 'Agenda con Calendly', 'Diseño móvil', 'Cómo funciona'] },
    { title: 'Empresa', links: ['Sobre mí', 'Proyectos', 'Contacto', 'Prensa'] },
    { title: 'Recursos', links: ['Guía de lanzamiento', 'Plantillas', 'Preguntas frecuentes', 'Estado'] },
    { title: 'Legal', links: ['Privacidad', 'Términos', 'Cookies', 'Aviso legal'] },
  ],
  legal: `© ${new Date().getFullYear()} Tu Empresa, S.L.`,
}
