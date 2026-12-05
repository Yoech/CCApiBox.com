export default {
  brand: {
    name: 'CCApiBox',
    tagline: 'Free, clean, lightweight HTTP & REST API client',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — Free, Clean, Lightweight HTTP & REST API Client',
    description:
      'Free, clean, lightweight HTTP & REST API client with unlimited requests, collections, environments, and cURL export. Available on Windows, macOS, Linux, and Chrome / Edge.',
    keywords: 'CCApiBox, free API client, HTTP client, REST API client, unlimited requests, Postman alternative, cURL export, Chrome extension, Edge extension',
    ogLocale: 'en_US'
  },
  nav: {
    home: 'Home',
    features: 'Features',
    platforms: 'Platforms',
    download: 'Download',
    docs: 'Docs',
    privacy: 'Privacy',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · Desktop Apps & Browser Extension',
    titleLine1: 'Fast, focused',
    titleHighlight: 'API debugging',
    subtitle:
      'Free, clean, lightweight HTTP & REST API client with unlimited requests, collections, environments, and cURL export. Available on Windows, macOS, Linux, and Chrome / Edge—native HTTP without CORS limits and zero mandatory login.',
    ctaDownload: 'Download Now',
    ctaFeatures: 'Explore Features',
    ctaGithub: 'View Source',
    trustPills: [
      'Free · Unlimited Requests, Collections & Envs',
      'Clean & Lightweight · No CORS Limits',
      'Local-First · Zero Login · cURL Export'
    ]
  },
  mockup: {
    title: 'Interactive Preview · Click Send to run a simulated request',
    collections: 'Collections',
    environments: 'Environments',
    history: 'History',
    envLabel: 'Environment',
    send: 'Send',
    sending: 'Sending...',
    copyCurl: 'Copy cURL',
    copied: 'Copied cURL',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: 'Response',
    pretty: 'Pretty',
    raw: 'Raw',
    status: 'Status',
    time: 'Time',
    size: 'Size',
    hint: 'Switch requests on the left or environments on the top right to see live {{baseUrl}} interpolation and cURL generation.'
  },
  highlights: {
    kicker: 'Why CCApiBox',
    title: 'Everything developers need, nothing in the way',
    subtitle: 'Skip heavy cloud lock-in and sluggish startups. CCApiBox keeps everyday HTTP testing crisp, responsive, and completely under your control.',
    items: [
      {
        icon: 'bolt',
        title: 'Native HTTP, Zero CORS Friction',
        desc: 'Desktop sends requests via Electron main-process IPC; the browser extension routes via an MV3 Service Worker to bypass browser CORS restrictions.'
      },
      {
        icon: 'braces',
        title: '{{variable}} Environment Interpolation',
        desc: 'Use {{variable}} placeholders across URLs, Params, Headers, Auth, and Body, and switch between Local, Staging, and Production in one click.'
      },
      {
        icon: 'shield',
        title: 'Built-In Auth & 5 Body Modes',
        desc: 'Supports Bearer Token, Basic Auth, and API Key (Header / Query), plus JSON, Raw Text, x-www-form-urlencoded, and multipart/form-data.'
      },
      {
        icon: 'layers',
        title: 'Multi-Tab & Drag-and-Drop Collections',
        desc: 'Work across multiple tabs with dirty indicators, reorder or move requests across collections via drag-and-drop, context menus, and instant search.'
      },
      {
        icon: 'terminal',
        title: 'One-Click cURL & JSON Formatting',
        desc: 'Generate ready-to-run cURL snippets with resolved environment variables, and toggle between Pretty JSON and Raw response views.'
      },
      {
        icon: 'lock',
        title: '100% Local-First Privacy',
        desc: 'Collections, environments, and history stay in a local JSON file or chrome.storage. No accounts, no telemetry, no cloud lock-in.'
      }
    ]
  },
  platformsSection: {
    kicker: 'Cross-Platform',
    title: 'One codebase, desktop and browser',
    subtitle: 'Powered by the @ccapibox/core and @ccapibox/ui monorepo so your workflow and shortcuts feel identical everywhere.',
    viewAll: 'Compare All Platforms',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: 'Available as an NSIS installer, portable executable, and Microsoft Store (.appx) package.'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: 'Universal Apple Silicon & Intel build with native menus and macOS dark mode support.'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: 'Ships as portable AppImage and Debian/Ubuntu .deb packages for Linux workstations.'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge Extension',
        badge: 'Manifest V3',
        desc: 'Lives right in your browser toolbar with Service Worker HTTP execution and chrome.storage persistence.'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'Keyboard First',
    title: 'Built for keyboard speed',
    subtitle: 'Customize core shortcuts in Settings and keep them persisted in your local workspace.',
    items: [
      { keys: 'Ctrl + Enter', label: 'Send current HTTP request' },
      { keys: 'Ctrl + S', label: 'Save active tab to collection' },
      { keys: 'Alt + Shift + F', label: 'Format JSON in request body' }
    ]
  },
  cta: {
    title: 'Ready for a lighter API client?',
    subtitle: 'Local-first, zero login required, ready in seconds. Grab the desktop app for your OS or install the Chrome / Edge extension.',
    primary: 'Go to Downloads'
  },
  featuresPage: {
    kicker: 'Features',
    title: 'A focused workbench for HTTP APIs',
    subtitle: 'Every control is designed for real-world API debugging—fast, readable, and free of clutter.',
    methodsTitle: 'All 7 Standard HTTP Methods',
    methodsDesc: 'GET, POST, PUT, PATCH, DELETE, HEAD, and OPTIONS with color-coded badges plus response status, latency, and payload size.',
    groups: [
      {
        tag: 'Request Builder',
        title: 'Structured Request Authoring',
        points: [
          'Key-value Params editor with toggle checkboxes, descriptions, and clean URL merging',
          'Smart default headers (Accept & Content-Type) with full manual override',
          'Auth options: None, Bearer Token, Basic Auth, and API Key (Header or Query)',
          'Body modes: None, JSON (with one-click formatter), Raw Text, x-www-form-urlencoded, and multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: 'Multi-Tab Productivity & Persistence',
        points: [
          'Multi-tab workbench with unsaved dirty indicators and automatic tab restoration on relaunch',
          'Collections with inline rename, search filtering, context menus, and drag-and-drop sorting',
          'Automatic History log capturing method, URL, status code, and latency for instant replay',
          'Resizable sidebar and request/response split panes remembered across sessions'
        ]
      },
      {
        tag: 'Environments & Export',
        title: 'Variables & cURL Export',
        points: [
          'Interpolate {{variable}} placeholders across URL, Params, Headers, Auth, and Body',
          'Switch between Local, Staging, and Production environments from the top bar',
          'Copy resolved requests as clean, copy-pasteable cURL commands in one click',
          'Dark and Light themes plus customizable keyboard shortcuts'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: 'Local-First & Privacy Built In',
        points: [
          'Desktop persists workspace state locally to userData/ccapibox-workspace.json',
          'Browser extension uses chrome.storage with zero external backend dependency',
          'Optional update check via https://www.ccapibox.com/version.json (store builds auto-update via store)',
          'Unified native desktop and browser extension engine with fast startup and low footprint'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'Platforms & Architecture',
    title: 'Desktop and browser, one unified experience',
    subtitle: 'A shared core engine and Vue 3 workbench adapted cleanly to each runtime via PlatformAdapter.',
    archTitle: 'Monorepo Architecture',
    archDesc: 'Abstracting HTTP and Storage behind PlatformAdapter keeps Desktop, Extension, and Web preview in lockstep.',
    tableHeaders: ['Platform', 'Distribution', 'HTTP Engine', 'Storage', 'CORS'],
    rows: [
      ['Windows', 'NSIS Installer / Portable / Microsoft Store (.appx)', 'Electron Main IPC fetch', 'Local JSON (userData)', 'Bypassed'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron Main IPC fetch', 'Local JSON (userData)', 'Bypassed'],
      ['Linux', 'AppImage / .deb package', 'Electron Main IPC fetch', 'Local JSON (userData)', 'Bypassed'],
      ['Chrome / Edge', 'Manifest V3 Extension', 'Background Service Worker', 'chrome.storage.local', 'Bypassed (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'Download',
    title: 'Download CCApiBox',
    subtitle: 'Latest release v0.1.0. Pick your platform and start testing APIs in seconds.',
    detectedPrefix: 'Detected operating system: ',
    recommended: 'Recommended',
    comingSoon: 'Coming Soon',
    githubReleases: 'Download from GitHub Releases',
    viewRepo: 'View GitHub Repository',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: 'Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (NSIS Installer)', 'CCApiBox 0.1.0.exe (Portable)', 'Microsoft Store (.appx)'],
        cta: 'Get Windows Build'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Apple Silicon & Intel (Universal)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: 'Get macOS Build'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: 'Major Linux distributions',
        formats: ['AppImage (Universal)', '.deb (Ubuntu / Debian)'],
        cta: 'Get Linux Build'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge Extension',
        desc: 'Manifest V3 Browser Extension',
        formats: ['Chrome Web Store (Google Chrome)', 'Microsoft Edge Add-ons (Microsoft Edge)'],
        cta: 'Chrome Web Store',
        ctaEdge: 'Edge Add-ons'
      }
    ],
    buildFromSourceTitle: 'Build From Source',
    buildFromSourceDesc: 'Want to customize or package locally for any target? Run a few simple commands:'
  },
  docsPage: {
    kicker: 'Documentation',
    title: 'Quick Start & Guides',
    subtitle: 'Everything you need to run, configure, and package CCApiBox across desktop and browser.',
    sections: [
      {
        id: 'quickstart',
        title: '1. Quick Start & Local Development',
        body: 'Clone the repository, install dependencies, and run the Web UI preview, Electron desktop app, or browser extension build.',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# Fast Web UI preview
npm run dev:web

# Electron desktop app in dev mode
npm run dev:desktop

# Build Chrome / Edge MV3 extension
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. Environments & {{variable}} Interpolation',
        body: 'Switch to Environments in the left rail to create or edit sets such as Local or Production. Reference variables anywhere in URLs, Params, Headers, Auth, or Body using {{variableName}}. Undefined variables remain untouched.',
        code: `# Example URL
{{baseUrl}}/v1/users/{{userId}}

# Example Authorization Header
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. Loading the Chrome / Edge Extension',
        body: 'After running npm run build:extension, open chrome://extensions or edge://extensions, enable Developer mode, click Load unpacked, and select apps/extension/dist.',
        code: `npm run build:extension
# Open in your browser:
# Chrome: chrome://extensions
# Edge:   edge://extensions
# Select directory: apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. Packaging Desktop Installers',
        body: 'CCApiBox uses electron-builder to produce installers for every major desktop platform:',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. Local Workspace Storage',
        body: 'Desktop apps store your collections, environments, history, theme, and shortcuts locally in userData/ccapibox-workspace.json. The browser extension stores state in chrome.storage. Your data stays completely on your machine.'
      }
    ]
  },
  privacyPage: {
    kicker: 'Privacy Policy',
    title: 'Privacy Policy',
    updated: 'Last updated: December 5, 2026',
    intro:
      'CCApiBox is a local-first API client for Windows, macOS, Linux, and Google Chrome / Microsoft Edge extensions. Protecting your data and privacy is a core design principle.',
    sections: [
      {
        title: '1. No Personal Data Collection',
        body: 'CCApiBox requires no account or sign-in and includes zero analytics, advertising trackers, or telemetry SDKs. We do not collect, transmit, store, or sell your personal information, API credentials, request payloads, or responses.'
      },
      {
        title: '2. Local-Only Storage',
        body: 'All collections, environment variables, request history, theme settings, and keyboard shortcuts are stored exclusively on your device—in userData/ccapibox-workspace.json for desktop builds, and in chrome.storage for browser extensions.'
      },
      {
        title: '3. Network Requests & Extension Permissions',
        body: 'The browser extension requests <all_urls> host permissions and storage permission solely to execute HTTP requests that you explicitly trigger via its Manifest V3 Service Worker (bypassing browser CORS limits) and to persist your local workspace. It never reads or monitors your browsing activity.'
      },
      {
        title: '4. Optional Version Check',
        body: 'Direct desktop builds may make a read-only request to https://www.ccapibox.com/version.json to check for newer releases. No user identifiers or workspace data are sent. Microsoft Store and browser store distributions are updated by their respective stores.'
      },
      {
        title: '5. Contact',
        body: 'If you have questions about this Privacy Policy or security, please visit https://www.ccapibox.com.'
      }
    ]
  },
  notFound: {
    title: '404 · Page Not Found',
    desc: 'The page you are looking for does not exist or has been moved.',
    backHome: 'Back to Home'
  },
  footer: {
    desc: 'Lightweight, local-first cross-platform API client for Windows, macOS, Linux, and Chrome / Edge extensions.',
    product: 'Product',
    resources: 'Resources',
    legal: 'Legal & Support',
    issues: 'Report an Issue',
    releases: 'Releases',
    copyright: '© 2026 CCApiBox (ccapibox.com). All rights reserved.'
  }
};
