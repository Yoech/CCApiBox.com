export default {
  brand: {
    name: 'CCApiBox',
    tagline: 'Cliente HTTP & REST API gratuito, limpio y ligero',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — Cliente HTTP & REST API Gratuito, Limpio y Ligero',
    description:
      'Cliente HTTP y REST API gratuito, limpio y ligero con solicitudes, colecciones y entornos ilimitados y exportación cURL. Disponible para Windows, macOS, Linux y Chrome / Edge.',
    keywords: 'CCApiBox, cliente API gratis, cliente HTTP, cliente REST, solicitudes ilimitadas, alternativa a Postman, exportar cURL',
    ogLocale: 'es_ES'
  },
  nav: {
    home: 'Inicio',
    features: 'Funciones',
    platforms: 'Plataformas',
    download: 'Descargar',
    docs: 'Documentación',
    privacy: 'Privacidad',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · Apps de escritorio y extensión de navegador',
    titleLine1: 'Rápido y enfocado en',
    titleHighlight: 'depuración de APIs',
    subtitle:
      'Cliente HTTP & REST API gratuito, limpio y ligero con solicitudes, colecciones y entornos ilimitados y exportación cURL. Disponible en Windows, macOS, Linux y Chrome / Edge, sin límites CORS ni registro obligatorio.',
    ctaDownload: 'Descargar ahora',
    ctaFeatures: 'Explorar funciones',
    ctaGithub: 'Ver código',
    trustPills: [
      'Gratis · Solicitudes, colecciones y entornos ilimitados',
      'Limpio y ligero · Sin límites CORS',
      'Local-First · Sin cuenta · Exportación cURL'
    ]
  },
  mockup: {
    title: 'Vista interactiva · Haz clic en Send para probar una solicitud simulada',
    collections: 'Colecciones',
    environments: 'Entornos',
    history: 'Historial',
    envLabel: 'Entorno',
    send: 'Send',
    sending: 'Enviando...',
    copyCurl: 'Copiar cURL',
    copied: 'cURL copiado',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: 'Respuesta',
    pretty: 'Pretty',
    raw: 'Raw',
    status: 'Estado',
    time: 'Tiempo',
    size: 'Tamaño',
    hint: 'Cambia las solicitudes a la izquierda o el entorno arriba a la derecha para ver la interpolación {{baseUrl}} y el cURL en vivo.'
  },
  highlights: {
    kicker: 'Por qué CCApiBox',
    title: 'Todo lo que necesitas, sin distracciones',
    subtitle: 'Olvídate del bloqueo en la nube y arranques lentos. CCApiBox mantiene tus pruebas HTTP rápidas, claras y bajo tu control.',
    items: [
      {
        icon: 'bolt',
        title: 'HTTP nativo, sin barreras CORS',
        desc: 'Escritorio ejecuta solicitudes desde el proceso principal de Electron; la extensión usa un Service Worker MV3 para omitir restricciones CORS.'
      },
      {
        icon: 'braces',
        title: 'Interpolación de entornos {{variable}}',
        desc: 'Usa {{variable}} en URLs, Params, Headers, Auth y Body, y cambia entre Local, Staging y Producción con un clic.'
      },
      {
        icon: 'shield',
        title: 'Autenticación y 5 modos de Body',
        desc: 'Incluye Bearer Token, Basic Auth y API Key (Header / Query), además de JSON, Raw Text, x-www-form-urlencoded y multipart/form-data.'
      },
      {
        icon: 'layers',
        title: 'Multipestaña y colecciones arrastrables',
        desc: 'Trabaja en varias pestañas con indicadores de cambios sin guardar, arrastra y ordena colecciones, usa menús contextuales y búsqueda instantánea.'
      },
      {
        icon: 'terminal',
        title: 'Exportación cURL y formato JSON',
        desc: 'Genera comandos cURL listos para ejecutar con variables resueltas y alterna entre vista JSON formateada y Raw.'
      },
      {
        icon: 'lock',
        title: 'Privacidad 100% Local-First',
        desc: 'Tus colecciones, entornos e historial se guardan en un JSON local o chrome.storage. Sin cuentas, sin telemetría ni nube forzada.'
      }
    ]
  },
  platformsSection: {
    kicker: 'Multiplataforma',
    title: 'Una sola arquitectura, escritorio y navegador',
    subtitle: 'Basado en el monorepo @ccapibox/core y @ccapibox/ui para ofrecer la misma fluidez y atajos en cualquier plataforma.',
    viewAll: 'Comparar plataformas',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: 'Disponible como instalador NSIS, ejecutable portable y paquete de Microsoft Store (.appx).'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: 'Compilación universal para Apple Silicon e Intel con menús nativos y modo oscuro de macOS.'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: 'Paquetes AppImage y .deb listos para usar en Ubuntu, Debian y distribuciones Linux.'
      },
      {
        id: 'extension',
        name: 'Extensión Chrome y Edge',
        badge: 'Manifest V3',
        desc: 'Siempre a mano en la barra del navegador con HTTP vía Service Worker y almacenamiento chrome.storage.'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'Atajos de teclado',
    title: 'Diseñado para la velocidad con teclado',
    subtitle: 'Personaliza los atajos en Configuración y guárdalos en tu espacio de trabajo local.',
    items: [
      { keys: 'Ctrl + Enter', label: 'Enviar la solicitud HTTP actual' },
      { keys: 'Ctrl + S', label: 'Guardar pestaña activa en la colección' },
      { keys: 'Alt + Shift + F', label: 'Formatear JSON en el cuerpo de la solicitud' }
    ]
  },
  cta: {
    title: '¿Listo para un cliente API más ligero?',
    subtitle: 'Local-first y sin registro obligatorio. Descarga la app de escritorio o instala la extensión de Chrome / Edge.',
    primary: 'Ir a descargas'
  },
  featuresPage: {
    kicker: 'Funciones',
    title: 'Un entorno enfocado para APIs HTTP',
    subtitle: 'Cada control está pensado para depuración real: rápido, legible y libre de ruido.',
    methodsTitle: 'Los 7 métodos HTTP estándar',
    methodsDesc: 'GET, POST, PUT, PATCH, DELETE, HEAD y OPTIONS con distintivos de color, estado de respuesta, latencia y tamaño.',
    groups: [
      {
        tag: 'Request Builder',
        title: 'Constructor de solicitudes estructurado',
        points: [
          'Editor de Params clave-valor con casillas de activación, descripciones y sincronización limpia de URL',
          'Encabezados predeterminados inteligentes (Accept y Content-Type) con control manual total',
          'Auth compatible con None, Bearer Token, Basic Auth y API Key (Header o Query)',
          'Body compatible con None, JSON (con formateador), Raw Text, x-www-form-urlencoded y multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: 'Productividad multipestaña y persistencia',
        points: [
          'Entorno multipestaña con indicadores de cambios y restauración automática al reabrir',
          'Colecciones con renombrado en línea, filtro de búsqueda, menús contextuales y arrastrar/soltar',
          'Historial automático con método, URL, código de estado y latencia para reenviar al instante',
          'Barra lateral y paneles divididos redimensionables con memoria de diseño'
        ]
      },
      {
        tag: 'Environments & Export',
        title: 'Variables y exportación cURL',
        points: [
          'Interpola {{variable}} en URL, Params, Headers, Auth y Body',
          'Cambia entre entornos Local, Staging y Producción desde la barra superior',
          'Copia solicitudes resueltas como comandos cURL limpios en un clic',
          'Temas Claro y Oscuro más atajos de teclado personalizables'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: 'Local-First y privacidad integrada',
        points: [
          'Escritorio guarda el estado localmente en userData/ccapibox-workspace.json',
          'La extensión usa chrome.storage sin depender de servidores externos',
          'Comprobación opcional de actualizaciones vía https://www.ccapibox.com/version.json',
          'Motor unificado de escritorio y navegador con arranque rápido y bajo consumo'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'Plataformas y arquitectura',
    title: 'Escritorio y navegador, una sola experiencia',
    subtitle: 'Un motor compartido y una interfaz Vue 3 adaptados limpiamente a cada entorno mediante PlatformAdapter.',
    archTitle: 'Arquitectura Monorepo',
    archDesc: 'Abstraer HTTP y Storage detrás de PlatformAdapter mantiene Escritorio, Extensión y Web sincronizados.',
    tableHeaders: ['Plataforma', 'Distribución', 'Motor HTTP', 'Almacenamiento', 'CORS'],
    rows: [
      ['Windows', 'Instalador NSIS / Portable / Microsoft Store (.appx)', 'Electron Main IPC fetch', 'JSON local (userData)', 'Sin límites'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron Main IPC fetch', 'JSON local (userData)', 'Sin límites'],
      ['Linux', 'AppImage / paquete .deb', 'Electron Main IPC fetch', 'JSON local (userData)', 'Sin límites'],
      ['Chrome / Edge', 'Extensión Manifest V3', 'Background Service Worker', 'chrome.storage.local', 'Sin límites (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'Descargar',
    title: 'Descargar CCApiBox',
    subtitle: 'Última versión v0.1.0. Elige tu plataforma y empieza a probar APIs en segundos.',
    detectedPrefix: 'Sistema operativo detectado: ',
    recommended: 'Recomendado',
    comingSoon: 'Próximamente',
    githubReleases: 'Descargar desde GitHub Releases',
    viewRepo: 'Ver repositorio en GitHub',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: 'Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (Instalador NSIS)', 'CCApiBox 0.1.0.exe (Portable)', 'Microsoft Store (.appx)'],
        cta: 'Descargar para Windows'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Apple Silicon e Intel (Universal)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: 'Descargar para macOS'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: 'Principales distribuciones Linux',
        formats: ['AppImage (Universal)', '.deb (Ubuntu / Debian)'],
        cta: 'Descargar para Linux'
      },
      {
        id: 'extension',
        name: 'Extensión Chrome y Edge',
        desc: 'Extensión Manifest V3',
        formats: ['Chrome Web Store (Google Chrome)', 'Microsoft Edge Add-ons (Microsoft Edge)'],
        cta: 'Chrome Web Store',
        ctaEdge: 'Edge Add-ons'
      }
    ],
    buildFromSourceTitle: 'Compilar desde el código fuente',
    buildFromSourceDesc: 'Si deseas personalizar o empaquetar localmente para cualquier plataforma:'
  },
  docsPage: {
    kicker: 'Documentación',
    title: 'Guía rápida',
    subtitle: 'Todo lo necesario para ejecutar, configurar y empaquetar CCApiBox.',
    sections: [
      {
        id: 'quickstart',
        title: '1. Inicio rápido y desarrollo local',
        body: 'Clona el repositorio, instala dependencias y ejecuta la vista Web, la app Electron o la compilación de extensión.',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# Vista rápida Web UI
npm run dev:web

# App de escritorio Electron
npm run dev:desktop

# Compilar extensión Chrome / Edge MV3
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. Entornos e interpolación {{variable}}',
        body: 'Abre Environments en la barra izquierda para crear entornos como Local o Production. Usa {{variableName}} en URL, Params, Headers, Auth o Body.',
        code: `# Ejemplo de URL
{{baseUrl}}/v1/users/{{userId}}

# Ejemplo de Header Authorization
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. Cargar la extensión en Chrome / Edge',
        body: 'Tras ejecutar npm run build:extension, abre chrome://extensions o edge://extensions, activa el Modo desarrollador, haz clic en Cargar descomprimida y selecciona apps/extension/dist.',
        code: `npm run build:extension
# Chrome: chrome://extensions
# Edge:   edge://extensions
# Carpeta: apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. Empaquetado multiplataforma',
        body: 'CCApiBox usa electron-builder para generar instaladores en cada sistema operativo:',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. Almacenamiento local',
        body: 'La app de escritorio guarda tus colecciones, entornos, historial, tema y atajos en userData/ccapibox-workspace.json. La extensión guarda el estado en chrome.storage.'
      }
    ]
  },
  privacyPage: {
    kicker: 'Política de privacidad',
    title: 'Política de privacidad',
    updated: 'Última actualización: 5 de diciembre de 2026',
    intro:
      'CCApiBox es un cliente API local-first para Windows, macOS, Linux y extensiones de Google Chrome / Microsoft Edge. Proteger tu privacidad es un principio esencial.',
    sections: [
      {
        title: '1. Sin recopilación de datos personales',
        body: 'CCApiBox no requiere cuenta ni inicio de sesión y no incluye analíticas, rastreadores publicitarios ni telemetría. No recopilamos ni vendemos tu información personal, claves API, solicitudes ni respuestas.'
      },
      {
        title: '2. Almacenamiento exclusivamente local',
        body: 'Todas las colecciones, variables, historial, tema y atajos se almacenan únicamente en tu dispositivo: en userData/ccapibox-workspace.json en escritorio y en chrome.storage en la extensión.'
      },
      {
        title: '3. Solicitudes de red y permisos de la extensión',
        body: 'La extensión solicita permisos <all_urls> y storage únicamente para ejecutar las solicitudes HTTP que tú inicias mediante su Service Worker MV3 (sin bloqueos CORS) y guardar tu espacio local. Nunca lee tu historial de navegación.'
      },
      {
        title: '4. Comprobación opcional de versiones',
        body: 'Las compilaciones directas de escritorio pueden consultar https://www.ccapibox.com/version.json en modo de solo lectura para comprobar nuevas versiones, sin enviar identificadores ni datos del usuario.'
      },
      {
        title: '5. Contacto',
        body: 'Si tienes dudas sobre privacidad o seguridad, visita https://www.ccapibox.com.'
      }
    ]
  },
  notFound: {
    title: '404 · Página no encontrada',
    desc: 'La página que buscas no existe o ha sido movida.',
    backHome: 'Volver al inicio'
  },
  footer: {
    desc: 'Cliente API multiplataforma ligero y local-first para Windows, macOS, Linux y extensiones Chrome / Edge.',
    product: 'Producto',
    resources: 'Recursos',
    legal: 'Legal y soporte',
    issues: 'Reportar un problema',
    releases: 'Versiones',
    copyright: '© 2026 CCApiBox (ccapibox.com). Todos los derechos reservados.'
  }
};
