export default {
  brand: {
    name: 'CCApiBox',
    tagline: 'Kostenloser, schlanker HTTP- & REST-API-Client',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — Kostenloser, schlanker HTTP- & REST-API-Client',
    description:
      'Kostenloser, aufgeräumter und leichtgewichtiger HTTP- & REST-API-Client mit unbegrenzten Anfragen, Collections, Umgebungen und cURL-Export für Windows, macOS, Linux und Chrome / Edge.',
    keywords: 'CCApiBox, kostenloser API-Client, HTTP-Client, REST-API-Client, unbegrenzte Anfragen, Postman-Alternative, cURL-Export',
    ogLocale: 'de_DE'
  },
  nav: {
    home: 'Start',
    features: 'Funktionen',
    platforms: 'Plattformen',
    download: 'Download',
    docs: 'Doku',
    privacy: 'Datenschutz',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · Desktop-Apps & Browser-Erweiterung',
    titleLine1: 'Schnell und fokussiert auf',
    titleHighlight: 'API-Debugging',
    subtitle:
      'Kostenloser, aufgeräumter und leichtgewichtiger HTTP- & REST-API-Client mit unbegrenzten Anfragen, Collections, Umgebungen und cURL-Export. Für Windows, macOS, Linux und Chrome / Edge — ohne CORS-Limit und ohne Login.',
    ctaDownload: 'Jetzt herunterladen',
    ctaFeatures: 'Funktionen ansehen',
    ctaGithub: 'Quellcode',
    trustPills: [
      'Kostenlos · Unbegrenzte Anfragen, Collections & Umgebungen',
      'Schlank & leicht · Kein CORS-Limit',
      'Local-First · Kein Login · cURL-Export'
    ]
  },
  mockup: {
    title: 'Interaktive Vorschau · Auf Send klicken für eine simulierte Anfrage',
    collections: 'Collections',
    environments: 'Umgebungen',
    history: 'Verlauf',
    envLabel: 'Umgebung',
    send: 'Send',
    sending: 'Sende...',
    copyCurl: 'cURL kopieren',
    copied: 'cURL kopiert',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: 'Antwort',
    pretty: 'Pretty',
    raw: 'Raw',
    status: 'Status',
    time: 'Zeit',
    size: 'Größe',
    hint: 'Wechsle links die Anfrage oder rechts oben die Umgebung, um {{baseUrl}}-Interpolation und cURL live zu sehen.'
  },
  highlights: {
    kicker: 'Warum CCApiBox',
    title: 'Alles, was Entwickler brauchen — nichts im Weg',
    subtitle: 'Kein Cloud-Zwang, keine langen Ladezeiten. CCApiBox hält tägliche HTTP-Tests schnell, klar und vollständig unter deiner Kontrolle.',
    items: [
      {
        icon: 'bolt',
        title: 'Natives HTTP ohne CORS-Probleme',
        desc: 'Desktop sendet Anfragen über Electron Main IPC; die Erweiterung nutzt einen MV3 Service Worker, um Browser-CORS zu umgehen.'
      },
      {
        icon: 'braces',
        title: '{{variable}}-Umgebungsvariablen',
        desc: 'Nutze {{variable}} in URLs, Params, Headers, Auth und Body und wechsle mit einem Klick zwischen Local, Staging und Production.'
      },
      {
        icon: 'shield',
        title: 'Integrierte Auth & 5 Body-Modi',
        desc: 'Unterstützt Bearer Token, Basic Auth und API Key (Header / Query) sowie JSON, Raw Text, x-www-form-urlencoded und multipart/form-data.'
      },
      {
        icon: 'layers',
        title: 'Multi-Tab & Drag-and-Drop-Collections',
        desc: 'Mehrere Tabs mit Ungespeichert-Anzeige, Sortieren & Verschieben per Drag-and-Drop, Kontextmenüs und Sofortsuche.'
      },
      {
        icon: 'terminal',
        title: 'Ein-Klick-cURL & JSON-Formatierung',
        desc: 'Erzeuge sofort ausführbare cURL-Befehle mit aufgelösten Variablen und wechsle zwischen formatiertem JSON und Raw-Ansicht.'
      },
      {
        icon: 'lock',
        title: '100 % Local-First-Datenschutz',
        desc: 'Collections, Umgebungen und Verlauf bleiben in einer lokalen JSON-Datei oder chrome.storage. Kein Konto, keine Telemetrie.'
      }
    ]
  },
  platformsSection: {
    kicker: 'Plattformübergreifend',
    title: 'Eine Codebasis für Desktop und Browser',
    subtitle: 'Angetrieben vom @ccapibox/core- und @ccapibox/ui-Monorepo für identische Bedienung und Shortcuts überall.',
    viewAll: 'Alle Plattformen vergleichen',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: 'Als NSIS-Installer, portable EXE und Microsoft Store (.appx) Paket verfügbar.'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: 'Universal-Build für Apple Silicon & Intel mit nativen Menüs und macOS Dark Mode.'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: 'Portables AppImage sowie .deb-Pakete für Ubuntu und Debian.'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge Erweiterung',
        badge: 'Manifest V3',
        desc: 'Direkt in der Browser-Symbolleiste mit Service-Worker-HTTP und chrome.storage.'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'Keyboard First',
    title: 'Gebaut für Tastatur-Tempo',
    subtitle: 'Passe alle Kern-Shortcuts in den Einstellungen an — lokal gespeichert in deinem Workspace.',
    items: [
      { keys: 'Ctrl + Enter', label: 'Aktuelle HTTP-Anfrage senden' },
      { keys: 'Ctrl + S', label: 'Aktiven Tab in Collection speichern' },
      { keys: 'Alt + Shift + F', label: 'JSON im Request-Body formatieren' }
    ]
  },
  cta: {
    title: 'Bereit für einen leichteren API-Client?',
    subtitle: 'Local-First und ohne Login-Zwang. Lade die Desktop-App oder die Chrome / Edge Erweiterung.',
    primary: 'Zu den Downloads'
  },
  featuresPage: {
    kicker: 'Funktionen',
    title: 'Eine fokussierte Workbench für HTTP-APIs',
    subtitle: 'Jedes Bedienelement ist auf echtes API-Debugging ausgelegt — schnell, klar und aufgeräumt.',
    methodsTitle: 'Alle 7 Standard-HTTP-Methoden',
    methodsDesc: 'GET, POST, PUT, PATCH, DELETE, HEAD und OPTIONS mit Farbcodes, Statuscode, Latenz und Antwortgröße.',
    groups: [
      {
        tag: 'Request Builder',
        title: 'Strukturierter Request-Editor',
        points: [
          'Key-Value-Params-Editor mit Checkboxen, Beschreibungen und sauberer URL-Zusammenführung',
          'Sinnvolle Standard-Header (Accept & Content-Type) jederzeit überschreibbar',
          'Auth: None, Bearer Token, Basic Auth und API Key (Header oder Query)',
          'Body-Modi: None, JSON (mit Ein-Klick-Formatierung), Raw Text, x-www-form-urlencoded und multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: 'Multi-Tab-Produktivität & Persistenz',
        points: [
          'Multi-Tab-Workbench mit Dirty-Anzeige und automatischer Tab-Wiederherstellung',
          'Collections mit Inline-Umbenennung, Suchfilter, Kontextmenüs und Drag-and-Drop',
          'Automatischer Verlauf mit Methode, URL, Statuscode und Latenz zum sofortigen Wiederholen',
          'Größenverstellbare Seitenleiste und Split-Ansichten werden automatisch gespeichert'
        ]
      },
      {
        tag: 'Environments & Export',
        title: 'Variablen & cURL-Export',
        points: [
          '{{variable}}-Interpolation in URL, Params, Headers, Auth und Body',
          'Schneller Wechsel zwischen Local, Staging und Production in der Kopfzeile',
          'Aufgelöste Anfragen mit einem Klick als cURL-Befehl kopieren',
          'Dark- & Light-Theme sowie anpassbare Tastenkürzel'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: 'Local-First & Datenschutz',
        points: [
          'Desktop speichert den Workspace lokal in userData/ccapibox-workspace.json',
          'Browser-Erweiterung nutzt chrome.storage ohne externen Server',
          'Optionale Update-Prüfung über https://www.ccapibox.com/version.json',
          'Einheitliche Desktop- und Browser-Engine mit schnellem Start und geringem Ressourcenverbrauch'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'Plattformen & Architektur',
    title: 'Desktop und Browser, ein einheitliches Erlebnis',
    subtitle: 'Gemeinsamer Core und Vue-3-Workbench, sauber über PlatformAdapter an jede Umgebung angepasst.',
    archTitle: 'Monorepo-Architektur',
    archDesc: 'Die Abstraktion von HTTP und Storage hinter PlatformAdapter hält Desktop, Extension und Web synchron.',
    tableHeaders: ['Plattform', 'Distribution', 'HTTP-Engine', 'Speicher', 'CORS'],
    rows: [
      ['Windows', 'NSIS Installer / Portable / Microsoft Store (.appx)', 'Electron Main IPC fetch', 'Lokales JSON (userData)', 'Umgehbar'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron Main IPC fetch', 'Lokales JSON (userData)', 'Umgehbar'],
      ['Linux', 'AppImage / .deb-Paket', 'Electron Main IPC fetch', 'Lokales JSON (userData)', 'Umgehbar'],
      ['Chrome / Edge', 'Manifest V3 Erweiterung', 'Background Service Worker', 'chrome.storage.local', 'Umgehbar (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'Download',
    title: 'CCApiBox herunterladen',
    subtitle: 'Aktuelle Version v0.1.0. Wähle deine Plattform und starte sofort.',
    detectedPrefix: 'Erkanntes Betriebssystem: ',
    recommended: 'Empfohlen',
    comingSoon: 'Demnächst',
    githubReleases: 'Von GitHub Releases laden',
    viewRepo: 'GitHub-Repository ansehen',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: 'Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (NSIS Installer)', 'CCApiBox 0.1.0.exe (Portable)', 'Microsoft Store (.appx)'],
        cta: 'Windows-Version laden'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Apple Silicon & Intel (Universal)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: 'macOS-Version laden'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: 'Gängige Linux-Distributionen',
        formats: ['AppImage (Universal)', '.deb (Ubuntu / Debian)'],
        cta: 'Linux-Version laden'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge Erweiterung',
        desc: 'Manifest V3 Browser-Erweiterung',
        formats: ['Chrome Web Store (Google Chrome)', 'Microsoft Edge Add-ons (Microsoft Edge)'],
        cta: 'Chrome Web Store',
        ctaEdge: 'Edge Add-ons'
      }
    ],
    buildFromSourceTitle: 'Aus dem Quellcode bauen',
    buildFromSourceDesc: 'Du möchtest selbst anpassen oder lokal paketieren?'
  },
  docsPage: {
    kicker: 'Dokumentation',
    title: 'Schnellstart & Anleitungen',
    subtitle: 'Alles zum Starten, Konfigurieren und Paketieren von CCApiBox.',
    sections: [
      {
        id: 'quickstart',
        title: '1. Schnellstart & lokale Entwicklung',
        body: 'Repository klonen, Abhängigkeiten installieren und Web-Vorschau, Desktop-App oder Erweiterung starten.',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# Web-UI-Vorschau
npm run dev:web

# Electron Desktop-App
npm run dev:desktop

# Chrome / Edge MV3 Erweiterung bauen
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. Umgebungen & {{variable}}-Interpolation',
        body: 'Wechsle links zu Environments, um z. B. Local oder Production anzulegen. Nutze {{variableName}} in URL, Params, Headers, Auth oder Body.',
        code: `# Beispiel-URL
{{baseUrl}}/v1/users/{{userId}}

# Beispiel Authorization-Header
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. Chrome / Edge Erweiterung laden',
        body: 'Öffne nach npm run build:extension chrome://extensions oder edge://extensions, aktiviere den Entwicklermodus, klicke auf Entpackte Erweiterung laden und wähle apps/extension/dist.',
        code: `npm run build:extension
# Chrome: chrome://extensions
# Edge:   edge://extensions
# Ordner: apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. Desktop-Installer erstellen',
        body: 'CCApiBox nutzt electron-builder für alle Desktop-Zielplattformen:',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. Lokaler Speicherort',
        body: 'Desktop-Apps speichern deinen Workspace lokal unter userData/ccapibox-workspace.json, die Browser-Erweiterung nutzt chrome.storage.'
      }
    ]
  },
  privacyPage: {
    kicker: 'Datenschutz',
    title: 'Datenschutzerklärung',
    updated: 'Zuletzt aktualisiert: 5. Dezember 2026',
    intro:
      'CCApiBox ist ein Local-First-API-Client für Windows, macOS, Linux sowie Chrome / Edge Erweiterungen. Der Schutz deiner Daten steht im Mittelpunkt.',
    sections: [
      {
        title: '1. Keine Erhebung personenbezogener Daten',
        body: 'CCApiBox erfordert kein Konto und enthält keinerlei Analytics, Werbe-Tracker oder Telemetrie. Wir sammeln oder verkaufen keine persönlichen Daten, API-Schlüssel, Anfragen oder Antworten.'
      },
      {
        title: '2. Ausschließlich lokale Speicherung',
        body: 'Alle Collections, Umgebungsvariablen, Verlauf, Theme und Shortcuts werden ausschließlich lokal auf deinem Gerät gespeichert (userData/ccapibox-workspace.json bzw. chrome.storage).'
      },
      {
        title: '3. Netzwerkanfragen & Erweiterungsberechtigungen',
        body: 'Die Erweiterung fordert <all_urls> und storage ausschließlich an, um von dir ausgelöste HTTP-Anfragen über den MV3 Service Worker (ohne CORS-Limit) auszuführen und deinen lokalen Workspace zu speichern.'
      },
      {
        title: '4. Optionale Update-Prüfung',
        body: 'Direkte Desktop-Builds können lesend https://www.ccapibox.com/version.json abrufen, um neue Releases zu prüfen — ohne Benutzerkennungen oder Workspace-Daten zu senden.'
      },
      {
        title: '5. Kontakt',
        body: 'Bei Fragen zum Datenschutz besuche bitte https://www.ccapibox.com.'
      }
    ]
  },
  notFound: {
    title: '404 · Seite nicht gefunden',
    desc: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
    backHome: 'Zur Startseite'
  },
  footer: {
    desc: 'Leichtgewichtiger, lokaler Cross-Platform-API-Client für Windows, macOS, Linux und Chrome / Edge Erweiterungen.',
    product: 'Produkt',
    resources: 'Ressourcen',
    legal: 'Rechtliches & Support',
    issues: 'Problem melden',
    releases: 'Releases',
    copyright: '© 2026 CCApiBox (ccapibox.com). Alle Rechte vorbehalten.'
  }
};
