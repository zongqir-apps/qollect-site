export const enUS = {
  nav: {
    features: 'Features',
    download: 'Download',
    changelog: 'Changelog',
    help: 'Guide',
    github: 'GitHub',
  },
  hero: {
    title: 'Keep what you copy within reach',
    subtitle: 'A native Windows 10/11 clipboard manager built with Rust + GPUI — zero WebView2, zero Electron. Instant hotkey, millisecond SQLite FTS5 search, paste & go, low-memory resident.',
    downloadPrimary: 'Download for Windows',
    readGuide: 'Read the Guide',
    platformNote: 'Built for Windows 10/11 · Native Rust + GPUI · Zero WebView2 / Electron',
    shots: {
      mini: 'Light · Mini (320×450)',
      dark: 'Dark · Normal (480×560)',
      light: 'Light · Normal (480×560)',
    },
  },
  features: {
    sectionTitle: 'Instant hotkey. Millisecond search. Paste & go.',
    history: {
      title: 'Native Event Stream & Instant Search',
      description: 'Captures text, images, links, and files via native OS clipboard events with automatic deduplication, noise filtering, and password-manager skipping. SQLite FTS5 powers instant search with inline #tag autocomplete, type & AND/OR tag facets, date buckets (Alt+1..4), quick notes (F2), Ctrl+1..9 paste, Alt+Q paste queues (FIFO/LIFO), and Ctrl+Shift+M merge paste.',
    },
    preview: {
      title: 'Syntax Preview, Transforms & Quick Entities',
      description: 'Zero-dependency lightweight code highlighting and live color swatches. Thumbnails cap at 640px and full-resolution images decode only inside the Lightbox. Includes 5 deterministic local transforms (JSON Pretty/Compact, Timestamp Convert, URL Decode, Base64 Decode) and quick-entity pills for OTP codes, emails, meeting IDs, and links.',
    },
    themes: {
      title: 'Dual Densities & Mineral Themes',
      description: 'Toggle between Normal (480×560) and Mini (320×450) with Ctrl+M or Alt+D, and hop between History and Favorites with Tab (optionally opening in Favorites). Features calibrated Light & Dark mineral palettes, instant bilingual UI & tray switching, multi-DPI clamping, and Windows 11 DWM styling with clean Win10 fallbacks.',
    },
  },
  grid: {
    sectionTitle: 'Opt-in power. Zero idle overhead.',
    subtitle: 'Intranet SMTP, OCR, AI, encrypted sharing, and self-hosted archiving stay off by default in Settings > Integrations—zero idle overhead until you enable them.',
    smtpRelay: {
      title: 'Intranet Email Relay (SMTP)',
      description: 'First-class built-in relay for corporate/internal SMTP servers (TLS / STARTTLS / none). Send text, CID-inline screenshots, OCR text, and local files directly with zero cloud dependency.',
    },
    ocr: {
      title: 'Local WinRT & AI Vision OCR',
      description: 'Extract screenshot text on demand or automatically via native Windows WinRT OCR or custom AI Vision models—searchable in FTS5 with quick-entity pills.',
    },
    aiAssistant: {
      title: 'AI Assistant & Auto-Tagging',
      description: 'Bring your own OpenAI, DeepSeek, or custom API endpoint for customizable prompts, auto-tagging, and translation with local sensitive-data guards on by default.',
    },
    qrShare: {
      title: 'Offline QR & 10-Min E2EE Share',
      description: 'Zero-network offline QR codes for short snippets; optionally pair with a self-hosted Cloudflare Worker for >450B text, images, and files (local AES-256-GCM, 10-min TTL, optional Bearer auth).',
    },
    collector: {
      title: 'Self-Hosted Collector Sync',
      description: 'Optionally connect to the standalone Go Collector archive service with mandatory HTTPS and Bearer token authentication on your own server.',
    },
    memoryDiscipline: {
      title: 'Keyboard Flow & Bounded Caches',
      description: 'Press Alt+X and type straight away, hit Enter to paste and hide, or ? / F1 for the cheatsheet. Hiding to tray clears image caches immediately and trims the working set.',
    },
  },
  tech: {
    sectionTitle: 'Pure native stack. Local-first.',
    subtitle: 'Rust + GPUI + SQLite FTS5 — zero WebView2, zero Electron',
    description: 'Organized as a unidirectional 4-crate Rust workspace (core / presenter / host / gpui) with a #![forbid(unsafe_code)] UI shell. All clips stay local in SQLite by default, credentials use OS secure storage, and hiding to tray purges caches and trims the working set.',
    items: {
      rust: '4-crate workspace',
      gpui: 'Native GPU UI',
      sqlite: 'FTS5 full-text search',
      win32: 'Hotkey / tray / trim',
    },
  },
  download: {
    sectionTitle: 'Download Now',
    subtitle: 'Zero-UAC Windows 10/11 (x64) installer, ready out of the box',
    version: 'Current version',
    windows: 'Windows Installer (x64)',
    githubReleases: 'GitHub Releases & SHA-256',
    platformNote: 'Windows 10/11 (x64) only. Unsigned open-source installers can be verified against SHA256SUMS.txt before running.',
    changelogLink: 'View full changelog',
  },
  footer: {
    slogan: 'Keep what you copy within reach',
    copyright: 'Qollect.',
    github: 'GitHub',
    license: 'ISC License',
  },
  lang: {
    switch: '中文',
  },
};
