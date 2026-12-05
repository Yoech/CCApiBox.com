export default {
  brand: {
    name: 'CCApiBox',
    tagline: '免费、纯净、轻量的 HTTP & REST API 客户端',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — 免费、纯净、轻量的 HTTP & REST API 客户端',
    description:
      '免费、纯净、轻量的 HTTP & REST API 客户端，支持无限请求、无限集合、无限环境变量与一键 cURL 导出。覆盖 Windows、macOS、Linux 与 Chrome / Edge 扩展，本地优先、无需登录。',
    keywords: 'CCApiBox, 免费 API 调试工具, HTTP 客户端, REST API 客户端, 无限集合, Postman 替代品, cURL 导出, Chrome 扩展, Edge 扩展',
    ogLocale: 'zh_CN'
  },
  nav: {
    home: '首页',
    features: '核心特性',
    platforms: '全平台',
    download: '下载',
    docs: '文档',
    privacy: '隐私政策',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · 桌面端 & 浏览器扩展同步推出',
    titleLine1: '轻装上阵，专注每一次',
    titleHighlight: 'API 调试',
    subtitle:
      '免费、纯净、轻量的 HTTP & REST API 客户端，提供无限请求、无限集合、无限环境变量与一键 cURL 导出。支持 Windows、macOS、Linux 与 Chrome / Edge 扩展，原生绕过 CORS、100% 本地存储、无需登录。',
    ctaDownload: '立即下载',
    ctaFeatures: '探索功能',
    ctaGithub: '查看源码',
    trustPills: [
      '完全免费 · 无限请求 / 集合 / 环境',
      '纯净轻量 · 原生 HTTP 无 CORS 限制',
      '本地优先 · 无需登录 · 一键 cURL 导出'
    ]
  },
  mockup: {
    title: '在线交互体验 · 点击右侧 Send 试发模拟请求',
    collections: '集合',
    environments: '环境变量',
    history: '历史记录',
    envLabel: '当前环境',
    send: 'Send',
    sending: 'Sending...',
    copyCurl: 'Copy cURL',
    copied: '已复制 cURL',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: 'Response',
    pretty: 'Pretty',
    raw: 'Raw',
    status: '状态',
    time: '耗时',
    size: '大小',
    hint: '切换左侧集合请求或右上角环境，即可实时查看 {{baseUrl}} 变量替换与 cURL 生成。'
  },
  highlights: {
    kicker: 'Why CCApiBox',
    title: '开发者日常所需的一切，恰到好处',
    subtitle: '去掉臃肿的云端强绑定与漫长启动时间，把最核心的 HTTP 调试体验打磨得流畅顺手。',
    items: [
      {
        icon: 'bolt',
        title: '原生 HTTP，告别 CORS',
        desc: '桌面端通过 Electron 主进程发起请求，浏览器扩展通过 MV3 Service Worker 代理，彻底避开浏览器跨域限制。'
      },
      {
        icon: 'braces',
        title: '{{variable}} 多环境插值',
        desc: '支持在 URL、Params、Headers、Auth 与 Body 中使用 {{variable}} 占位符，开发 / 测试 / 生产环境一键切换。'
      },
      {
        icon: 'shield',
        title: '完整鉴权与 5 种 Body 模式',
        desc: '内置 Bearer Token、Basic Auth、API Key（Header / Query）鉴权，支持 JSON、Raw Text、x-www-form-urlencoded 与 multipart/form-data。'
      },
      {
        icon: 'layers',
        title: '多标签页与拖拽集合管理',
        desc: '支持多标签页并行调试、未保存状态提示、集合内拖拽排序与跨集合移动、右键菜单与实时搜索过滤。'
      },
      {
        icon: 'terminal',
        title: '一键导出 cURL 与 JSON 格式化',
        desc: '将解析环境变量后的完整请求一键生成标准 cURL 命令，内置响应与请求体 JSON 美化与原始视图切换。'
      },
      {
        icon: 'lock',
        title: '100% 本地优先，零隐私焦虑',
        desc: '所有集合、环境变量与历史记录均保存在本地 JSON 文件或 chrome.storage，无需注册账号，不上传任何业务数据。'
      }
    ]
  },
  platformsSection: {
    kicker: 'Cross-Platform',
    title: '一套架构，覆盖桌面与浏览器',
    subtitle: '基于 @ccapibox/core 与 @ccapibox/ui Monorepo 架构，无论在桌面应用还是浏览器扩展中，交互与快捷键完全一致。',
    viewAll: '查看全部平台支持',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: '提供安装版、免安装便携版与 Microsoft Store (.appx) 构建，启动迅速，原生系统集成。'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: '支持 Apple Silicon 与 Intel 通用包，适配 macOS 深色模式与原生菜单栏体验。'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: '提供开箱即用的 AppImage 与 Debian/Ubuntu .deb 安装包，轻松融入 Linux 开发环境。'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge 扩展',
        badge: 'Manifest V3',
        desc: '轻巧驻留浏览器工具栏，基于 Service Worker 发送请求，随手调试接口无需切换窗口。'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'Keyboard First',
    title: '为键盘流效率而生',
    subtitle: '所有核心操作均支持自定义快捷键，并持久化保存在本地工作区配置中。',
    items: [
      { keys: 'Ctrl + Enter', label: '发送当前 HTTP 请求' },
      { keys: 'Ctrl + S', label: '保存当前标签页到集合' },
      { keys: 'Alt + Shift + F', label: '格式化请求 Body 中的 JSON' }
    ]
  },
  cta: {
    title: '准备好体验更轻快的 API 调试了吗？',
    subtitle: '无需注册账号、本地优先、下载即用。选择适合你操作系统的版本，或直接安装浏览器扩展。',
    primary: '前往下载中心'
  },
  featuresPage: {
    kicker: 'Features',
    title: '专注、顺手的 API 工作台',
    subtitle: '每一项功能都源自真实的前后端联调场景，没有多余的干扰，只留高效的工具。',
    methodsTitle: '支持全部 7 种标准 HTTP 方法',
    methodsDesc: 'GET、POST、PUT、PATCH、DELETE、HEAD、OPTIONS，配色清晰直观，响应状态码、耗时与体积一目了然。',
    groups: [
      {
        tag: 'Request Builder',
        title: '结构化请求构建器',
        points: [
          'Query Params 与 URL 自动拼接与同步，支持单项启用/禁用与备注说明',
          'Headers 键值对编辑器，自动补充 Accept 与 Content-Type 合理默认值',
          'Auth 支持 None、Bearer Token、Basic Auth、API Key（Header 或 Query）',
          'Body 支持 None、JSON（一键格式化）、Raw Text、x-www-form-urlencoded、multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: '高效工作区与持久化',
        points: [
          '多标签页并行调试，保留未保存（dirty）状态，重启自动恢复打开的标签页',
          'Collections 集合支持新建、内联重命名、搜索过滤、拖拽排序与跨集合移动',
          'History 自动记录每次请求的方法、URL、状态码与耗时，点击即可回溯重发',
          '侧边栏宽度与请求/响应分屏比例自由拖拽，自动记忆布局偏好'
        ]
      },
      {
        tag: 'Environments & Export',
        title: '环境变量与 cURL 导出',
        points: [
          '使用 {{variable}} 语法在 URL、Params、Headers、Auth、Body 中动态插值',
          '多套环境（如 Local / Staging / Production）随时在顶栏一键切换',
          '一键生成标准 cURL 命令（已解析当前环境变量），方便分享给后端或写入终端',
          '深色 / 浅色双主题切换与可自定义的全局快捷键设置'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: '本地优先与隐私保护',
        points: [
          '桌面端自动将数据保存至本地用户目录 ccapibox-workspace.json',
          'Chrome / Edge 扩展使用 chrome.storage 持久化，完全不依赖外部服务器',
          '内置可选版本更新检查（https://www.ccapibox.com/version.json），商店版由商店自动更新',
          '原生桌面与浏览器扩展统一引擎，启动迅速、占用极低'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'Platforms & Architecture',
    title: '桌面与浏览器，全场景覆盖',
    subtitle: '同一份核心引擎与 UI 组件库，为不同运行环境匹配最合适的网络与存储适配器。',
    archTitle: 'Monorepo 分层架构',
    archDesc: '通过 PlatformAdapter 抽象 HTTP 与 Storage，实现桌面端、浏览器扩展与 Web 预览的零重复开发。',
    tableHeaders: ['平台', '分发形式', 'HTTP 引擎', '存储方式', 'CORS 限制'],
    rows: [
      ['Windows', 'NSIS 安装包 / Portable 便携版 / Microsoft Store (.appx)', 'Electron 主进程原生 fetch (IPC)', '本地 JSON 文件 (userData)', '无限制'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron 主进程原生 fetch (IPC)', '本地 JSON 文件 (userData)', '无限制'],
      ['Linux', 'AppImage / .deb 安装包', 'Electron 主进程原生 fetch (IPC)', '本地 JSON 文件 (userData)', '无限制'],
      ['Chrome / Edge', 'Manifest V3 浏览器扩展', 'Background Service Worker', 'chrome.storage.local', '无限制 (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'Download',
    title: '下载 CCApiBox',
    subtitle: '当前最新版本 v0.1.0。选择你的平台，即刻开启轻量本地 API 调试体验。',
    detectedPrefix: '已为你识别当前系统：',
    recommended: '推荐',
    comingSoon: '敬请期待',
    githubReleases: '前往 GitHub Releases 下载',
    viewRepo: '查看 GitHub 仓库',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: '支持 Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (NSIS 安装版)', 'CCApiBox 0.1.0.exe (便携免安装版)', 'Microsoft Store (.appx)'],
        cta: '下载 Windows 版'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: '支持 Apple Silicon & Intel (Universal)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: '下载 macOS 版'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: '支持主流 Linux 发行版',
        formats: ['AppImage (通用可执行包)', '.deb (Ubuntu / Debian)'],
        cta: '下载 Linux 版'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge 扩展',
        desc: 'Manifest V3 浏览器扩展',
        formats: ['Chrome Web Store 官方上架', 'Microsoft Edge Add-ons 官方上架'],
        cta: 'Chrome 应用商店',
        ctaEdge: 'Edge 加载项商店'
      }
    ],
    buildFromSourceTitle: '从源码自行构建',
    buildFromSourceDesc: '如果你希望定制功能或本地打包任意平台，只需几条命令即可完成：'
  },
  docsPage: {
    kicker: 'Documentation',
    title: '快速上手文档',
    subtitle: '涵盖环境变量、鉴权配置、快捷键、浏览器扩展加载以及本地数据位置。',
    sections: [
      {
        id: 'quickstart',
        title: '1. 快速开始与本地开发',
        body: '克隆仓库后安装依赖，即可分别启动 Web UI 预览、Electron 桌面端开发模式，或构建 Chrome / Edge 扩展包。',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# Web UI 快速预览
npm run dev:web

# 启动 Electron 桌面客户端
npm run dev:desktop

# 构建 Chrome / Edge 浏览器扩展
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. 环境变量与 {{variable}} 插值',
        body: '在左侧栏切换至 Environments，新建或编辑环境（例如 Local、Production），添加键值对如 baseUrl 与 token。随后即可在 URL、Query Params、Headers、Auth Token 与 Request Body 中使用 {{baseUrl}} 或 {{token}}。未定义的变量会保持原样，避免误替换。',
        code: `# 示例 URL
{{baseUrl}}/v1/users/{{userId}}

# 示例 Authorization Header
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. 加载 Chrome / Edge 浏览器扩展',
        body: '运行 npm run build:extension 后，扩展产物会输出至 apps/extension/dist。打开 chrome://extensions 或 edge://extensions，开启右上角“开发者模式”，点击“加载已解压的扩展程序”，选择 apps/extension/dist 目录即可使用。',
        code: `npm run build:extension
# 在浏览器地址栏打开：
# Chrome: chrome://extensions
# Edge:   edge://extensions
# 加载目录：apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. 多平台打包命令',
        body: 'CCApiBox 使用 electron-builder 支持多平台桌面应用打包：',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. 本地数据与隐私存储',
        body: '桌面端将工作区（集合、环境、历史记录、主题与快捷键配置）自动保存为本地 JSON 文件：userData/ccapibox-workspace.json；浏览器扩展则使用 chrome.storage 本地存储。所有数据均保留在你的设备上，方便随时备份或迁移。'
      }
    ]
  },
  privacyPage: {
    kicker: 'Privacy Policy',
    title: '隐私政策',
    updated: '最后更新日期：2026-12-05',
    intro:
      'CCApiBox 是一款本地优先（Local-First）的 API 调试客户端，适用于 Windows、macOS、Linux 桌面端以及 Google Chrome / Microsoft Edge 浏览器扩展。我们高度重视你的数据安全与隐私。',
    sections: [
      {
        title: '1. 我们不收集个人数据',
        body: 'CCApiBox 无需注册账号或登录，不包含任何第三方统计分析、广告追踪或遥测 SDK。我们不会收集、存储或出售你的姓名、邮箱、IP 地址、API 密钥、请求参数或响应内容。'
      },
      {
        title: '2. 本地数据存储',
        body: '你创建的 API 集合、环境变量、请求历史、主题偏好和自定义快捷键仅保存在你的本地设备中：桌面应用存储在系统应用数据目录的 ccapibox-workspace.json 文件中；浏览器扩展存储在浏览器本地的 chrome.storage 中。你可以随时清空或删除这些本地数据。'
      },
      {
        title: '3. 网络请求与权限说明',
        body: '浏览器扩展申请 <all_urls> 主机权限及 storage 权限，仅用于在用户主动点击发送时，通过 Manifest V3 Service Worker 向用户指定的目标接口发起 HTTP 请求（以绕过浏览器 CORS 限制）以及保存本地工作区状态。CCApiBox 不会在后台静默访问或读取你的网页浏览记录。'
      },
      {
        title: '4. 版本更新检查',
        body: '桌面直装版会按需向 https://www.ccapibox.com/version.json 发起只读请求以检查是否有新版本发布，该请求不携带任何用户身份或工作区数据。Microsoft Store 与浏览器扩展商店版本由对应应用商店负责更新。'
      },
      {
        title: '5. 联系我们',
        body: '如果你对本隐私政策或 CCApiBox 的安全性有任何疑问，请通过官网 https://www.ccapibox.com 联系我们。'
      }
    ]
  },
  notFound: {
    title: '404 · 页面走丢了',
    desc: '你访问的路由不存在，可能已被移动或拼写有误。',
    backHome: '返回首页'
  },
  footer: {
    desc: '轻量、本地优先的跨平台 API 调试客户端，支持 Windows、macOS、Linux 与 Chrome / Edge 浏览器扩展。',
    product: '产品',
    resources: '资源',
    legal: '合规与支持',
    issues: '反馈问题',
    releases: '版本发布',
    copyright: '© 2026 CCApiBox (ccapibox.com). 保留所有权利。'
  }
};
