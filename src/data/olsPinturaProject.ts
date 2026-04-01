/** Pintura (dashboards) + GP12 + OLS — capturas y videos */

export type OlsMediaItem =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'video'; src: string; alt: string }

export type OlsSection = {
  id: string
  title: string
  body?: string
  media: OlsMediaItem[]
}

export const olsPinturaIntro = {
  title: 'Pintura, GP12 y OLS',
  lead:
    'Conjunto de sistemas en producción: dashboards de pintura y DPR, reportes automáticos al cierre de turno, inspección GP12 y el OLS (misma base de software) con estaciones en línea, integración a PLC, SAP HANA y MySQL, etiquetado seriado, poka-yoke y visión artificial para color y trazabilidad (incl. proyectos Tesla / Nissan).',
  closingNote:
    'El OLS se despliega de forma ágil en estaciones; concentra PPA, defectos, señales PLC y poka-yoke, con logs de impresión y reimpresión que alimentan SAP. En paralelo, el caso de inyección (cambio de molde) cubre báscula, app y dashboard en la misma filosofía de trazabilidad en planta.',
  stack: [
    'React · Node.js',
    'PLC / señales',
    'SAP HANA',
    'MySQL',
    'GP12 / calidad',
    'Visión + IA color',
  ] as const,
}

export const olsPinturaSections: OlsSection[] = [
  {
    id: 'dash-pintura',
    title: 'Dashboards — pintura y monitoreo en planta',
    body:
      'Vistas en tiempo real del proceso en pintura: seguimiento de líneas, DPR y consulta operativa.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774994278/7d1919fe-f35f-4524-96dd-101a81253c0a.png',
        alt: 'Dashboard pintura 1',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774994940/8346d735-c7d4-4989-908a-9e36303a07ae.png',
        alt: 'Dashboard pintura 2',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774994957/1c9d097b-cf28-4fc2-8cfc-b49af893424d.png',
        alt: 'Dashboard pintura 3',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995117/15b3a809-5827-4384-9bac-fcca966afaec.png',
        alt: 'Dashboard pintura 4',
      },
    ],
  },
  {
    id: 'reportes-correo',
    title: 'Reportes por correo — cierre de turno',
    body:
      'Al cierre de turno se generan y envían reportes automáticamente por correo (resumen operativo para supervisión).',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775020054/abecb784-ed37-48ab-9ac8-b4c453fa1f01.png',
        alt: 'Reporte por correo cierre de turno 1',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775020087/4a2a9367-c45f-4f45-a613-cc1daf9cd7a7.png',
        alt: 'Reporte por correo cierre de turno 2',
      },
    ],
  },
  {
    id: 'gp12',
    title: 'GP12 — inspección de calidad (pintura)',
    body:
      'Pantallas de inspección de calidad tipo GP12 en el contexto de pintura.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995117/15b3a809-5827-4384-9bac-fcca966afaec.png',
        alt: 'GP12 inspección 1',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995114/481fca9a-89ab-4731-8d48-9b84f8049191.png',
        alt: 'GP12 inspección 2',
      },
    ],
  },
  {
    id: 'ols-ui-base',
    title: 'OLS + GP12 — mismo software (login, usuarios, configuración)',
    body:
      'Login, alta de usuarios, alta de modelos y etiquetas con parámetros dinámicos (coordenadas, texto, QR, contador, etc.); en estación solo pueden darse de alta localmente los modelos autorizados. Apartado de impresión de etiquetas de emergencia.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995041/116a4cbd-caa2-4928-84d0-1eb2d2cacdf4.png',
        alt: 'Software OLS vista general',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995037/e23a2a91-4ba1-4728-b17a-3c661582d9c6.png',
        alt: 'Login OLS',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995045/6e25990a-7ee4-4143-9fce-2f777643c78a.png',
        alt: 'Alta de usuarios',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995048/72782803-6410-4765-84f8-d1d0c850303f.png',
        alt: 'Modelos y etiquetas dinámicas',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995096/9212136e-979c-4ef5-8090-3f5a6a6e30aa.png',
        alt: 'Etiquetas de emergencia',
      },
    ],
  },
  {
    id: 'integracion-plc-sap',
    title: 'Integración — PLC, SAP HANA y MySQL',
    body:
      'OLS es un sistema integrado a PLC en planta y a SAP HANA; la persistencia y trazabilidad en tiempo real vive en MySQL.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995512/5051c8da-3ae6-4e62-b3d8-948c52de5271.png',
        alt: 'Integración OLS PLC SAP MySQL',
      },
    ],
  },
  {
    id: 'ols-inspeccion',
    title: 'OLS en estación — inspección y operación',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774996225/7fcd93ad-68d0-4b8d-9419-2f22469a7a9c.png',
        alt: 'OLS inspección 1',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774996044/00317cf8-1234-4b15-a4ea-c8ab76072748.png',
        alt: 'OLS inspección 2',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995458/6515d3b4-57f0-4691-aba9-21b90bf0f467.png',
        alt: 'OLS inspección 3',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774996057/6e598c76-a7ea-48c9-aedf-98b3f4e22a2c.png',
        alt: 'OLS inspección 4',
      },
    ],
  },
  {
    id: 'repo-ols',
    title: 'Repositorio',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995131/6c6e3cc2-abb2-4b42-bad9-dc2a611a69ed.png',
        alt: 'Repositorio OLS',
      },
    ],
  },
  {
    id: 'sap-bloqueo',
    title: 'Validación de material en SAP',
    body:
      'Si no hay material disponible en SAP, el sistema no permite producir: el programa se bloquea hasta tener inventario válido.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774996209/744b6add-8501-4c5b-842e-5b612e93fb10.png',
        alt: 'Bloqueo sin material SAP',
      },
    ],
  },
  {
    id: 'fotos-estaciones',
    title: 'Estaciones en planta',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774996071/a8ce322a-d7da-4b85-9a0a-8a9d0882a498.png',
        alt: 'Estación 1',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774996179/d75270e4-8bd5-4975-925c-05e74f709e68.png',
        alt: 'Estación 2',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774996044/00317cf8-1234-4b15-a4ea-c8ab76072748.png',
        alt: 'Estación 3',
      },
    ],
  },
  {
    id: 'estacion-actualiza',
    title: 'Estación actualizándose',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995163/567bcdd1-ed93-42a8-95f1-bd8d12357c28.png',
        alt: 'Estación en actualización',
      },
    ],
  },
  {
    id: 'linux-versiones',
    title: 'Despliegue en Linux — versiones y auto-actualización',
    body:
      'Las versiones del OLS viven en Linux; al abrir el programa se detecta una versión nueva y se actualiza el software automáticamente.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995141/eda862c9-8487-4e9f-97e6-7fc6985096dc.png',
        alt: 'Versiones Linux 1',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995498/8ef89704-20b5-4fe0-8620-10bc76822afa.png',
        alt: 'Versiones Linux 2',
      },
    ],
  },
  {
    id: 'reimpresion-cajas',
    title: 'Reimpresión de etiquetas de caja y llenado',
    body:
      'Hasta llenar la caja el sistema habilita la etiqueta de caja; puede coordinarse con señales de poka-yoke o escaneo simple. Reimpresión implementada para etiquetas de cajas.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995111/49cedfd5-7165-447f-b2c7-caf661e8de1a.png',
        alt: 'Reimpresión etiquetas caja',
      },
    ],
  },
  {
    id: 'videos-plc-linea',
    title: 'Señales PLC y línea (referencia video)',
    body:
      'Integración con señales de PLC; uso de software industrial y entradas/salidas. Referencias de proyectos para clientes automotrices.',
    media: [
      {
        kind: 'video',
        src: 'https://res.cloudinary.com/dabo6ynkz/video/upload/v1774995397/PLC2_a3lohx.mp4',
        alt: 'PLC proceso 2',
      },
      {
        kind: 'video',
        src: 'https://res.cloudinary.com/dabo6ynkz/video/upload/v1774995361/PLC_j2ljay.mp4',
        alt: 'PLC proceso',
      },
      {
        kind: 'video',
        src: 'https://res.cloudinary.com/dabo6ynkz/video/upload/v1774995263/TESLA_z4sfyu.mp4',
        alt: 'Proyecto Tesla línea',
      },
      {
        kind: 'video',
        src: 'https://res.cloudinary.com/dabo6ynkz/video/upload/v1774995435/drexelmaier_cnoeb5.mp4',
        alt: 'Drexelmaier referencia',
      },
    ],
  },
  {
    id: 'tesla-retrabajo',
    title: 'Tesla — retrabajo y trazabilidad en piezas',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995001/d770e2ed-c1c5-4328-84cf-2f9d7ebc06ec.png',
        alt: 'Tesla retrabajo 1',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995006/3bc3be50-0f6c-47d7-9a6c-7a4058b28d8b.png',
        alt: 'Tesla retrabajo 2',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995010/3197cdd7-633b-484f-8326-747e6acf9622.png',
        alt: 'Tesla retrabajo 3',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995014/abd064af-02a6-40af-8e8c-baf8ff566928.png',
        alt: 'Tesla retrabajo 4',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775020167/1041b578-d114-422e-850e-ff2c9f8f46a8.png',
        alt: 'Tesla retrabajo 5',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1775020170/b969ba24-8bed-4c8f-a160-ebea95be18ff.png',
        alt: 'Tesla retrabajo 6',
      },
    ],
  },
  {
    id: 'ppa-mysql',
    title: 'PPA, eficiencia y datos en MySQL',
    body:
      'Escaneos, salidas de PLC y eventos se guardan en tiempo real en MySQL para PPA, eficiencia y auditoría.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995148/2751232a-0eda-4219-8927-5a2f5f907266.png',
        alt: 'PPA y datos MySQL',
      },
    ],
  },
  {
    id: 'config-estacion',
    title: 'Configuración por estación',
    body:
      'Según estación: con o sin PLC, modo manual, área, y cómo corre el flujo.',
    media: [
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995052/84b7ea2e-a6cb-4ce2-8cfd-cb52ee4270fa.png',
        alt: 'Configuración estación 1',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995324/070abff9-e148-4f10-852d-6c02f9d6f8fd.png',
        alt: 'Configuración estación 2',
      },
    ],
  },
  {
    id: 'vision-ia-color',
    title: 'Visión artificial — color de pieza y letras (IA)',
    body:
      'Sistema de visión con cámara, ROI y sub-ROI para detectar color de letras y de la pieza, evitando material mezclado y SNPs incompletos. Se integra al PLC: sin escaneo correcto no se libera ciclo (one-piece flow). Señal M20 dispara ciclo de visión (varias capturas); si la primera validación es OK, continúa; al terminar se confirma al poka-yoke, luego ciclo completo y señal para imprimir etiqueta individual. Calibración con ~200 imágenes por tonos.',
    media: [
      {
        kind: 'video',
        src: 'https://res.cloudinary.com/dabo6ynkz/video/upload/v1774993993/FRONTIERVIS_qx0fkz.mp4',
        alt: 'Sistema de visión en línea',
      },
      {
        kind: 'image',
        src: 'https://res.cloudinary.com/dabo6ynkz/image/upload/v1774995063/a2a1da71-db8e-47d9-9553-abb6570ef3a6.png',
        alt: 'Calibración visión / tonos',
      },
    ],
  },
]
