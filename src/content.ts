// Todos los textos viven aquí, para poder cambiar el tema de la página sin
// tocar el diseño. Las secciones leen de este archivo; quita una sección
// borrándola de src/pages/LandingPage.tsx.

export const brand = {
  name: 'Tu Empresa',
  tagline: 'El espacio tranquilo para equipos que entregan',
}

export const nav = {
  links: [
    { label: 'Producto', href: '#features' },
    { label: 'Cómo funciona', href: '#how' },
    { label: 'Clientes', href: '#customers' },
    { label: 'Precios', href: '#pricing' },
  ],
  book: { label: 'Reservar llamada', href: '/book' },
  signIn: { label: 'Iniciar sesión', href: '/signin' },
  cta: { label: 'Empezar', href: '/signup' },
}

export const hero = {
  badge: 'Ahora en beta pública',
  title: ['Planifica y entrega', 'desde un lugar tranquilo'],
  highlight: 'tranquilo',
  description:
    'Hoja de ruta, trabajo y conversaciones en el mismo sitio. Menos pestañas, menos reuniones y un equipo que siempre sabe qué importa esta semana.',
  primary: { label: 'Empieza gratis', href: '/signup' },
  secondary: { label: 'Ver cómo funciona', href: '#how' },
  footnote: 'Gratis hasta 10 personas. Sin tarjeta.',
}

export const logos = ['Northwind', 'Vertex', 'Lumen', 'Halcyon', 'Fathom', 'Orbital', 'Meridian', 'Quill']

export const features = {
  eyebrow: 'Todo en un solo lugar',
  title: 'Hecho para cómo trabajan los equipos de hoy',
  description: 'Cada pieza es simple por sí sola. Juntas sustituyen a un montón de herramientas.',
  items: [
    {
      key: 'collab',
      title: 'Trabaja en equipo en tiempo real',
      description: 'Presencia, cursores y comentarios en cada documento y tablero.',
      span: 2,
    },
    {
      key: 'automation',
      title: 'Automatiza lo repetitivo',
      description: 'Asigna, reparte y avisa con reglas escritas en lenguaje normal.',
      span: 1,
    },
    {
      key: 'analytics',
      title: 'Mira el avance de un vistazo',
      description: 'Paneles en vivo que se actualizan mientras avanza el trabajo.',
      span: 1,
    },
    {
      key: 'integrations',
      title: 'Conecta con tus herramientas',
      description: 'GitHub, Slack, Figma, Linear y 60 más, listos en un clic.',
      span: 2,
    },
  ],
}

export const steps = {
  eyebrow: 'Cómo funciona',
  title: 'En marcha antes de comer',
  items: [
    {
      title: 'Importa lo que ya tienes',
      description: 'Trae proyectos de Jira, Notion o una hoja de cálculo. Guardamos el historial.',
    },
    {
      title: 'Da forma a la semana',
      description: 'Convierte objetivos en un plan corto y visible que todos ven y asumen.',
    },
    {
      title: 'Entrega y aprende',
      description: 'Las novedades se escriben solas a partir del trabajo. Revisa, ajusta y repite.',
    },
  ],
}

export const showcase = {
  eyebrow: 'Un espacio, muchas vistas',
  title: 'El mismo trabajo, a tu manera',
  tabs: [
    {
      key: 'inbox',
      title: 'Bandeja de entrada',
      description: 'Un solo flujo con lo que te necesita, ordenado por importancia.',
    },
    {
      key: 'board',
      title: 'Tablero',
      description: 'Arrastra el trabajo por etapas. Los límites y responsables siguen a la vista.',
    },
    {
      key: 'report',
      title: 'Informes',
      description: 'Velocidad, tiempo de ciclo y riesgo sin montar una hoja de cálculo.',
    },
  ],
}

export const metrics = [
  { value: 12000, suffix: '+', label: 'Equipos en la plataforma' },
  { value: 4.9, decimals: 1, label: 'Valoración media' },
  { value: 38, suffix: '%', label: 'Menos reuniones de estado' },
  { value: 99.99, decimals: 2, suffix: '%', label: 'Disponibilidad últimos 12 meses' },
]

export const testimonials = {
  eyebrow: 'Clientes',
  title: 'Los equipos que cambian rara vez vuelven atrás',
  items: [
    {
      quote:
        'Sustituimos cuatro herramientas en una semana. Lo raro fue el silencio que quedó después. La gente por fin sabe en qué trabajar.',
      name: 'Maya Chen',
      role: 'Responsable de Operaciones, Northwind',
      hue: 250,
    },
    {
      quote: 'Solo las automatizaciones ahorran a mi equipo un día entero cada semana. Se configuran una vez y te olvidas de ellas.',
      name: 'Daniel Okafor',
      role: 'Responsable de Ingeniería, Vertex',
      hue: 170,
    },
    {
      quote: 'Lo abro, veo la semana, lo cierro. Esa es toda la revisión. Es la primera herramienta de planificación que no me molesta.',
      name: 'Sofia Marin',
      role: 'Responsable de Producto, Lumen',
      hue: 20,
    },
    {
      quote: 'Los informes me costaban medio viernes. Ahora dirección lee una página en vivo y hace mejores preguntas.',
      name: 'Jonas Weber',
      role: 'Director de Entrega, Halcyon',
      hue: 300,
    },
    {
      quote: 'Formar a alguien nuevo pasó de dos semanas de contexto a dos días. Todo lo que necesita ya está en el espacio de trabajo.',
      name: 'Priya Natarajan',
      role: 'Vicepresidenta de Ingeniería, Fathom',
      hue: 120,
    },
    {
      quote: 'Rápido, centrado y muy bien diseñado. No estorba, y es el mayor halago que puedo dar a un programa.',
      name: 'Lucas Ferreira',
      role: 'Fundador, Orbital',
      hue: 40,
    },
  ],
}

export const pricing = {
  eyebrow: 'Precios',
  title: 'Precios simples que crecen contigo',
  description: 'Empieza gratis. Cambia de plan cuando crezca el equipo.',
  yearlyNote: 'Dos meses gratis',
  tiers: [
    {
      name: 'Inicial',
      monthly: 0,
      yearly: 0,
      description: 'Para equipos pequeños que se organizan.',
      cta: 'Empieza gratis',
      features: ['Hasta 10 personas', 'Proyectos ilimitados', 'Tableros y documentos', 'Soporte de la comunidad'],
    },
    {
      name: 'Equipo',
      monthly: 12,
      yearly: 10,
      description: 'Para equipos que necesitan automatizar e informar.',
      cta: 'Prueba 14 días gratis',
      popular: true,
      features: [
        'Todo lo de Inicial',
        'Automatizaciones y reglas',
        'Informes y objetivos en vivo',
        'Invitados y acceso para clientes',
        'Soporte prioritario',
      ],
    },
    {
      name: 'Empresa',
      monthly: 24,
      yearly: 20,
      description: 'Para organizaciones con necesidades de seguridad.',
      cta: 'Habla con ventas',
      features: [
        'Todo lo de Equipo',
        'SSO y SCIM',
        'Registro de auditoría y residencia de datos',
        'Roles personalizados',
        'Gestor de éxito dedicado',
      ],
    },
  ],
}

export const faq = {
  title: 'Preguntas, respondidas',
  items: [
    {
      q: '¿Puedo importar datos de las herramientas que ya uso?',
      a: 'Sí. Los importadores de un clic cubren Jira, Asana, Trello, Notion y Linear, y la importación de CSV cubre el resto. Los comentarios, los adjuntos y el historial vienen con el trabajo.',
    },
    {
      q: '¿Hay un plan gratis?',
      a: 'El plan Inicial es gratis hasta 10 personas y con proyectos ilimitados. No es una prueba y no caduca.',
    },
    {
      q: '¿Cómo funciona el cobro de los invitados?',
      a: 'Los invitados y clientes son gratis en los planes Equipo y Empresa. Solo pagas por las personas que pueden editar.',
    },
    {
      q: '¿Dónde se guardan mis datos?',
      a: 'En la región que elijas al registrarte, cifrados en reposo y en tránsito. Los planes Empresa pueden fijar los datos en la UE o en EE. UU.',
    },
    {
      q: '¿Puedo cancelar cuando quiera?',
      a: 'Sí. Baja de plan o cancela desde la configuración de facturación y tu espacio de trabajo sigue siendo legible para siempre.',
    },
    {
      q: '¿Hay descuentos para startups u ONG?',
      a: 'Sí. Las startups que cumplen los requisitos tienen el plan Equipo gratis durante un año, y las ONG el 50% en todos los planes.',
    },
  ],
}

export const cta = {
  title: 'Dale a tu equipo una semana más tranquila',
  description: 'Únete a miles de equipos que planifican y entregan desde un solo lugar.',
  placeholder: 'tu@empresa.com',
  button: 'Solicita acceso',
  success: 'Demo completada. No se guardó ninguna suscripción.',
}

export const auth = {
  backToSite: 'Volver al sitio',
  divider: 'o',
  sending: 'Un momento…',
  forgot: '¿Olvidaste la contraseña?',
  demoNotice: 'Página de demo. No se crea ninguna cuenta ni se envían datos.',
  demoTitle: 'Revisa tu correo',
  demoBody: 'Esto es una demo, así que no se envió ningún correo. Conecta un proveedor de autenticación para usar estas páginas de verdad.',
  socialNotice: (provider: string) => `El acceso con ${provider} no está conectado en esta demo.`,
  fields: { name: 'Nombre completo', email: 'Correo de trabajo', password: 'Contraseña' },
  placeholders: { name: 'Ada Lovelace', email: 'tu@empresa.com', password: 'Mínimo 8 caracteres' },
  signIn: {
    title: 'Bienvenido de nuevo',
    description: 'Inicia sesión y sigue donde lo dejó tu equipo.',
    submit: 'Iniciar sesión',
    switchPrompt: '¿Es tu primera vez?',
    switchLabel: 'Crea una cuenta',
    switchHref: '/signup',
  },
  signUp: {
    title: 'Crea tu cuenta',
    description: 'Gratis hasta 10 personas. Sin tarjeta.',
    submit: 'Crear cuenta',
    switchPrompt: '¿Ya tienes una cuenta?',
    switchLabel: 'Inicia sesión',
    switchHref: '/signin',
  },
  aside: {
    badge: 'Ahora en beta pública',
    title: 'Una semana más tranquila empieza en un solo espacio',
    description: 'Hoja de ruta, trabajo y conversaciones en el mismo sitio. Menos pestañas, menos reuniones y un equipo que sabe qué importa.',
    points: ['Gratis hasta 10 personas', 'Importa desde Jira, Notion y Linear', 'Sin tarjeta para empezar'],
  },
}

// La página de reserva: un vídeo corto, tres preguntas y el calendario de
// Calendly incrustado. Cambia book.video.src y book.calendar.url para
// publicarla.
export const book = {
  backToSite: 'Volver al sitio',
  badge: 'Llamada de 15 minutos',
  title: 'Mira el espacio de trabajo en 90 segundos',
  description: 'Mira el vídeo corto, responde tres preguntas y elige la hora que te venga bien.',
  video: {
    src: 'https://mdn.github.io/shared-assets/videos/flower.mp4',
    duration: '1:30',
    note: 'Vídeo de ejemplo. Cámbialo por tu Mini-VSL.',
    playLabel: 'Reproducir el vídeo',
  },
  qualifier: {
    eyebrow: 'Paso 1 de 2',
    title: 'Tres preguntas rápidas',
    description: 'Tus respuestas viajan con la reserva, así la llamada empieza donde tú estás.',
    cta: 'Continuar al calendario',
    hint: 'Responde las tres para abrir el calendario.',
    questions: [
      {
        id: 'team',
        label: '¿Cómo de grande es tu equipo?',
        options: ['1–10 personas', '11–50 personas', '51–200 personas', 'Más de 200'],
      },
      {
        id: 'goal',
        label: '¿Qué quieres arreglar primero?',
        options: ['Planificar la semana', 'Automatizar lo repetitivo', 'Informar a dirección'],
      },
      {
        id: 'when',
        label: '¿Cuándo quieres empezar?',
        options: ['Esta semana', 'Este mes', 'Solo mirando'],
      },
    ],
  },
  calendar: {
    eyebrow: 'Paso 2 de 2',
    title: 'Elige una hora',
    description: '15 minutos por videollamada. Sin diapositivas ni presión.',
    loading: 'Cargando el calendario…',
    error: 'El calendario no se pudo cargar. Ábrelo en otra pestaña.',
    loadingHint: 'Suele tardar un segundo en el móvil.',
    emptyTitle: 'El calendario se abre aquí',
    emptyBody: 'Responde las tres preguntas y las horas aparecerán en este sitio.',
    // Pon aquí tu enlace de Calendly. Las respuestas rellenan a1, a2 y a3,
    // las preguntas personalizadas de tu tipo de evento.
    url: 'https://calendly.com/your-company/intro-call',
  },
  next: {
    title: 'Qué pasa en la llamada',
    items: [
      { title: 'Vemos tu semana', body: 'Nos enseñas cómo se mueve el trabajo hoy, en dos minutos.' },
      { title: 'Dibujamos un flujo', body: 'Lo montamos en el espacio de trabajo mientras hablamos.' },
      { title: 'Te vas con un plan', body: 'Una lista corta de pasos, compres o no.' },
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
  blurb: 'Un espacio tranquilo para equipos que entregan.',
  columns: [
    { title: 'Producto', links: ['Funciones', 'Integraciones', 'Novedades', 'Precios', 'Seguridad'] },
    { title: 'Empresa', links: ['Sobre nosotros', 'Empleo', 'Blog', 'Prensa', 'Contacto'] },
    { title: 'Recursos', links: ['Documentación', 'Guías', 'Plantillas', 'Comunidad', 'Estado'] },
    { title: 'Legal', links: ['Privacidad', 'Términos', 'Cookies', 'Licencias'] },
  ],
  legal: `© ${new Date().getFullYear()} Tu Empresa, S.L.`,
}
