export default {
  brand: {
    name: 'CCApiBox',
    tagline: 'Client HTTP & REST API gratuit, épuré et léger',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — Client HTTP & REST API Gratuit, Épuré et Léger',
    description:
      'Client HTTP & REST API gratuit, épuré et léger avec requêtes, collections et environnements illimités et export cURL. Disponible sur Windows, macOS, Linux et Chrome / Edge.',
    keywords: 'CCApiBox, client API gratuit, client HTTP, client REST, requêtes illimitées, alternative Postman, export cURL',
    ogLocale: 'fr_FR'
  },
  nav: {
    home: 'Accueil',
    features: 'Fonctionnalités',
    platforms: 'Plateformes',
    download: 'Télécharger',
    docs: 'Documentation',
    privacy: 'Confidentialité',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · Applications Bureau & Extension Navigateur',
    titleLine1: 'Rapide, épuré, pensé pour le',
    titleHighlight: 'débogage d’API',
    subtitle:
      'Client HTTP & REST API gratuit, épuré et léger avec requêtes, collections et environnements illimités et export cURL. Disponible sur Windows, macOS, Linux et Chrome / Edge — sans limite CORS ni compte obligatoire.',
    ctaDownload: 'Télécharger',
    ctaFeatures: 'Découvrir',
    ctaGithub: 'Code source',
    trustPills: [
      'Gratuit · Requêtes, collections & environnements illimités',
      'Épuré & léger · Sans blocage CORS',
      'Local-First · Sans inscription · Export cURL'
    ]
  },
  mockup: {
    title: 'Aperçu interactif · Cliquez sur Send pour lancer une requête simulée',
    collections: 'Collections',
    environments: 'Environnements',
    history: 'Historique',
    envLabel: 'Environnement',
    send: 'Send',
    sending: 'Envoi...',
    copyCurl: 'Copier cURL',
    copied: 'cURL copié',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: 'Réponse',
    pretty: 'Pretty',
    raw: 'Raw',
    status: 'Statut',
    time: 'Temps',
    size: 'Taille',
    hint: 'Changez de requête à gauche ou d’environnement en haut à droite pour voir l’interpolation {{baseUrl}} et la génération cURL en direct.'
  },
  highlights: {
    kicker: 'Pourquoi CCApiBox',
    title: 'Tout l’essentiel pour les développeurs, sans superflu',
    subtitle: 'Fini le verrouillage cloud et les démarrages lents. CCApiBox garde vos tests HTTP fluides, lisibles et sous votre contrôle.',
    items: [
      {
        icon: 'bolt',
        title: 'HTTP natif, zéro friction CORS',
        desc: 'L’app bureau exécute les requêtes via le processus principal Electron ; l’extension passe par un Service Worker MV3 pour contourner CORS.'
      },
      {
        icon: 'braces',
        title: 'Variables d’environnement {{variable}}',
        desc: 'Utilisez {{variable}} dans les URL, Params, Headers, Auth et Body, et basculez entre Local, Staging et Production en un clic.'
      },
      {
        icon: 'shield',
        title: 'Auth intégrée & 5 modes de Body',
        desc: 'Prend en charge Bearer Token, Basic Auth et API Key (Header / Query), ainsi que JSON, Raw Text, x-www-form-urlencoded et multipart/form-data.'
      },
      {
        icon: 'layers',
        title: 'Multi-onglets & glisser-déposer',
        desc: 'Travaillez sur plusieurs onglets avec indicateur de modification, réorganisez vos collections par glisser-déposer et filtrez instantanément.'
      },
      {
        icon: 'terminal',
        title: 'Export cURL & formatage JSON',
        desc: 'Générez des commandes cURL prêtes à l’emploi avec variables résolues et basculez entre JSON formaté et vue Raw.'
      },
      {
        icon: 'lock',
        title: 'Confidentialité 100 % Local-First',
        desc: 'Collections, environnements et historique restent dans un fichier JSON local ou chrome.storage. Zéro compte, zéro télémétrie.'
      }
    ]
  },
  platformsSection: {
    kicker: 'Multiplateforme',
    title: 'Une seule base de code, bureau et navigateur',
    subtitle: 'Propulsé par le monorepo @ccapibox/core et @ccapibox/ui pour une expérience et des raccourcis identiques partout.',
    viewAll: 'Comparer les plateformes',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: 'Disponible en installateur NSIS, version portable et paquet Microsoft Store (.appx).'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: 'Build universel Apple Silicon & Intel avec menus natifs et support du mode sombre macOS.'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: 'Distribué en AppImage portable et paquet .deb pour Ubuntu / Debian.'
      },
      {
        id: 'extension',
        name: 'Extension Chrome & Edge',
        badge: 'Manifest V3',
        desc: 'Directement dans votre barre d’outils avec exécution HTTP via Service Worker et chrome.storage.'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'Clavier d’abord',
    title: 'Conçu pour la vitesse au clavier',
    subtitle: 'Personnalisez les raccourcis dans les Paramètres et conservez-les dans votre espace local.',
    items: [
      { keys: 'Ctrl + Enter', label: 'Envoyer la requête HTTP active' },
      { keys: 'Ctrl + S', label: 'Enregistrer l’onglet dans la collection' },
      { keys: 'Alt + Shift + F', label: 'Formater le JSON du corps de requête' }
    ]
  },
  cta: {
    title: 'Prêt pour un client API plus léger ?',
    subtitle: 'Local-first et sans compte obligatoire. Téléchargez l’application bureau ou l’extension Chrome / Edge.',
    primary: 'Téléchargements'
  },
  featuresPage: {
    kicker: 'Fonctionnalités',
    title: 'Un atelier concentré sur les API HTTP',
    subtitle: 'Chaque outil est pensé pour le débogage quotidien — rapide, lisible et sans encombrement.',
    methodsTitle: 'Les 7 méthodes HTTP standard',
    methodsDesc: 'GET, POST, PUT, PATCH, DELETE, HEAD et OPTIONS avec badges colorés, code statut, latence et taille.',
    groups: [
      {
        tag: 'Request Builder',
        title: 'Construction de requêtes structurée',
        points: [
          'Éditeur clé-valeur pour Params avec activation individuelle et fusion propre dans l’URL',
          'En-têtes par défaut intelligents (Accept & Content-Type) entièrement personnalisables',
          'Authentification : None, Bearer Token, Basic Auth et API Key (Header ou Query)',
          'Modes Body : None, JSON (formatage en un clic), Raw Text, x-www-form-urlencoded et multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: 'Productivité multi-onglets & persistance',
        points: [
          'Multi-onglets avec indicateurs non enregistrés et restauration automatique au redémarrage',
          'Collections avec renommage en ligne, recherche, menus contextuels et glisser-déposer',
          'Historique automatique enregistrant méthode, URL, statut et latence pour rejouer en un clic',
          'Barre latérale et panneaux redimensionnables mémorisés entre les sessions'
        ]
      },
      {
        tag: 'Environments & Export',
        title: 'Variables & export cURL',
        points: [
          'Interpolation {{variable}} dans URL, Params, Headers, Auth et Body',
          'Basculez entre Local, Staging et Production depuis la barre supérieure',
          'Copiez vos requêtes résolues en commandes cURL propres en un clic',
          'Thèmes Sombre / Clair et raccourcis clavier personnalisables'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: 'Local-First & confidentialité intégrée',
        points: [
          'L’application bureau stocke les données localement dans userData/ccapibox-workspace.json',
          'L’extension navigateur utilise chrome.storage sans serveur externe',
          'Vérification de mise à jour optionnelle via https://www.ccapibox.com/version.json',
          'Moteur unifié bureau & extension, démarrage rapide et empreinte légère'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'Plateformes & Architecture',
    title: 'Bureau et navigateur, une expérience unifiée',
    subtitle: 'Un noyau commun et une interface Vue 3 adaptés à chaque environnement via PlatformAdapter.',
    archTitle: 'Architecture Monorepo',
    archDesc: 'L’abstraction HTTP et Storage derrière PlatformAdapter maintient Bureau, Extension et Web parfaitement alignés.',
    tableHeaders: ['Plateforme', 'Distribution', 'Moteur HTTP', 'Stockage', 'CORS'],
    rows: [
      ['Windows', 'Installateur NSIS / Portable / Microsoft Store (.appx)', 'Electron Main IPC fetch', 'JSON local (userData)', 'Contourné'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron Main IPC fetch', 'JSON local (userData)', 'Contourné'],
      ['Linux', 'AppImage / paquet .deb', 'Electron Main IPC fetch', 'JSON local (userData)', 'Contourné'],
      ['Chrome / Edge', 'Extension Manifest V3', 'Background Service Worker', 'chrome.storage.local', 'Contourné (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'Télécharger',
    title: 'Télécharger CCApiBox',
    subtitle: 'Dernière version v0.1.0. Choisissez votre plateforme et testez vos API immédiatement.',
    detectedPrefix: 'Système détecté : ',
    recommended: 'Recommandé',
    comingSoon: 'Bientôt',
    githubReleases: 'Télécharger sur GitHub Releases',
    viewRepo: 'Voir le dépôt GitHub',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: 'Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (NSIS)', 'CCApiBox 0.1.0.exe (Portable)', 'Microsoft Store (.appx)'],
        cta: 'Télécharger pour Windows'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Apple Silicon & Intel (Universal)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: 'Télécharger pour macOS'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: 'Principales distributions Linux',
        formats: ['AppImage (Universel)', '.deb (Ubuntu / Debian)'],
        cta: 'Télécharger pour Linux'
      },
      {
        id: 'extension',
        name: 'Extension Chrome & Edge',
        desc: 'Extension Manifest V3',
        formats: ['Chrome Web Store (Google Chrome)', 'Microsoft Edge Add-ons (Microsoft Edge)'],
        cta: 'Chrome Web Store',
        ctaEdge: 'Edge Add-ons'
      }
    ],
    buildFromSourceTitle: 'Compiler depuis les sources',
    buildFromSourceDesc: 'Pour personnaliser ou packager localement pour n’importe quelle cible :'
  },
  docsPage: {
    kicker: 'Documentation',
    title: 'Démarrage rapide & Guides',
    subtitle: 'Tout ce qu’il faut pour lancer, configurer et packager CCApiBox.',
    sections: [
      {
        id: 'quickstart',
        title: '1. Démarrage rapide',
        body: 'Clonez le dépôt, installez les dépendances et lancez l’aperçu Web, l’app Electron ou le build de l’extension.',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# Aperçu rapide Web UI
npm run dev:web

# Application Electron
npm run dev:desktop

# Compiler l'extension Chrome / Edge MV3
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. Environnements & interpolation {{variable}}',
        body: 'Ouvrez Environments dans la barre latérale pour créer vos environnements. Utilisez {{variableName}} dans URL, Params, Headers, Auth ou Body.',
        code: `# Exemple d'URL
{{baseUrl}}/v1/users/{{userId}}

# Exemple d'en-tête Authorization
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. Charger l’extension Chrome / Edge',
        body: 'Après npm run build:extension, ouvrez chrome://extensions ou edge://extensions, activez le Mode développeur, cliquez sur Charger l’extension non empaquetée et choisissez apps/extension/dist.',
        code: `npm run build:extension
# Chrome: chrome://extensions
# Edge:   edge://extensions
# Dossier: apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. Empaquetage multiplateforme',
        body: 'CCApiBox utilise electron-builder pour générer les installateurs de bureau :',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. Stockage local',
        body: 'Les versions bureau enregistrent votre espace dans userData/ccapibox-workspace.json ; l’extension utilise chrome.storage. Vos données restent sur votre appareil.'
      }
    ]
  },
  privacyPage: {
    kicker: 'Confidentialité',
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : 5 décembre 2026',
    intro:
      'CCApiBox est un client API local-first pour Windows, macOS, Linux et les extensions Chrome / Edge. La protection de vos données est au cœur de sa conception.',
    sections: [
      {
        title: '1. Aucune collecte de données personnelles',
        body: 'CCApiBox ne demande aucun compte et n’inclut ni analytics, ni publicité, ni télémétrie. Nous ne collectons ni ne vendons vos données, clés API, requêtes ou réponses.'
      },
      {
        title: '2. Stockage uniquement local',
        body: 'Toutes vos collections, variables, historique, thème et raccourcis sont stockés localement dans userData/ccapibox-workspace.json (bureau) ou chrome.storage (extension).'
      },
      {
        title: '3. Requêtes réseau & permissions de l’extension',
        body: 'L’extension demande <all_urls> et storage uniquement pour exécuter vos requêtes HTTP via le Service Worker MV3 (sans blocage CORS) et sauvegarder votre espace local. Elle ne lit jamais votre navigation.'
      },
      {
        title: '4. Vérification optionnelle des mises à jour',
        body: 'Les versions bureau directes peuvent consulter https://www.ccapibox.com/version.json en lecture seule pour détecter une nouvelle version, sans envoyer d’identifiant utilisateur.'
      },
      {
        title: '5. Contact',
        body: 'Pour toute question relative à la confidentialité, rendez-vous sur https://www.ccapibox.com.'
      }
    ]
  },
  notFound: {
    title: '404 · Page introuvable',
    desc: 'La page demandée n’existe pas ou a été déplacée.',
    backHome: 'Retour à l’accueil'
  },
  footer: {
    desc: 'Client API multiplateforme léger et local-first pour Windows, macOS, Linux et extensions Chrome / Edge.',
    product: 'Produit',
    resources: 'Ressources',
    legal: 'Légal & Support',
    issues: 'Signaler un bug',
    releases: 'Versions',
    copyright: '© 2026 CCApiBox (ccapibox.com). Tous droits réservés.'
  }
};
