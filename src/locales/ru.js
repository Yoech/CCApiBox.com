export default {
  brand: {
    name: 'CCApiBox',
    tagline: 'Бесплатный, чистый и лёгкий HTTP & REST API клиент',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — Бесплатный, чистый и лёгкий HTTP & REST API клиент',
    description:
      'Бесплатный, чистый и лёгкий HTTP & REST API клиент с неограниченными запросами, коллекциями, окружениями и экспортом cURL для Windows, macOS, Linux и Chrome / Edge.',
    keywords: 'CCApiBox, бесплатный API клиент, HTTP клиент, REST API клиент, безлимитные запросы, альтернатива Postman, экспорт cURL',
    ogLocale: 'ru_RU'
  },
  nav: {
    home: 'Главная',
    features: 'Возможности',
    platforms: 'Платформы',
    download: 'Скачать',
    docs: 'Документация',
    privacy: 'Конфиденциальность',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · Десктопные приложения и расширение для браузера',
    titleLine1: 'Быстрая и удобная',
    titleHighlight: 'отладка API',
    subtitle:
      'Бесплатный, чистый и лёгкий HTTP & REST API клиент с неограниченными запросами, коллекциями, окружениями и экспортом cURL. Работает на Windows, macOS, Linux и в Chrome / Edge — без CORS и без обязательного входа.',
    ctaDownload: 'Скачать сейчас',
    ctaFeatures: 'Возможности',
    ctaGithub: 'Исходный код',
    trustPills: [
      'Бесплатно · Безлимитные запросы, коллекции и окружения',
      'Чистый и лёгкий · Без ограничений CORS',
      'Local-First · Без входа · Экспорт cURL'
    ]
  },
  mockup: {
    title: 'Интерактивное превью · Нажмите Send для тестового запроса',
    collections: 'Коллекции',
    environments: 'Окружения',
    history: 'История',
    envLabel: 'Окружение',
    send: 'Send',
    sending: 'Отправка...',
    copyCurl: 'Копировать cURL',
    copied: 'cURL скопирован',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: 'Ответ',
    pretty: 'Pretty',
    raw: 'Raw',
    status: 'Статус',
    time: 'Время',
    size: 'Размер',
    hint: 'Переключайте запросы слева или окружение справа вверху, чтобы увидеть подстановку {{baseUrl}} и генерацию cURL.'
  },
  highlights: {
    kicker: 'Почему CCApiBox',
    title: 'Всё нужное разработчику — и ничего лишнего',
    subtitle: 'Без облачной привязки и долгого запуска. CCApiBox делает повседневную работу с HTTP быстрой и предсказуемой.',
    items: [
      {
        icon: 'bolt',
        title: 'Нативный HTTP без ограничений CORS',
        desc: 'Десктоп отправляет запросы через главный процесс Electron, а расширение — через MV3 Service Worker, полностью обходя CORS.'
      },
      {
        icon: 'braces',
        title: 'Переменные окружения {{variable}}',
        desc: 'Подставляйте {{variable}} в URL, Params, Headers, Auth и Body и переключайтесь между Local, Staging и Production в один клик.'
      },
      {
        icon: 'shield',
        title: 'Авторизация и 5 режимов Body',
        desc: 'Поддержка Bearer Token, Basic Auth и API Key (Header / Query), а также JSON, Raw Text, x-www-form-urlencoded и multipart/form-data.'
      },
      {
        icon: 'layers',
        title: 'Вкладки и Drag-and-Drop коллекций',
        desc: 'Работа в нескольких вкладках с индикацией несохранённых изменений, перетаскивание запросов, контекстные меню и мгновенный поиск.'
      },
      {
        icon: 'terminal',
        title: 'Экспорт cURL и форматирование JSON',
        desc: 'Генерируйте готовые команды cURL с подставленными переменными и переключайте отображение ответа между Pretty и Raw.'
      },
      {
        icon: 'lock',
        title: '100% Local-First приватность',
        desc: 'Коллекции, окружения и история хранятся в локальном JSON-файле или chrome.storage. Без аккаунтов и телеметрии.'
      }
    ]
  },
  platformsSection: {
    kicker: 'Кроссплатформенность',
    title: 'Единая архитектура для ПК и браузера',
    subtitle: 'Монорепозиторий @ccapibox/core и @ccapibox/ui обеспечивает одинаковый интерфейс и горячие клавиши на всех платформах.',
    viewAll: 'Сравнить платформы',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: 'Установщик NSIS, портативная версия и пакет Microsoft Store (.appx).'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: 'Универсальная сборка для Apple Silicon и Intel с нативным меню и тёмной темой macOS.'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: 'Готовые пакеты AppImage и .deb для Ubuntu, Debian и других дистрибутивов Linux.'
      },
      {
        id: 'extension',
        name: 'Расширение Chrome и Edge',
        badge: 'Manifest V3',
        desc: 'Всегда под рукой на панели браузера с HTTP через Service Worker и хранением в chrome.storage.'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'Горячие клавиши',
    title: 'Создано для работы с клавиатуры',
    subtitle: 'Настройте сочетания клавиш под себя — параметры сохраняются в локальном рабочем пространстве.',
    items: [
      { keys: 'Ctrl + Enter', label: 'Отправить текущий HTTP-запрос' },
      { keys: 'Ctrl + S', label: 'Сохранить активную вкладку в коллекцию' },
      { keys: 'Alt + Shift + F', label: 'Отформатировать JSON в теле запроса' }
    ]
  },
  cta: {
    title: 'Готовы к более лёгкому API-клиенту?',
    subtitle: 'Локальное хранение и без обязательной регистрации. Скачайте приложение или установите расширение Chrome / Edge.',
    primary: 'Перейти к загрузкам'
  },
  featuresPage: {
    kicker: 'Возможности',
    title: 'Удобная рабочая среда для HTTP API',
    subtitle: 'Каждый элемент создан для реальной отладки — быстро, понятно и без визуального шума.',
    methodsTitle: 'Все 7 стандартных HTTP-методов',
    methodsDesc: 'GET, POST, PUT, PATCH, DELETE, HEAD и OPTIONS с цветовой индикацией, статусом ответа, временем и размером.',
    groups: [
      {
        tag: 'Request Builder',
        title: 'Структурированный конструктор запросов',
        points: [
          'Редактор Params с чекбоксами, описаниями и аккуратной сборкой URL',
          'Умные заголовки по умолчанию (Accept и Content-Type) с полным контролем',
          'Авторизация: None, Bearer Token, Basic Auth и API Key (Header или Query)',
          'Режимы Body: None, JSON (форматирование в один клик), Raw Text, x-www-form-urlencoded и multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: 'Вкладки и сохранение состояния',
        points: [
          'Многовкладочный интерфейс с индикаторами изменений и автовосстановлением при запуске',
          'Коллекции с переименованием на месте, поиском, контекстным меню и Drag-and-Drop',
          'Автоматическая история запросов с методом, URL, кодом ответа и задержкой',
          'Изменяемая ширина боковой панели и сплит-панелей с запоминанием настроек'
        ]
      },
      {
        tag: 'Environments & Export',
        title: 'Переменные и экспорт cURL',
        points: [
          'Подстановка {{variable}} в URL, Params, Headers, Auth и Body',
          'Переключение Local / Staging / Production прямо из верхней панели',
          'Копирование готовой команды cURL в один клик',
          'Тёмная и светлая темы + настраиваемые горячие клавиши'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: 'Local-First и приватность',
        points: [
          'Десктоп сохраняет рабочее пространство локально в userData/ccapibox-workspace.json',
          'Расширение использует chrome.storage без внешних серверов',
          'Опциональная проверка обновлений через https://www.ccapibox.com/version.json',
          'Единый быстрый движок для десктопа и браузерного расширения с минимальным потреблением ресурсов'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'Платформы и архитектура',
    title: 'ПК и браузер — единый опыт',
    subtitle: 'Общее ядро и интерфейс Vue 3 адаптируются к каждой среде через PlatformAdapter.',
    archTitle: 'Архитектура Monorepo',
    archDesc: 'Абстракция HTTP и Storage за PlatformAdapter синхронизирует Десктоп, Расширение и Веб-превью.',
    tableHeaders: ['Платформа', 'Формат', 'HTTP-движок', 'Хранилище', 'CORS'],
    rows: [
      ['Windows', 'NSIS / Portable / Microsoft Store (.appx)', 'Electron Main IPC fetch', 'Локальный JSON (userData)', 'Без ограничений'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron Main IPC fetch', 'Локальный JSON (userData)', 'Без ограничений'],
      ['Linux', 'AppImage / пакет .deb', 'Electron Main IPC fetch', 'Локальный JSON (userData)', 'Без ограничений'],
      ['Chrome / Edge', 'Расширение Manifest V3', 'Background Service Worker', 'chrome.storage.local', 'Без ограничений (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'Скачать',
    title: 'Скачать CCApiBox',
    subtitle: 'Актуальная версия v0.1.0. Выберите свою платформу и начните работу за секунды.',
    detectedPrefix: 'Обнаруженная ОС: ',
    recommended: 'Рекомендуется',
    comingSoon: 'Скоро',
    githubReleases: 'Скачать с GitHub Releases',
    viewRepo: 'Репозиторий на GitHub',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: 'Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (NSIS)', 'CCApiBox 0.1.0.exe (Portable)', 'Microsoft Store (.appx)'],
        cta: 'Скачать для Windows'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Apple Silicon и Intel (Universal)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: 'Скачать для macOS'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: 'Основные дистрибутивы Linux',
        formats: ['AppImage (Универсальный)', '.deb (Ubuntu / Debian)'],
        cta: 'Скачать для Linux'
      },
      {
        id: 'extension',
        name: 'Расширение Chrome и Edge',
        desc: 'Расширение Manifest V3',
        formats: ['Chrome Web Store (Google Chrome)', 'Microsoft Edge Add-ons (Microsoft Edge)'],
        cta: 'Chrome Web Store',
        ctaEdge: 'Edge Add-ons'
      }
    ],
    buildFromSourceTitle: 'Сборка из исходного кода',
    buildFromSourceDesc: 'Если хотите кастомизировать или собрать пакет локально:'
  },
  docsPage: {
    kicker: 'Документация',
    title: 'Быстрый старт и руководства',
    subtitle: 'Всё для запуска, настройки и сборки CCApiBox на десктопе и в браузере.',
    sections: [
      {
        id: 'quickstart',
        title: '1. Быстрый старт и разработка',
        body: 'Клонируйте репозиторий, установите зависимости и запустите Web UI, Electron или сборку расширения.',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# Быстрый просмотр Web UI
npm run dev:web

# Десктоп Electron в режиме разработки
npm run dev:desktop

# Сборка расширения Chrome / Edge MV3
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. Окружения и переменные {{variable}}',
        body: 'Откройте Environments слева, создайте Local или Production и используйте {{variableName}} в URL, Params, Headers, Auth и Body.',
        code: `# Пример URL
{{baseUrl}}/v1/users/{{userId}}

# Пример заголовка Authorization
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. Установка расширения Chrome / Edge',
        body: 'После npm run build:extension откройте chrome://extensions или edge://extensions, включите режим разработчика, нажмите «Загрузить распакованное расширение» и выберите apps/extension/dist.',
        code: `npm run build:extension
# Chrome: chrome://extensions
# Edge:   edge://extensions
# Папка:  apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. Сборка установщиков',
        body: 'CCApiBox использует electron-builder для упаковки под все десктопные ОС:',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. Локальное хранение данных',
        body: 'Десктоп сохраняет данные в userData/ccapibox-workspace.json, а расширение — в chrome.storage. Все данные остаются на вашем устройстве.'
      }
    ]
  },
  privacyPage: {
    kicker: 'Конфиденциальность',
    title: 'Политика конфиденциальности',
    updated: 'Последнее обновление: 5 декабря 2026 г.',
    intro:
      'CCApiBox — это local-first API-клиент для Windows, macOS, Linux и расширений Chrome / Edge. Защита ваших данных — ключевой принцип проекта.',
    sections: [
      {
        title: '1. Мы не собираем персональные данные',
        body: 'CCApiBox не требует регистрации и не содержит аналитики, рекламных трекеров или телеметрии. Мы не собираем и не передаём ваши данные, API-ключи, запросы или ответы.'
      },
      {
        title: '2. Только локальное хранение',
        body: 'Все коллекции, переменные окружения, история, тема и горячие клавиши хранятся исключительно на вашем устройстве (userData/ccapibox-workspace.json или chrome.storage).'
      },
      {
        title: '3. Сетевые запросы и права расширения',
        body: 'Расширение запрашивает <all_urls> и storage исключительно для выполнения HTTP-запросов, инициированных вами через MV3 Service Worker (в обход CORS), и сохранения локального состояния. История браузера никогда не читается.'
      },
      {
        title: '4. Опциональная проверка обновлений',
        body: 'Прямые десктопные сборки могут выполнять read-only запрос к https://www.ccapibox.com/version.json для проверки новых версий без отправки каких-либо идентификаторов.'
      },
      {
        title: '5. Контакты',
        body: 'По вопросам конфиденциальности и безопасности посетите https://www.ccapibox.com.'
      }
    ]
  },
  notFound: {
    title: '404 · Страница не найдена',
    desc: 'Запрошенная страница не существует или была перемещена.',
    backHome: 'На главную'
  },
  footer: {
    desc: 'Лёгкий кроссплатформенный local-first API-клиент для Windows, macOS, Linux и расширений Chrome / Edge.',
    product: 'Продукт',
    resources: 'Ресурсы',
    legal: 'Правовая информация',
    issues: 'Сообщить о проблеме',
    releases: 'Релизы',
    copyright: '© 2026 CCApiBox (ccapibox.com). Все права защищены.'
  }
};
