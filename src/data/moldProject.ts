/** Caso: cambio de molde — React Native + React (dashboard) + APIs Node.js + TypeScript */

export type MoldImage = {
  src: string
  alt: string
  caption?: string
}

export type MoldSection = {
  id: string
  title: string
  body?: string
  images: MoldImage[]
  /** Solo en secciones sin imágenes o junto a imágenes */
  video?: {
    src: string
    caption?: string
  }
}

export const moldProjectIntro = {
  title: 'Cambio de molde — Inyección',
  lead:
    'App en React Native en planta, dashboard en React y APIs en Node.js con TypeScript, desplegadas con HTTPS, PM2 y Apache en Linux. Báscula industrial vía RS232→USB y socket hacia la handheld.',
  stack: [
    'React Native',
    'React (dashboard)',
    'Node.js + TypeScript',
    'Socket / báscula',
    'PM2 · Apache · Linux',
    'HTTPS + DNS',
  ] as const,
  collectionUrl:
    'https://collection.cloudinary.com/dabo6ynkz/c973aab1a402e9bcbd3badc1e6caa8cb',
}

/** Orden narrativo: contexto → técnico → infra → producción → repos → CRUD → BD */
export const moldProjectSections: MoldSection[] = [
  {
    id: 'executive-summary',
    title: 'Executive summary — contexto del proyecto',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017223/f0df27fd-d6af-4819-9191-5449a7e3dbdc.png',
        alt: 'Executive summary y antecedentes del proyecto',
      },
    ],
  },
  {
    id: 'change-over',
    title: 'Definición de change over',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017242/6c3f1073-c7b1-406d-b877-03b63d6dacb7.png',
        alt: 'Definición de change over',
      },
    ],
  },
  {
    id: 'dashboard-tiempo-real',
    title: 'Monitoreo con dashboard en tiempo real',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017251/7886831d-502f-4303-a61e-7e381cf2c74a.png',
        alt: 'Dashboard de monitoreo en tiempo real',
      },
    ],
  },
  {
    id: 'proceso-planta',
    title: 'El proceso en planta',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017261/88f56d2e-18a6-40b7-96cf-e51445982a4c.png',
        alt: 'Proceso en planta',
      },
    ],
  },
  {
    id: 'trazabilidad-molde',
    title: 'Trazabilidad de molde',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017269/18161fc6-d016-4821-bc22-7adeb6478b35.png',
        alt: 'Trazabilidad de molde',
      },
    ],
  },
  {
    id: 'purge-bascula',
    title: 'Automatic purge confirmation — integración con báscula',
    body:
      'Báscula conectada por RS232 (puerto serial) a USB; en una PC corre un servicio que envía el peso por socket. En la handheld (React Native) se lee ese dato para confirmar la purga y la trazabilidad del peso.',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017271/381c65fb-0503-4833-82cb-92c7d0c8f98d.png',
        alt: 'Flujo de purga automática y lectura de peso',
      },
    ],
  },
  {
    id: 'video-bascula-proceso',
    title: 'Video — proceso de báscula',
    body:
      'Secuencia del peso en planta: lectura desde el servicio conectado a la báscula (RS232/USB) y uso en el flujo de cambio de molde.',
    images: [],
    video: {
      src: 'https://res.cloudinary.com/dabo6ynkz/video/upload/v1775019414/peso_tckcjy.mp4',
      caption: 'Proceso de báscula en tiempo real',
    },
  },
  {
    id: 'codigo-servicio-bascula',
    title: 'Código del servicio de báscula',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017402/e328834c-23b6-4402-b74d-7eb54be7997c.png',
        alt: 'Código del servicio de báscula 1',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017408/1cc516c4-247c-4bfe-a4a7-07579d7fafca.png',
        alt: 'Código del servicio de báscula 2',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017418/f690a7ad-7dae-4ee9-ba4c-922730d2e742.png',
        alt: 'Código del servicio de báscula 3',
      },
    ],
  },
  {
    id: 'pieza-pesada',
    title: 'Pieza pesada — trazabilidad',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017290/5cf5bb4a-539c-44fa-b292-50a06b44b547.png',
        alt: 'Pieza pesada y trazabilidad',
      },
    ],
  },
  {
    id: 'equipo',
    title: 'Equipo del proyecto',
    body: 'Liderazgo técnico y coordinación del proyecto de punta a punta.',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017293/6a3da0b7-434d-4d2e-9337-83e61df8653f.png',
        alt: 'Equipo del proyecto',
      },
    ],
  },
  {
    id: 'https-dns',
    title: 'HTTPS — DNS y certificación',
    body:
      'Dominio configurado con DNS y certificado para exponer las APIs y el dashboard de forma segura.',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017598/669fdefd-3e9c-4394-83b9-d2fd852cfc1e.png',
        alt: 'Configuración DNS y certificado HTTPS',
      },
    ],
  },
  {
    id: 'apache-linux',
    title: 'Apache en Linux — carpetas y virtual hosts',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017431/0d195eb8-4bef-4693-b73f-0e8460514448.png',
        alt: 'Configuración Apache en Linux 1',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017436/79528507-b02b-48d9-b9bb-61f554438e6c.png',
        alt: 'Configuración Apache en Linux 2',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017442/86a1c367-0b9b-473f-950e-1160442e987a.png',
        alt: 'Configuración Apache en Linux 3',
      },
    ],
  },
  {
    id: 'fotos-bascula',
    title: 'Producción — báscula y pesaje de piezas',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017474/ff535afc-503c-453e-8af7-1891f0bfe10c.png',
        alt: 'Báscula en producción 1',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017469/93f85cf3-2896-45f0-b10d-2d81f4f82013.png',
        alt: 'Báscula en producción 2',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017514/0194b7c1-e2e4-486b-b2df-bfd2b145ff8b.png',
        alt: 'Báscula en producción 3',
      },
    ],
  },
  {
    id: 'app-molde-ui',
    title: 'Interfaz de la app de molde en producción',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017537/6de6c945-9266-43cd-a5d8-c0c8f2244b43.png',
        alt: 'Pantalla app molde 1',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017542/a382131c-116d-43c7-b777-11281d5264ea.png',
        alt: 'Pantalla app molde 2',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017546/d456870f-136f-4965-9015-ef06d8e6a919.png',
        alt: 'Pantalla app molde 3',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017551/4038b83b-01ab-487b-943b-9b0c4ba4fd9f.png',
        alt: 'Pantalla app molde 4',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017558/53c0a5d3-0c59-4bda-8274-f1c20d999619.png',
        alt: 'Pantalla app molde 5',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017554/5f3fe093-6fbf-4144-9071-5bf5d08cd485.png',
        alt: 'Pantalla app molde 6',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017562/1ab826f1-a6d3-4dd0-9543-72e74124d27a.png',
        alt: 'Pantalla app molde 7',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017591/613488f9-1b54-4908-b6e4-5f7758093f1a.png',
        alt: 'Pantalla app molde 8',
      },
    ],
  },
  {
    id: 'app-login',
    title: 'Login de la app',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017587/966eda55-d8eb-4118-9d89-45d1cbbc88e3.png',
        alt: 'Pantalla de login de la app',
      },
    ],
  },
  {
    id: 'pm2',
    title: 'PM2 en el servidor — APIs en producción',
    body:
      'Procesos de Node.js administrados con PM2 para que cada despliegue quede estable y observable tras cambios.',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017603/aada73e4-ee3f-4583-9f68-210e7ec7be2f.png',
        alt: 'PM2 en servidor 1',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017607/b3a99401-fccb-4f0c-85a9-277d48b18794.png',
        alt: 'PM2 en servidor 2',
      },
    ],
  },
  {
    id: 'repo-react',
    title: 'Repositorio de la app (React / React Native)',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017616/c64259bf-e9c8-4b7f-b9f1-a8708ef34b27.png',
        alt: 'Repositorio de la aplicación',
      },
    ],
  },
  {
    id: 'backend-pipeline',
    title: 'Backend, builds y UI del repositorio',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017724/ff8204b5-8f5c-4412-b7ee-e5a52d8f2471.png',
        alt: 'Backend del proyecto',
        caption: 'Backend',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017729/b7d5914b-4cac-4c87-bf86-4f3aee7c722b.png',
        alt: 'Pipelines o builds',
        caption: 'Builds',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017732/77190ad7-215e-4514-9831-c3b0d3e54a19.png',
        alt: 'UI del proyecto en el repo',
        caption: 'UI del proyecto',
      },
    ],
  },
  {
    id: 'dashboard-prod',
    title: 'Dashboard en producción',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017769/ffe98a6d-540f-4a36-8404-82952852a7d4.png',
        alt: 'Dashboard en producción',
      },
    ],
  },
  {
    id: 'plan-crud',
    title: 'Carga de plan y CRUD de cambios / moldes',
    body:
      'Pantallas donde cargan el plan de producción y administran el CRUD de cambios o de moldes.',
    images: [
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017790/80b8a9d5-50bd-4273-96f3-288101f1c8ce.png',
        alt: 'Plan y CRUD 1',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017796/bb81ae00-22bc-42c2-ac94-3a2790746df7.png',
        alt: 'Plan y CRUD 2',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017799/43761f02-4e43-4b10-88dd-a85f3a324c27.png',
        alt: 'Plan y CRUD 3',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017811/487c51fe-1c8c-403d-9dc4-f5eeb40e215f.png',
        alt: 'Plan y CRUD 4',
      },
      {
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017817/98a0650e-cca3-4998-99d4-2e47d3354377.png',
        alt: 'Plan y CRUD 5',
      },
    ],
  },
]

/** Modelo de tablas compartido (molde + OLS) — se muestra en la página principal */
export const sharedDatabaseSchema: MoldImage[] = [
  {
    src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017748/d8dc4cf8-1d8a-41f9-b3ae-e79653ef029b.png',
    alt: 'Tablas de la base de datos 1',
  },
  {
    src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775017744/ff7ec98c-8384-4d34-a781-05e33c8e7441.png',
    alt: 'Tablas de la base de datos 2',
  },
]

export const sharedDatabaseSchemaCopy = {
  title: 'Modelo de datos — tablas',
  lead:
    'Mismo esquema de referencia para varios sistemas en planta: el de cambio de molde y el OLS (trazabilidad en línea) comparten este modelo; por eso vive aquí, fuera del caso modal.',
}
