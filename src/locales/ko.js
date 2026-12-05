export default {
  brand: {
    name: 'CCApiBox',
    tagline: '무료, 깔끔하고 가벼운 HTTP & REST API 클라이언트',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — 무료, 깔끔하고 가벼운 HTTP & REST API 클라이언트',
    description:
      '무제한 요청, 컬렉션, 환경 변수 및 cURL 내보내기를 지원하는 무료·깔끔·경량 HTTP & REST API 클라이언트. Windows, macOS, Linux 및 Chrome / Edge 지원.',
    keywords: 'CCApiBox, 무료 API 클라이언트, HTTP 클라이언트, REST API 클라이언트, 무제한 요청, Postman 대안, cURL 내보내기',
    ogLocale: 'ko_KR'
  },
  nav: {
    home: '홈',
    features: '주요 기능',
    platforms: '지원 플랫폼',
    download: '다운로드',
    docs: '문서',
    privacy: '개인정보처리방침',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · 데스크톱 앱 & 브라우저 확장 프로그램',
    titleLine1: '가볍고 빠르게 집중하는',
    titleHighlight: 'API 디버깅',
    subtitle:
      '무료, 깔끔하고 가벼운 HTTP & REST API 클라이언트 — 무제한 요청, 무제한 컬렉션, 무제한 환경 변수 및 cURL 내보내기를 지원합니다. Windows, macOS, Linux, Chrome / Edge에서 CORS 제한 없이 로그인 없이 바로 사용하세요.',
    ctaDownload: '지금 다운로드',
    ctaFeatures: '기능 살펴보기',
    ctaGithub: '소스 코드',
    trustPills: [
      '무료 · 무제한 요청 / 컬렉션 / 환경 변수',
      '깔끔하고 가벼움 · CORS 제한 없음',
      '로컬 우선 · 로그인 불필요 · cURL 내보내기'
    ]
  },
  mockup: {
    title: '인터랙티브 미리보기 · Send를 눌러 모의 요청을 실행해 보세요',
    collections: '컬렉션',
    environments: '환경 변수',
    history: '기록',
    envLabel: '환경',
    send: 'Send',
    sending: '전송 중...',
    copyCurl: 'cURL 복사',
    copied: 'cURL 복사됨',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: '응답',
    pretty: 'Pretty',
    raw: 'Raw',
    status: '상태',
    time: '시간',
    size: '크기',
    hint: '왼쪽 요청이나 오른쪽 상단 환경을 전환하면 {{baseUrl}} 변수 치환과 cURL 생성을 실시간으로 확인할 수 있습니다.'
  },
  highlights: {
    kicker: 'Why CCApiBox',
    title: '개발자에게 꼭 필요한 기능만, 군더더기 없이',
    subtitle: '강제 클라우드 로그인과 느린 실행은 이제 그만. 매일의 HTTP 테스트를 빠르고 쾌적하게 유지하세요.',
    items: [
      {
        icon: 'bolt',
        title: 'CORS 없는 네이티브 HTTP',
        desc: '데스크톱은 Electron 메인 프로세스 IPC로, 브라우저 확장은 MV3 Service Worker로 요청을 전송해 CORS 제한을 우회합니다.'
      },
      {
        icon: 'braces',
        title: '{{variable}} 환경 변수 치환',
        desc: 'URL, Params, Headers, Auth, Body 어디서나 {{variable}}을 사용하고 Local / Staging / Production을 한 번에 전환하세요.'
      },
      {
        icon: 'shield',
        title: '내장 인증 및 5가지 Body 모드',
        desc: 'Bearer Token, Basic Auth, API Key(Header / Query)와 JSON, Raw Text, x-www-form-urlencoded, multipart/form-data를 지원합니다.'
      },
      {
        icon: 'layers',
        title: '멀티 탭 & 드래그 앤 드롭 컬렉션',
        desc: '미저장 표시가 있는 멀티 탭, 컬렉션 간 드래그 정렬/이동, 우클릭 메뉴, 실시간 검색을 제공합니다.'
      },
      {
        icon: 'terminal',
        title: '원클릭 cURL & JSON 포맷팅',
        desc: '환경 변수가 반영된 표준 cURL 명령을 한 번에 복사하고 Pretty JSON과 Raw 보기를 즉시 전환할 수 있습니다.'
      },
      {
        icon: 'lock',
        title: '100% 로컬 우선 개인정보 보호',
        desc: '컬렉션, 환경, 기록은 로컬 JSON 파일이나 chrome.storage에만 저장됩니다. 계정 등록이나 텔레메트리가 전혀 없습니다.'
      }
    ]
  },
  platformsSection: {
    kicker: 'Cross-Platform',
    title: '하나의 아키텍처로 데스크톱과 브라우저 모두 지원',
    subtitle: '@ccapibox/core 및 @ccapibox/ui 모노레포 기반으로 어디서나 동일한 워크플로와 단축키를 제공합니다.',
    viewAll: '전체 플랫폼 비교',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: 'NSIS 설치 파일, 무설치 포터블, Microsoft Store(.appx) 패키지를 지원합니다.'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: 'Apple Silicon 및 Intel 유니버설 빌드와 네이티브 메뉴, macOS 다크 모드를 지원합니다.'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: 'Ubuntu/Debian용 .deb 패키지와 범용 AppImage를 제공합니다.'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge 확장',
        badge: 'Manifest V3',
        desc: '브라우저 툴바에서 바로 실행하며 Service Worker HTTP 및 chrome.storage를 사용합니다.'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'Keyboard First',
    title: '키보드 중심의 빠른 작업 흐름',
    subtitle: '핵심 단축키를 설정에서 자유롭게 변경하고 로컬 워크스페이스에 저장할 수 있습니다.',
    items: [
      { keys: 'Ctrl + Enter', label: '현재 HTTP 요청 전송' },
      { keys: 'Ctrl + S', label: '활성 탭을 컬렉션에 저장' },
      { keys: 'Alt + Shift + F', label: '요청 Body의 JSON 포맷팅' }
    ]
  },
  cta: {
    title: '더 가벼운 API 클라이언트를 경험해 보세요',
    subtitle: '로그인 불필요, 로컬 우선. OS에 맞는 데스크톱 앱을 받거나 Chrome / Edge 확장을 설치하세요.',
    primary: '다운로드 센터'
  },
  featuresPage: {
    kicker: 'Features',
    title: 'HTTP API에 집중한 워크벤치',
    subtitle: '실제 API 디버깅에 필요한 기능만 빠르고 명확하게 담았습니다.',
    methodsTitle: '표준 HTTP 메서드 7종 모두 지원',
    methodsDesc: 'GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS 배지와 상태 코드, 응답 시간, 크기를 한눈에 확인하세요.',
    groups: [
      {
        tag: 'Request Builder',
        title: '구조화된 요청 편집기',
        points: [
          '항목별 활성/비활성, 설명 입력 및 URL 자동 병합을 지원하는 Params 편집기',
          'Accept 및 Content-Type 스마트 기본 헤더와 자유로운 수동 제어',
          'Auth: None, Bearer Token, Basic Auth, API Key(Header 또는 Query)',
          'Body: None, JSON(원클릭 포맷팅), Raw Text, x-www-form-urlencoded, multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: '멀티 탭 생산성 및 자동 저장',
        points: [
          '미저장 상태 표시와 재실행 시 열려 있던 탭 자동 복원',
          '인라인 이름 변경, 검색 필터, 우클릭 메뉴, 드래그 앤 드롭을 지원하는 컬렉션',
          '메서드, URL, 상태 코드, 응답 시간을 자동 기록해 즉시 재실행할 수 있는 히스토리',
          '사이드바 너비와 요청/응답 분할 비율 자동 기억'
        ]
      },
      {
        tag: 'Environments & Export',
        title: '환경 변수 및 cURL 내보내기',
        points: [
          'URL, Params, Headers, Auth, Body 전역에서 {{variable}} 변수 치환',
          '상단 바에서 Local / Staging / Production 환경 즉시 전환',
          '변수가 반영된 깔끔한 cURL 명령을 한 번에 복사',
          '다크/라이트 테마 및 사용자 정의 단축키 지원'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: '로컬 우선 & 개인정보 보호',
        points: [
          '데스크톱 앱은 userData/ccapibox-workspace.json에 로컬 저장',
          '브라우저 확장은 외부 서버 없이 chrome.storage 사용',
          'https://www.ccapibox.com/version.json을 통한 선택적 업데이트 확인',
          '데스크톱과 브라우저 확장을 아우르는 빠르고 가벼운 통합 엔진'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'Platforms & Architecture',
    title: '데스크톱과 브라우저, 하나의 경험',
    subtitle: '공통 코어 엔진과 Vue 3 UI를 PlatformAdapter로 각 환경에 맞게 연결합니다.',
    archTitle: '모노레포 아키텍처',
    archDesc: 'HTTP와 Storage를 PlatformAdapter 뒤에 추상화해 데스크톱, 확장, 웹 미리보기를 일관되게 유지합니다.',
    tableHeaders: ['플랫폼', '배포 형식', 'HTTP 엔진', '저장소', 'CORS'],
    rows: [
      ['Windows', 'NSIS / Portable / Microsoft Store (.appx)', 'Electron Main IPC fetch', '로컬 JSON (userData)', '우회됨'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron Main IPC fetch', '로컬 JSON (userData)', '우회됨'],
      ['Linux', 'AppImage / .deb 패키지', 'Electron Main IPC fetch', '로컬 JSON (userData)', '우회됨'],
      ['Chrome / Edge', 'Manifest V3 확장 프로그램', 'Background Service Worker', 'chrome.storage.local', '우회됨 (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'Download',
    title: 'CCApiBox 다운로드',
    subtitle: '최신 버전 v0.1.0. 플랫폼을 선택하고 바로 API 테스트를 시작하세요.',
    detectedPrefix: '감지된 운영체제: ',
    recommended: '추천',
    comingSoon: '출시 예정',
    githubReleases: 'GitHub Releases에서 다운로드',
    viewRepo: 'GitHub 저장소 보기',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: 'Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (NSIS)', 'CCApiBox 0.1.0.exe (Portable)', 'Microsoft Store (.appx)'],
        cta: 'Windows 버전 받기'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Apple Silicon & Intel (Universal)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: 'macOS 버전 받기'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: '주요 Linux 배포판',
        formats: ['AppImage (범용)', '.deb (Ubuntu / Debian)'],
        cta: 'Linux 버전 받기'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge 확장',
        desc: 'Manifest V3 브라우저 확장',
        formats: ['Chrome 웹 스토어 (Google Chrome)', 'Microsoft Edge 추가 기능 (Microsoft Edge)'],
        cta: 'Chrome 웹 스토어',
        ctaEdge: 'Edge 추가 기능'
      }
    ],
    buildFromSourceTitle: '소스에서 직접 빌드',
    buildFromSourceDesc: '기능을 커스터마이징하거나 직접 패키징하려면 아래 명령을 실행하세요:'
  },
  docsPage: {
    kicker: 'Documentation',
    title: '빠른 시작 & 가이드',
    subtitle: 'CCApiBox 실행, 설정, 확장 로드 및 패키징 방법을 안내합니다.',
    sections: [
      {
        id: 'quickstart',
        title: '1. 빠른 시작 및 로컬 개발',
        body: '저장소를 클론하고 의존성을 설치한 뒤 웹 미리보기, Electron 데스크톱 또는 확장 빌드를 실행하세요.',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# 웹 UI 미리보기
npm run dev:web

# Electron 데스크톱 개발 모드
npm run dev:desktop

# Chrome / Edge MV3 확장 빌드
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. 환경 변수 및 {{variable}} 치환',
        body: '왼쪽 사이드바의 Environments에서 Local이나 Production 환경을 만들고 URL, Params, Headers, Auth, Body에서 {{variableName}}을 사용하세요.',
        code: `# URL 예시
{{baseUrl}}/v1/users/{{userId}}

# Authorization 헤더 예시
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. Chrome / Edge 확장 프로그램 로드',
        body: 'npm run build:extension 실행 후 chrome://extensions 또는 edge://extensions를 열고 개발자 모드를 켠 뒤 apps/extension/dist 폴더를 로드하세요.',
        code: `npm run build:extension
# Chrome: chrome://extensions
# Edge:   edge://extensions
# 폴더:   apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. 데스크톱 설치 파일 패키징',
        body: 'CCApiBox는 electron-builder로 주요 데스크톱 플랫폼 패키지를 생성합니다:',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. 로컬 워크스페이스 저장 위치',
        body: '데스크톱 앱은 userData/ccapibox-workspace.json에, 브라우저 확장은 chrome.storage에 모든 데이터를 로컬 저장합니다.'
      }
    ]
  },
  privacyPage: {
    kicker: 'Privacy Policy',
    title: '개인정보처리방침',
    updated: '최종 업데이트: 2026년 12월 5일',
    intro:
      'CCApiBox는 Windows, macOS, Linux 및 Chrome / Edge 확장을 위한 로컬 우선 API 클라이언트입니다. 사용자의 개인정보 보호를 최우선으로 설계되었습니다.',
    sections: [
      {
        title: '1. 개인정보를 수집하지 않습니다',
        body: 'CCApiBox는 회원가입이나 로그인이 필요 없으며 분석 도구, 광고 추적기, 텔레메트리를 포함하지 않습니다. 개인정보, API 키, 요청 또는 응답 데이터를 수집하거나 판매하지 않습니다.'
      },
      {
        title: '2. 로컬 기기 전용 저장',
        body: '모든 컬렉션, 환경 변수, 기록, 테마 및 단축키는 사용자의 기기(데스크톱: userData/ccapibox-workspace.json, 확장: chrome.storage)에만 저장됩니다.'
      },
      {
        title: '3. 네트워크 요청 및 확장 권한 안내',
        body: '브라우저 확장의 <all_urls> 및 storage 권한은 사용자가 직접 실행한 HTTP 요청을 MV3 Service Worker로 전송(CORS 우회)하고 로컬 상태를 저장하기 위해서만 사용됩니다. 브라우징 기록은 절대 읽지 않습니다.'
      },
      {
        title: '4. 선택적 버전 업데이트 확인',
        body: '직접 설치 데스크톱 빌드는 새 버전 확인을 위해 https://www.ccapibox.com/version.json에 읽기 전용 요청을 보낼 수 있으며 사용자 식별 정보나 워크스페이스 데이터는 전송하지 않습니다.'
      },
      {
        title: '5. 문의하기',
        body: '개인정보 보호 또는 보안 관련 문의는 https://www.ccapibox.com 을 통해 연락해 주세요.'
      }
    ]
  },
  notFound: {
    title: '404 · 페이지를 찾을 수 없습니다',
    desc: '요청하신 페이지가 존재하지 않거나 이동되었습니다.',
    backHome: '홈으로 돌아가기'
  },
  footer: {
    desc: 'Windows, macOS, Linux 및 Chrome / Edge 확장을 지원하는 가볍고 로컬 우선인 API 클라이언트.',
    product: '제품',
    resources: '리소스',
    legal: '법적 고지 및 지원',
    issues: '문제 신고',
    releases: '릴리스',
    copyright: '© 2026 CCApiBox (ccapibox.com). All rights reserved.'
  }
};
