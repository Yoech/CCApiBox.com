export default {
  brand: {
    name: 'CCApiBox',
    tagline: '無料・シンプル・軽量な HTTP & REST API クライアント',
    version: 'v0.1.0'
  },
  seo: {
    title: 'CCApiBox — 無料・シンプル・軽量な HTTP & REST API クライアント',
    description:
      'リクエスト・コレクション・環境変数が無制限で cURL エクスポートに対応した、無料・シンプル・軽量な HTTP & REST API クライアント。Windows・macOS・Linux・Chrome / Edge 対応。',
    keywords: 'CCApiBox, 無料 API クライアント, HTTP クライアント, REST API クライアント, 無制限リクエスト, Postman 代替, cURL エクスポート',
    ogLocale: 'ja_JP'
  },
  nav: {
    home: 'ホーム',
    features: '機能',
    platforms: '対応環境',
    download: 'ダウンロード',
    docs: 'ドキュメント',
    privacy: 'プライバシー',
    github: 'GitHub'
  },
  hero: {
    badge: 'v0.1.0 · デスクトップアプリ＆ブラウザ拡張機能',
    titleLine1: '軽快に集中できる',
    titleHighlight: 'API デバッグ体験',
    subtitle:
      '無料・シンプル・軽量な HTTP & REST API クライアント。リクエスト・コレクション・環境変数はすべて無制限、ワンクリック cURL エクスポート対応。Windows / macOS / Linux と Chrome / Edge 拡張で CORS 制限なし・ログイン不要。',
    ctaDownload: '今すぐダウンロード',
    ctaFeatures: '機能を見る',
    ctaGithub: 'ソースコード',
    trustPills: [
      '完全無料 · リクエスト / コレクション / 環境変数 無制限',
      'シンプル＆軽量 · CORS 制限なし',
      'ローカルファースト · ログイン不要 · cURL エクスポート'
    ]
  },
  mockup: {
    title: 'インタラクティブ体験 · Send をクリックして模擬リクエストを実行',
    collections: 'コレクション',
    environments: '環境変数',
    history: '履歴',
    envLabel: '環境',
    send: 'Send',
    sending: '送信中...',
    copyCurl: 'cURL をコピー',
    copied: 'コピーしました',
    params: 'Params',
    auth: 'Auth',
    headers: 'Headers',
    body: 'Body',
    response: 'レスポンス',
    pretty: 'Pretty',
    raw: 'Raw',
    status: 'ステータス',
    time: '時間',
    size: 'サイズ',
    hint: '左のリクエストや右上の環境を切り替えると、{{baseUrl}} の展開と cURL 生成をリアルタイムで確認できます。'
  },
  highlights: {
    kicker: 'Why CCApiBox',
    title: '開発者に必要な機能だけを、心地よく',
    subtitle: 'クラウド強制や重い起動とは無縁。毎日の HTTP デバッグを軽快かつ完全に手元で管理できます。',
    items: [
      {
        icon: 'bolt',
        title: 'ネイティブ HTTP で CORS 解消',
        desc: 'デスクトップ版は Electron メインプロセス、拡張機能版は MV3 Service Worker から送信し、ブラウザの CORS 制限を回避します。'
      },
      {
        icon: 'braces',
        title: '{{variable}} 環境変数補間',
        desc: 'URL・Params・Headers・Auth・Body で {{variable}} を利用可能。Local / Staging / Production をワンクリックで切り替えられます。'
      },
      {
        icon: 'shield',
        title: '認証方式＆5種類の Body モード',
        desc: 'Bearer Token・Basic Auth・API Key（Header / Query）に加え、JSON・Raw Text・x-www-form-urlencoded・multipart/form-data に対応。'
      },
      {
        icon: 'layers',
        title: 'マルチタブ＆ドラッグ整理',
        desc: '未保存インジケーター付きマルチタブ、コレクション間のドラッグ＆ドロップ移動、右クリックメニュー、即時検索を備えています。'
      },
      {
        icon: 'terminal',
        title: 'ワンクリック cURL ＆ JSON 整形',
        desc: '環境変数を展開した cURL コマンドをワンクリックで生成。レスポンスの Pretty JSON / Raw 表示も瞬時に切り替えられます。'
      },
      {
        icon: 'lock',
        title: '100% ローカルファースト設計',
        desc: 'コレクション・環境・履歴はすべてローカル JSON または chrome.storage に保存。アカウント登録もテレメトリもありません。'
      }
    ]
  },
  platformsSection: {
    kicker: 'Cross-Platform',
    title: 'ひとつの基盤で、デスクトップもブラウザも',
    subtitle: '@ccapibox/core と @ccapibox/ui のモノレポ構成により、どこでも同じ操作感とショートカットで作業できます。',
    viewAll: '全プラットフォームを比較',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        badge: 'NSIS / Portable / Store',
        desc: 'NSIS インストーラー、ポータブル版、Microsoft Store (.appx) ビルドに対応。'
      },
      {
        id: 'macos',
        name: 'macOS',
        badge: 'Universal DMG / App Store',
        desc: 'Apple Silicon / Intel ユニバーサル対応。ネイティブメニューとダークモードに対応。'
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'AppImage / .deb',
        desc: 'Ubuntu / Debian 向け .deb と汎用 AppImage パッケージを提供。'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge 拡張機能',
        badge: 'Manifest V3',
        desc: 'ブラウザのツールバーから即座に起動。Service Worker 通信と chrome.storage 保存に対応。'
      }
    ]
  },
  shortcutsSection: {
    kicker: 'Keyboard First',
    title: 'キーボード中心の高速ワークフロー',
    subtitle: '主要なショートカットは設定画面で自由にカスタマイズでき、ローカルに永続化されます。',
    items: [
      { keys: 'Ctrl + Enter', label: '現在の HTTP リクエストを送信' },
      { keys: 'Ctrl + S', label: 'アクティブなタブをコレクションに保存' },
      { keys: 'Alt + Shift + F', label: 'リクエスト Body の JSON を整形' }
    ]
  },
  cta: {
    title: 'もっと軽快な API クライアントを試しませんか？',
    subtitle: 'アカウント不要・ローカルファースト。お使いの OS 版または Chrome / Edge 拡張機能を今すぐ導入できます。',
    primary: 'ダウンロードページへ'
  },
  featuresPage: {
    kicker: 'Features',
    title: 'HTTP API に集中できるワークベンチ',
    subtitle: '実務の API 検証から生まれた機能だけを、見やすく高速にまとめました。',
    methodsTitle: '標準 HTTP メソッド全 7 種に対応',
    methodsDesc: 'GET / POST / PUT / PATCH / DELETE / HEAD / OPTIONS を色分け表示し、ステータス・応答時間・サイズを一目で確認できます。',
    groups: [
      {
        tag: 'Request Builder',
        title: '構造化されたリクエスト作成',
        points: [
          '有効/無効チェックと説明欄を備えた Params エディタと自動 URL 結合',
          'Accept / Content-Type のスマートな初期ヘッダーと自由な上書き',
          'Auth：None、Bearer Token、Basic Auth、API Key（Header / Query）',
          'Body：None、JSON（ワンクリック整形）、Raw Text、x-www-form-urlencoded、multipart/form-data'
        ]
      },
      {
        tag: 'Workspace & Productivity',
        title: 'マルチタブとワークスペース永続化',
        points: [
          '未保存表示付きマルチタブと再起動時のタブ自動復元',
          'インラインリネーム・検索・コンテキストメニュー・ドラッグ＆ドロップ対応のコレクション',
          'メソッド・URL・ステータス・応答時間を自動記録し、ワンクリックで再実行できる履歴',
          'サイドバー幅やリクエスト／レスポンス分割比率の自動記憶'
        ]
      },
      {
        tag: 'Environments & Export',
        title: '環境変数と cURL エクスポート',
        points: [
          'URL・Params・Headers・Auth・Body 全体で {{variable}} 構文を展開',
          '上部バーから Local / Staging / Production を瞬時に切り替え',
          '変数を解決した cURL コマンドをワンクリックでコピー',
          'ダーク／ライトテーマ切替とショートカットのカスタマイズ'
        ]
      },
      {
        tag: 'Local-First & Privacy',
        title: 'ローカルファースト＆プライバシー重視',
        points: [
          'デスクトップ版は userData/ccapibox-workspace.json にローカル保存',
          'ブラウザ拡張は外部サーバー不要の chrome.storage を使用',
          'https://www.ccapibox.com/version.json による任意の更新チェック',
          'デスクトップとブラウザ拡張で共通の軽量・高速エンジンを採用'
        ]
      }
    ]
  },
  platformsPage: {
    kicker: 'Platforms & Architecture',
    title: 'デスクトップもブラウザも統一体験',
    subtitle: '共通コアと Vue 3 ワークベンチを PlatformAdapter で各実行環境に最適化しています。',
    archTitle: 'モノレポ構成',
    archDesc: 'HTTP と Storage を PlatformAdapter で抽象化し、デスクトップ・拡張機能・Web プレビューの重複を排除しました。',
    tableHeaders: ['プラットフォーム', '配布形式', 'HTTP エンジン', 'ストレージ', 'CORS'],
    rows: [
      ['Windows', 'NSIS / Portable / Microsoft Store (.appx)', 'Electron Main IPC fetch', 'ローカル JSON (userData)', '制限なし'],
      ['macOS', 'Universal DMG / ZIP / Mac App Store (.pkg)', 'Electron Main IPC fetch', 'ローカル JSON (userData)', '制限なし'],
      ['Linux', 'AppImage / .deb パッケージ', 'Electron Main IPC fetch', 'ローカル JSON (userData)', '制限なし'],
      ['Chrome / Edge', 'Manifest V3 拡張機能', 'Background Service Worker', 'chrome.storage.local', '制限なし (<all_urls>)']
    ]
  },
  downloadPage: {
    kicker: 'Download',
    title: 'CCApiBox をダウンロード',
    subtitle: '最新バージョン v0.1.0。お使いの環境を選んで今すぐ始めましょう。',
    detectedPrefix: '検出された OS：',
    recommended: 'おすすめ',
    comingSoon: '近日公開',
    githubReleases: 'GitHub Releases からダウンロード',
    viewRepo: 'GitHub リポジトリを見る',
    cards: [
      {
        id: 'windows',
        name: 'Windows',
        desc: 'Windows 10 / 11 (x64)',
        formats: ['CCApiBox Setup 0.1.0.exe (NSIS)', 'CCApiBox 0.1.0.exe (Portable)', 'Microsoft Store (.appx)'],
        cta: 'Windows 版を入手'
      },
      {
        id: 'macos',
        name: 'macOS',
        desc: 'Apple Silicon & Intel (Universal)',
        formats: ['macOS Universal (.dmg / .zip)', 'Mac App Store (.pkg)'],
        cta: 'macOS 版を入手'
      },
      {
        id: 'linux',
        name: 'Linux',
        desc: '主要 Linux ディストリビューション',
        formats: ['AppImage (汎用)', '.deb (Ubuntu / Debian)'],
        cta: 'Linux 版を入手'
      },
      {
        id: 'extension',
        name: 'Chrome & Edge 拡張機能',
        desc: 'Manifest V3 ブラウザ拡張機能',
        formats: ['Chrome ウェブストア (Google Chrome)', 'Microsoft Edge アドオン (Microsoft Edge)'],
        cta: 'Chrome ウェブストア',
        ctaEdge: 'Edge アドオン'
      }
    ],
    buildFromSourceTitle: 'ソースからビルドする',
    buildFromSourceDesc: 'カスタマイズやローカルパッケージングは次のコマンドで行えます：'
  },
  docsPage: {
    kicker: 'Documentation',
    title: 'クイックスタート＆ガイド',
    subtitle: '起動・設定・拡張機能読み込み・パッケージングの手順をまとめました。',
    sections: [
      {
        id: 'quickstart',
        title: '1. クイックスタート＆ローカル開発',
        body: 'リポジトリをクローンして依存関係をインストールし、Web プレビュー・Electron デスクトップ・拡張ビルドを実行します。',
        code: `git clone https://github.com/Yoech/ccapibox.git
cd ccapibox
npm install

# Web UI プレビュー
npm run dev:web

# Electron デスクトップ開発モード
npm run dev:desktop

# Chrome / Edge MV3 拡張をビルド
npm run build:extension`
      },
      {
        id: 'variables',
        title: '2. 環境変数と {{variable}} 補間',
        body: '左サイドバーの Environments で Local や Production を作成し、URL・Params・Headers・Auth・Body で {{variableName}} を参照できます。',
        code: `# URL の例
{{baseUrl}}/v1/users/{{userId}}

# Authorization ヘッダーの例
Bearer {{apiToken}}`
      },
      {
        id: 'extension',
        title: '3. Chrome / Edge 拡張機能の読み込み',
        body: 'npm run build:extension 実行後、chrome://extensions または edge://extensions を開き、デベロッパーモードを有効にして apps/extension/dist を読み込みます。',
        code: `npm run build:extension
# Chrome: chrome://extensions
# Edge:   edge://extensions
# 対象フォルダ: apps/extension/dist`
      },
      {
        id: 'packaging',
        title: '4. デスクトップ版のパッケージング',
        body: 'electron-builder により各 OS 向けインストーラーを生成できます：',
        code: `npm run package:win           # Windows NSIS + Portable
npm run package:winstore      # Microsoft Store (.appx)
npm run package:mac           # macOS DMG + ZIP
npm run package:appstore      # Mac App Store (.pkg)
npm run package:linux         # Linux AppImage + .deb`
      },
      {
        id: 'storage',
        title: '5. ローカルデータ保存先',
        body: 'デスクトップ版は userData/ccapibox-workspace.json に、ブラウザ拡張は chrome.storage にワークスペースを保存します。データはすべて端末内に保持されます。'
      }
    ]
  },
  privacyPage: {
    kicker: 'Privacy Policy',
    title: 'プライバシーポリシー',
    updated: '最終更新日：2026年12月5日',
    intro:
      'CCApiBox は Windows / macOS / Linux および Chrome / Edge 拡張機能向けのローカルファースト API クライアントです。お客様のプライバシー保護を最優先に設計しています。',
    sections: [
      {
        title: '1. 個人データを収集しません',
        body: 'CCApiBox はアカウント登録やログインを必要とせず、アナリティクス・広告トラッカー・テレメトリを一切含みません。個人情報、API キー、リクエストやレスポンス内容を収集・販売することはありません。'
      },
      {
        title: '2. ローカル端末内のみに保存',
        body: 'コレクション、環境変数、履歴、テーマ、ショートカットはすべて端末内（デスクトップ版は userData/ccapibox-workspace.json、拡張機能版は chrome.storage）にのみ保存されます。'
      },
      {
        title: '3. ネットワーク通信と拡張機能の権限',
        body: 'ブラウザ拡張機能の <all_urls> および storage 権限は、ユーザーが明示的に送信した HTTP リクエストを MV3 Service Worker 経由で実行（CORS 回避）し、ローカル状態を保存するためだけに使用されます。閲覧履歴を読み取ることはありません。'
      },
      {
        title: '4. 任意のバージョン確認',
        body: 'デスクトップ直接配布版では、新バージョンの確認のため https://www.ccapibox.com/version.json へ読み取り専用リクエストを行う場合があります。ユーザー識別子やデータは送信されません。'
      },
      {
        title: '5. お問い合わせ',
        body: 'プライバシーやセキュリティに関するご質問は https://www.ccapibox.com よりお問い合わせください。'
      }
    ]
  },
  notFound: {
    title: '404 · ページが見つかりません',
    desc: 'お探しのページは存在しないか、移動した可能性があります。',
    backHome: 'ホームへ戻る'
  },
  footer: {
    desc: 'Windows / macOS / Linux と Chrome / Edge 拡張機能に対応した軽量・ローカルファーストの API クライアント。',
    product: '製品',
    resources: 'リソース',
    legal: '法務・サポート',
    issues: '不具合を報告',
    releases: 'リリース一覧',
    copyright: '© 2026 CCApiBox (ccapibox.com). All rights reserved.'
  }
};
