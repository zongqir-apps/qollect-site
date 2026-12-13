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
    subtitle: 'Qollect is a local-first clipboard manager: event-driven history, a dedicated Collection Board for reusable snippets, a unified preview canvas with developer transforms, and optional E2EE sharing.',
    downloadPrimary: 'Download for Windows',
    readGuide: 'Read the Guide',
    platformNote: 'Available for Windows · macOS & Linux coming soon',
  },
  features: {
    sectionTitle: 'Find faster. Switch less. Repeat less.',
    history: {
      title: 'History Stream & Instant Search',
      description: 'Silently captures text, images, links, and files through native OS clipboard events with automatic deduplication and password-manager filtering. SQLite FTS5 indexing powers instant search with Pinyin, prefix, type, tag, and date filters—plus Alt+L Freeze Order Mode so pinned sequential pasting never jumps.',
    },
    collection: {
      title: 'Collection Board & Alias Recall',
      description: 'Organize recurring replies, commands, colors, and references in a dedicated card grid with a horizontal tag rail, drag sorting, and color markers. Frequently used cards float to the top; assign short aliases with F2 to rank exact matches first for one-key Enter paste—or start in Collection view with the Calm Preset.',
    },
    preview: {
      title: 'Unified Preview, Dev Transforms & Diff',
      description: 'Inspect syntax-highlighted code, rendered Markdown, color swatches (HEX/RGB/HSL), timestamps, cURL commands, PDFs, folders, and multi-file bundles in one clean canvas. Includes 20+ developer text transforms (JSON/YAML/SQL/JWT/Base64/URL), a long-text chunk splitter for VDI/jump hosts, and side-by-side Diff compare.',
    },
  },
  grid: {
    sectionTitle: 'Enhance when needed',
    subtitle: 'AI, OCR, E2EE sharing, MCP, and self-hosted archiving live in Optional Features—ready when your workflow grows, silent when you do not need them.',
    miniMode: {
      title: 'Mini Floating Mode',
      description: 'Toggle a compact 320×450 window with Ctrl+M, pin it on top, and scroll the title bar to tune frosted opacity.',
    },
    copyFlow: {
      title: 'Copy-on-Select & Auto Paste',
      description: 'Opt-in zero-keystroke UI Automation Copy-on-Select on Windows, plus reliable double-click auto-paste for text, images, and files.',
    },
    keyboardFirst: {
      title: 'Keyboard-First Flow',
      description: 'Alt+X to summon, / to search, Tab to hop between History and Collection, F2 for inline notes, T for tags, and ? for shortcut help.',
    },
    aiWorkspace: {
      title: 'AI Assistant & Auto-Tagging',
      description: 'Full-panel AI workspace with customizable prompt actions, auto-tagging, retrieval enrichment, and translation via OpenAI-compatible APIs.',
    },
    ocr: {
      title: 'Local & Cloud OCR',
      description: 'Extract searchable text from screenshots using native OS OCR (WinRT / Vision / Tesseract) or cloud vision models.',
    },
    e2eeShare: {
      title: 'E2EE Share & Email Relay',
      description: 'Offline QR codes for short text, AES-256-GCM encrypted 10-minute links for long text or files (self-hostable relay), plus one-click SMTP email.',
    },
    mcp: {
      title: 'Local MCP Server (Beta)',
      description: 'Authenticated local MCP server with Host/Origin isolation so AI assistants like Claude and Cursor can read clipboard context safely.',
    },
    collector: {
      title: 'Self-Hosted Collector Sync',
      description: 'Optionally pair with the standalone Go Collector server to archive key clips or chat context snapshots on your own infrastructure.',
    },
    securityDoctor: {
      title: 'App Lock & System Diagnostics',
      description: 'Argon2id lock screen blocks capture and IPC while locked, alongside encrypted backups, SQLite integrity doctor, and 7-day redacted logs.',
    },
  },
  tech: {
    sectionTitle: 'Local-first. Privacy by default.',
    subtitle: 'Rust + Tauri + SQLite FTS5 with zero forced cloud sync',
    description: 'All history, images, and FTS5 indexes stay on your local machine by default. Passwords and encrypted exports use Argon2id, and background capture plus IPC are gated while locked.',
  },
  download: {
    sectionTitle: 'Download Now',
    subtitle: 'Lightweight native desktop app, zero setup required',
    version: 'Current version',
    windows: 'Windows Installer (x64)',
    macos: 'macOS (Coming Soon)',
    linux: 'Linux (Coming Soon)',
    changelogLink: 'View full changelog',
  },
  footer: {
    slogan: 'Keep what you copy within reach',
    copyright: 'Qollect.',
  },
  lang: {
    switch: '中文',
  },
};
