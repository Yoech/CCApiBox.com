export default {
  brand: {
    name: 'CCApiBox',
    tagline: 'عميل HTTP و REST API مجاني ونظيف وخفيف',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — عميل HTTP و REST API مجاني ونظيف وخفيف',
    description:
      'عميل HTTP و REST API مجاني ونظيف وخفيف مع طلبات ومجموعات وبيئات غير محدودة وتصدير cURL، لأنظمة Windows و macOS و Linux وإضافات Chrome و Edge.',
    keywords: 'CCApiBox, عميل API مجاني, عميل HTTP, عميل REST API, طلبات غير محدودة, بديل Postman, تصدير cURL',
    ogLocale: 'ar_AR'
  },
  nav: {
    home: 'الرئيسية',
    features: 'المميزات',
    platforms: 'المنصات',
    download: 'التحميل',
    docs: 'التوثيق',
    privacy: 'الخصوصية',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · تطبيقات سطح المكتب وإضافة المتصفح',
    titleLine1: 'سريع ومركّز على',
    titleHighlight: 'تصحيح واجهات API',
    subtitle:
      'عميل HTTP و REST API مجاني ونظيف وخفيف مع طلبات ومجموعات وبيئات غير محدودة وتصدير cURL. متوفر لأنظمة Windows و macOS و Linux و Chrome / Edge — بدون قيود CORS وبدون تسجيل دخول.',
    ctaDownload: 'تحميل الآن',
    ctaFeatures: 'استكشف المميزات',
    ctaGithub: 'عرض الكود',
    trustPills: [
      'مجاني · طلبات ومجموعات وبيئات غير محدودة',
      'نظيف وخفيف · بدون قيود CORS',
      'محلي أولاً · بدون تسجيل دخول · تصدير cURL'
    ]
  },
  mockup: {
    title: 'معاينة تفاعلية · انقر على Send لتجربة طلب محاكى',
    collections: 'المجموعات',
    environments: 'البيئات',
    history: 'السجل',
    envLabel: 'البيئة',
    send: 'Send',
    sending: 'جارٍ الإرسال...',
    copyCurl: 'نسخ cURL',
    copied: 'تم نسخ cURL',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: 'الاستجابة',
    pretty: 'Pretty',
    raw: 'Raw',
    status: 'الحالة',
    time: 'الوقت',
    size: 'الحجم',
    hint: 'بدّل الطلبات من القائمة أو غيّر البيئة لمشاهدة استبدال {{baseUrl}} وتوليد أمر cURL مباشرة.'
  },
  highlights: {
    kicker: 'لماذا CCApiBox',
    title: 'كل ما يحتاجه المطور، بلا تعقيد',
    subtitle: 'تخلص من القيود السحابية والبدء البطيء. يحافظ CCApiBox على اختبار HTTP سريعاً وواضحاً وتحت سيطرتك الكاملة.',
    items: [
      {
        icon: 'bolt',
        title: 'HTTP أصلي بدون قيود CORS',
        desc: 'ينفذ تطبيق سطح المكتب الطلبات عبر عملية Electron الرئيسية، وتستخدم إضافة المتصفح Service Worker MV3 لتجاوز قيود CORS.'
      },
      {
        icon: 'braces',
        title: 'متغيرات البيئة {{variable}}',
        desc: 'استخدم {{variable}} في URL و Params و Headers و Auth و Body، وبدّل بين Local و Staging و Production بنقرة واحدة.'
      },
      {
        icon: 'shield',
        title: 'مصادقة مدمجة و 5 أوضاع للـ Body',
        desc: 'يدعم Bearer Token و Basic Auth و API Key (Header / Query)، بالإضافة إلى JSON و Raw Text و x-www-form-urlencoded و multipart/form-data.'
      },
      {
        icon: 'layers',
        title: 'تبويبات متعددة وسحب وإفلات للمجموعات',
        desc: 'اعمل على عدة تبويبات مع مؤشرات الحفظ، ورتّب الطلبات بالسحب والإفلات، مع قوائم سياقية وبحث فوري.'
      },
      {
        icon: 'terminal',
        title: 'تصدير cURL وتنسيق JSON بنقرة واحدة',
        desc: 'أنشئ أوامر cURL جاهزة للتنفيذ مع المتغيرات المحلولة، وبدّل بين عرض JSON المنسق والخام.'
      },
      {
        icon: 'lock',
        title: 'خصوصية محلية 100%',
        desc: 'تُحفظ المجموعات والبيئات والسجل في ملف JSON محلي أو chrome.storage. لا حسابات ولا تتبع ولا رفع بيانات.'
      }
    ]
  },
  platformsSection: {
    kicker: 'عبر المنصات',
    title: 'قاعدة كود واحدة لسطح المكتب والمتصفح',
    subtitle: 'بنية Monorepo تعتمد على @ccapibox/core و @ccapibox/ui لتجربة واختصارات متطابقة أينما كنت.',
    viewAll: 'مقارنة جميع المنصات',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: 'متوفر كمثبت NSIS، نسخة محمولة، وحزمة Microsoft Store (.appx).'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: 'نسخة شاملة لأجهزة Apple Silicon و Intel مع قوائم أصلية ودعم الوضع الداكن.'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: 'حزم AppImage و .deb جاهزة لتوزيعات Ubuntu و Debian و Linux.'
      },
      {
        id: 'extension',
        name: 'إضافة Chrome و Edge',
        badge: 'Manifest V3',
        desc: 'تعمل مباشرة من شريط المتصفح عبر Service Worker وتخزين chrome.storage.'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'اختصارات لوحة المفاتيح',
    title: 'مصمم لسرعة العمل بلوحة المفاتيح',
    subtitle: 'خصّص الاختصارات الأساسية في الإعدادات واحفظها في مساحة عملك المحلية.',
    items: [
      { keys: 'Ctrl + Enter', label: 'إرسال طلب HTTP الحالي' },
      { keys: 'Ctrl + S', label: 'حفظ التبويب الحالي في المجموعة' },
      { keys: 'Alt + Shift + F', label: 'تنسيق JSON في جسم الطلب' }
    ]
  },
  cta: {
    title: 'هل أنت مستعد لعميل API أخف وأسرع؟',
    subtitle: 'محلي أولاً وبدون تسجيل دخول. حمّل تطبيق سطح المكتب أو ثبّت إضافة Chrome / Edge.',
    primary: 'الذهاب للتحميلات'
  },
  featuresPage: {
    kicker: 'المميزات',
    title: 'مساحة عمل مركزة لواجهات HTTP API',
    subtitle: 'كل أداة مصممة لتصحيح الأخطاء الحقيقي — سريعة وواضحة وخالية من الفوضى.',
    methodsTitle: 'يدعم جميع طرق HTTP القياسية الـ 7',
    methodsDesc: 'GET و POST و PUT و PATCH و DELETE و HEAD و OPTIONS بألوان واضحة مع رمز الحالة وزمن الاستجابة والحجم.',
    groups: [
      {
        tag: 'Request Builder',
        title: 'منشئ طلبات منظم',
        points: [
          'محرر Params بمفاتيح وقيم مع التفعيل الفردي والوصف والدمج التلقائي في URL',
          'ترويسات افتراضية ذكية (Accept و Content-Type) مع تحكم يدوي كامل',
          'خيارات Auth: None و Bearer Token و Basic Auth و API Key (Header أو Query)',
          'أوضاع Body: None و JSON (مع تنسيق فوري) و Raw Text و x-www-form-urlencoded و multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: 'إنتاجية التبويبات المتعددة والحفظ التلقائي',
        points: [
          'تبويبات متعددة مع مؤشرات التعديل غير المحفوظ واستعادة تلقائية عند إعادة التشغيل',
          'مجموعات تدعم إعادة التسمية المباشرة والبحث والقوائم السياقية والسحب والإفلات',
          'سجل تلقائي يحفظ الطريقة والرابط ورمز الحالة والزمن لإعادة الإرسال فوراً',
          'شريط جانبي ولوحات قابلة لتغيير الحجم مع حفظ التخطيط'
        ]
      },
      {
        tag: 'Environments & Export',
        title: 'المتغيرات وتصدير cURL',
        points: [
          'استبدال {{variable}} في URL و Params و Headers و Auth و Body',
          'تبديل سريع بين بيئات Local و Staging و Production من الشريط العلوي',
          'نسخ الطلبات كأوامر cURL جاهزة بنقرة واحدة',
          'الوضع الداكن والفاتح مع اختصارات لوحة مفاتيح قابلة للتخصيص'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: 'محلي أولاً وحماية الخصوصية',
        points: [
          'يحفظ تطبيق سطح المكتب مساحة العمل محلياً في userData/ccapibox-workspace.json',
          'تستخدم الإضافة chrome.storage دون الاعتماد على خوادم خارجية',
          'فحص تحديثات اختياري عبر https://www.ccapibox.com/version.json',
          'محرك موحد لسطح المكتب والمتصفح بتشغيل سريع واستهلاك منخفض للموارد'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'المنصات والبنية',
    title: 'سطح المكتب والمتصفح بتجربة موحدة',
    subtitle: 'محرك مشترك وواجهة Vue 3 تتكيف بسلاسة مع كل بيئة عبر PlatformAdapter.',
    archTitle: 'بنية Monorepo',
    archDesc: 'عزل الشبكة والتخزين خلف PlatformAdapter يحافظ على تطابق سطح المكتب والإضافة والويب.',
    tableHeaders: ['المنصة', 'التوزيع', 'محرك HTTP', 'التخزين', 'CORS'],
    rows: [
      ['Windows', 'مثبت NSIS / محمول / Microsoft Store (.appx)', 'Electron Main IPC fetch', 'ملف JSON محلي (userData)', 'بدون قيود'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron Main IPC fetch', 'ملف JSON محلي (userData)', 'بدون قيود'],
      ['Linux', 'حزمة AppImage / .deb', 'Electron Main IPC fetch', 'ملف JSON محلي (userData)', 'بدون قيود'],
      ['Chrome / Edge', 'إضافة Manifest V3', 'Background Service Worker', 'chrome.storage.local', 'بدون قيود (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'التحميل',
    title: 'تحميل CCApiBox',
    subtitle: 'أحدث إصدار v0.1.0. اختر منصتك وابدأ اختبار واجهات API خلال ثوانٍ.',
    detectedPrefix: 'النظام المكتشف: ',
    recommended: 'موصى به',
    comingSoon: 'قريباً',
    githubReleases: 'التحميل من GitHub Releases',
    viewRepo: 'عرض مستودع GitHub',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: 'Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (مثبت NSIS)', 'CCApiBox 0.1.0.exe (محمول)', 'Microsoft Store (.appx)'],
        cta: 'تحميل نسخة Windows'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Apple Silicon و Intel (شامل)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: 'تحميل نسخة macOS'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: 'توزيعات Linux الرئيسية',
        formats: ['AppImage (شامل)', '.deb (Ubuntu / Debian)'],
        cta: 'تحميل نسخة Linux'
      },
      {
        id: 'extension',
        name: 'إضافة Chrome و Edge',
        desc: 'إضافة متصفح Manifest V3',
        formats: ['Chrome Web Store (Google Chrome)', 'Microsoft Edge Add-ons (Microsoft Edge)'],
        cta: 'Chrome Web Store',
        ctaEdge: 'Edge Add-ons'
      }
    ],
    buildFromSourceTitle: 'البناء من الكود المصدري',
    buildFromSourceDesc: 'إذا رغبت في التخصيص أو بناء الحزم محلياً لأي نظام:'
  },
  docsPage: {
    kicker: 'التوثيق',
    title: 'البدء السريع والأدلة',
    subtitle: 'كل ما تحتاجه لتشغيل وإعداد وبناء CCApiBox.',
    sections: [
      {
        id: 'quickstart',
        title: '1. البدء السريع والتطوير المحلي',
        body: 'استنسخ المستودع وثبّت الحزم لتشغيل واجهة الويب أو تطبيق Electron أو بناء إضافة المتصفح.',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# معاينة واجهة الويب
npm run dev:web

# تشغيل تطبيق سطح المكتب
npm run dev:desktop

# بناء إضافة Chrome / Edge MV3
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. البيئات ومتغيرات {{variable}}',
        body: 'انتقل إلى Environments لإنشاء بيئات مثل Local أو Production، ثم استخدم {{variableName}} في URL أو Params أو Headers أو Auth أو Body.',
        code: `# مثال URL
{{baseUrl}}/v1/users/{{userId}}

# مثال ترويسة Authorization
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. تحميل إضافة Chrome / Edge',
        body: 'بعد تشغيل npm run build:extension، افتح chrome://extensions أو edge://extensions، فعّل وضع المطور، انقر على Load unpacked واختر apps/extension/dist.',
        code: `npm run build:extension
# Chrome: chrome://extensions
# Edge:   edge://extensions
# المجلد: apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. بناء حزم سطح المكتب',
        body: 'يستخدم CCApiBox أداة electron-builder لإنشاء حزم التثبيت:',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. التخزين المحلي لمساحة العمل',
        body: 'يحفظ تطبيق سطح المكتب البيانات في userData/ccapibox-workspace.json، بينما تستخدم الإضافة chrome.storage. تبقى جميع بياناتك على جهازك.'
      }
    ]
  },
  privacyPage: {
    kicker: 'سياسة الخصوصية',
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: 5 ديسمبر 2026',
    intro:
      'CCApiBox هو عميل API محلي أولاً لأنظمة Windows و macOS و Linux وإضافات Chrome و Edge. حماية خصوصيتك مبدأ أساسي في التصميم.',
    sections: [
      {
        title: '1. لا نجمع بيانات شخصية',
        body: 'لا يتطلب CCApiBox إنشاء حساب أو تسجيل دخول ولا يحتوي على أدوات تحليلات أو تتبع إعلاني. لا نجمع أو نبيع معلوماتك الشخصية أو مفاتيح API أو الطلبات أو الاستجابات.'
      },
      {
        title: '2. تخزين محلي فقط',
        body: 'تُخزَّن جميع المجموعات والمتغيرات والسجل والمظهر والاختصارات على جهازك فقط في userData/ccapibox-workspace.json (سطح المكتب) أو chrome.storage (الإضافة).'
      },
      {
        title: '3. طلبات الشبكة وصلاحيات الإضافة',
        body: 'تطلب الإضافة صلاحيتي <all_urls> و storage فقط لتنفيذ طلبات HTTP التي تطلبها أنت عبر Service Worker MV3 (لتجاوز قيود CORS) وحفظ مساحة عملك المحلية. لا تقرأ الإضافة سجل تصفحك أبداً.'
      },
      {
        title: '4. فحص التحديثات الاختياري',
        body: 'قد ترسل النسخ المباشرة لسطح المكتب طلباً للقراءة فقط إلى https://www.ccapibox.com/version.json للتحقق من وجود إصدار أحدث دون إرسال أي معرّفات أو بيانات.'
      },
      {
        title: '5. التواصل',
        body: 'لأي استفسارات حول الخصوصية أو الأمان، يرجى زيارة https://www.ccapibox.com.'
      }
    ]
  },
  notFound: {
    title: '404 · الصفحة غير موجودة',
    desc: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
    backHome: 'العودة للرئيسية'
  },
  footer: {
    desc: 'عميل API خفيف ومحلي أولاً لأنظمة Windows و macOS و Linux وإضافات Chrome / Edge.',
    product: 'المنتج',
    resources: 'الموارد',
    legal: 'القانونية والدعم',
    issues: 'الإبلاغ عن مشكلة',
    releases: 'الإصدارات',
    copyright: '© 2026 CCApiBox (ccapibox.com). جميع الحقوق محفوظة.'
  }
};
