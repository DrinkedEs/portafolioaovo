/** +52 + 10 dígitos — mismo número para teléfono y WhatsApp */
const phoneE164Digits = '524499900217'

export const profile = {
  name: 'Alexis Ovaldezo',
  shortTitle:
    'Ingeniero en Sistemas · automatización y software para entornos industriales',
  email: 'alexisovaldezo@gmail.com',
  /** Aguascalientes */
  phoneDisplay: '449 990 0217',
  phoneTel: `+${phoneE164Digits}`,
  whatsappUrl: `https://wa.me/${phoneE164Digits}?text=${encodeURIComponent(
    'Hola Alexis, vi tu portafolio y me gustaría contactarte.',
  )}`,
}

export const hero = {
  eyebrow: `${profile.name} · Ingeniero en Sistemas Computacionales`,
  title: 'Software industrial que opera en producción',
  subtitle:
    'Especializado en automatización y desarrollo para planta: proceso estable, monitoreo en tiempo real y trazabilidad de punta a punta. Liderazgo técnico y stack full stack orientado a resultados.',
}

export const about = {
  title: 'Sobre mí',
  paragraphs: [
    'Ingeniero en Sistemas especializado en automatización y desarrollo de software para entornos industriales, asegurando el funcionamiento alineado al proceso productivo.',
    'Transformo procesos productivos en sistemas digitales eficientes, con monitoreo en tiempo real y trazabilidad completa. He desarrollado e implementado soluciones full stack que impactan directamente en productividad, control y toma de decisiones.',
    'Destaco por mentalidad técnica, visión estratégica y orientación a resultados. Experiencia con estándares en clientes automotrices y sistemas auditados en producción.',
  ],
}

export const highlights = [
  'Integración de IA en producción para detección de color',
  'Sistemas auditados bajo estándares automotrices (clientes como Tesla y Nissan)',
  'Liderazgo del equipo de desarrollo y ciclo de vida completo del software',
]

export const areas = [
  {
    id: 'pintura',
    title: 'Pintura',
    summary: 'Monitoreo de DPR y calidad con dashboards en tiempo real.',
    bullets: [
      'Sistema completo de monitoreo de DPR y calidad: automatización del 100% del cierre de turno y generación de reportes por correo y Excel.',
      'Monitoreo de piezas que entran y salen de las líneas de pintura, con consulta en dashboard (React + Node.js).',
    ],
  },
  {
    id: 'ensamble',
    title: 'Ensamble e inyección — OLS',
    summary: 'Escaneo, validación y trazabilidad conectada a SAP.',
    bullets: [
      'Sistema de escaneo y validación de etiquetas con lógica conectada a poka-yoke: correspondencia pieza–caja con etiqueta seriada de cliente o interna según orden de trabajo.',
      'Impresión de etiquetas de pieza y de caja; integración directa con SAP para inventario de producción, reporte automático y trazabilidad por número de parte.',
      'Registro de defectos y actualizaciones automáticas desde la nube.',
    ],
  },
]

export const featuredProject = {
  slug: 'cambio-molde-inyeccion',
  title: 'Cambio de molde — Inyección',
  short:
    'React Native en planta, dashboard en React y APIs en Node.js con TypeScript. Báscula RS232→USB con servicio por socket; despliegue con HTTPS, PM2 y Apache en Linux. Pulsa el botón para el caso con capturas y video de báscula; el modelo de tablas (compartido con OLS) está fijo en la página.',
  galleryUrl:
    'https://collection.cloudinary.com/dabo6ynkz/c973aab1a402e9bcbd3badc1e6caa8cb',
  tags: [
    'React Native',
    'React · dashboard',
    'Node.js + TypeScript',
    'Socket / báscula',
    'HTTPS · PM2 · Linux',
  ],
}

export const migration = {
  title: 'Migración de datos',
  text:
    'Migré la base de datos de SQL Server a MySQL sobre Linux para reducir costos y optimizar rendimiento.',
}

export const experience = [
  {
    id: 'dev-actual',
    role: 'Ingeniero de desarrollo / Ingeniero en Sistemas',
    org: 'Entorno industrial — producción',
    period: 'Septiembre 2024 – Actualidad',
    highlights: [
      'Desarrollo full stack: C# / .NET, C/C++, Node.js, TypeScript, JavaScript.',
      'Frontends web y móvil: React, React Native; APIs REST.',
      'Datos e infra: MySQL, SQL Server, AWS, Linux.',
      'Integración SAP, arquitectura de software, automatización industrial, trazabilidad y monitorización.',
      'Conocimiento de Angular v17, HTML/CSS, PHP; Python.',
      'Liderazgo técnico en proyectos que operan en planta.',
    ],
  },
  {
    id: 'neveria',
    role: 'Negocio familiar — Nevería El Popo',
    org: 'Atención y operación',
    period: 'Experiencia complementaria',
    highlights: [
      'Atención directa a clientes con servicio ágil y experiencia positiva.',
      'Manejo de caja y cobro en efectivo; control y registro de ventas.',
      'Preparación y servicio de productos con estándares de calidad e higiene.',
      'Apoyo en limpieza, orden y operación general del negocio.',
      'Habilidades en trato con clientes, responsabilidad operativa y trabajo bajo presión.',
    ],
  },
] as const

export const education = [
  {
    id: 'uaa',
    title: 'Ingeniería en Sistemas Computacionales',
    school: 'Universidad Autónoma de Aguascalientes',
    period: '2021 – 2025',
    detail: 'Técnico en Programación (formación previa afín).',
  },
  {
    id: 'cbtis',
    title: 'Bachillerato técnico',
    school: 'CBTis No. 168 "Francisco I. Madero"',
    period: '2018 – 2021',
  },
] as const

export const socialService = {
  title: 'Servicio social — UAA · Laboratorios de cómputo',
  periods: [
    'Enero 2020 – Marzo 2020',
    'Julio 2024 – Febrero 2025',
  ],
  bullets: [
    'Soporte técnico a equipos de laboratorio.',
    'Formateo y configuración de equipos; clonación de discos y estandarización de sistemas.',
    'Instalación de software y mantenimiento preventivo.',
    'Atención a incidencias de estudiantes y personal académico.',
  ],
} as const

export const languages = ['Inglés intermedio'] as const

export const stack = [
  'C# / .NET',
  'C / C++',
  'Node.js',
  'TypeScript',
  'JavaScript',
  'React',
  'React Native',
  'API REST',
  'MySQL',
  'SQL Server',
  'AWS',
  'Angular v17 (conocimiento)',
  'HTML / CSS',
  'PHP (conocimiento)',
  'Python',
  'Linux',
  'Integración SAP',
  'Arquitectura de software',
  'Automatización industrial',
  'Trazabilidad / monitorización',
  'Liderazgo técnico',
] as const

/** Texto visible: este sitio es web con React+TS; RN es para apps en planta */
export const siteTechNote =
  'Este portafolio es una aplicación web desarrollada con React y TypeScript (Vite). En planta, las apps operativas incluyen React Native; aquí el stack del sitio es React + TypeScript.'

export const olsPinturaSpotlight = {
  title: 'Pintura, GP12 y OLS',
  lead:
    'Aquí va el recorrido completo: dashboards de pintura, reportes automáticos por correo al cierre de turno, inspección GP12, y el OLS (el mismo software en estación) integrado a PLC, SAP HANA y MySQL — con etiquetado dinámico, validación de material en SAP, despliegue en Linux, videos de línea, proyecto Tesla retrabajo y visión artificial + IA para color y one-piece flow. Complementa al caso de inyección (cambio de molde) que abres en el otro modal.',
}

export type NavEntry =
  | { kind: 'link'; href: string; label: string }
  | { kind: 'molde'; label: string }
  | { kind: 'ols'; label: string }

export const navEntries: NavEntry[] = [
  { kind: 'link', href: '#inicio', label: 'Inicio' },
  { kind: 'link', href: '#sobre-mi', label: 'Sobre mí' },
  { kind: 'link', href: '#proyectos', label: 'Proyectos' },
  { kind: 'molde', label: 'Caso molde' },
  { kind: 'link', href: '#molde-bd', label: 'Tablas BD' },
  { kind: 'link', href: '#areas', label: 'Áreas' },
  { kind: 'link', href: '#ols-pintura', label: 'OLS' },
  { kind: 'ols', label: 'Abrir OLS' },
  { kind: 'link', href: '#experiencia', label: 'Experiencia' },
  { kind: 'link', href: '#formacion', label: 'Formación' },
  { kind: 'link', href: '#stack', label: 'Stack' },
  { kind: 'link', href: '#contacto', label: 'Contacto' },
]
