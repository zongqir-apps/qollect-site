export const enUS = {
  nav: {
    features: 'Features',
    windowsOnly: 'Why Windows-Only',
    download: 'Download',
    changelog: 'Changelog',
    help: 'Guide',
    github: 'GitHub',
  },
  hero: {
    eyebrow: 'RUST + GPUI  ·  WINDOWS 10/11 EXCLUSIVE',
    title: 'Keep what you copy within reach',
    subtitle: 'A native Windows clipboard manager built with Rust + GPUI. Zero WebView2, zero Electron — instant hotkey, millisecond search, paste & go, and quietly resident in your tray.',
    downloadPrimary: 'Download for Windows',
    readGuide: 'Read the Guide',
    hotkeyHintPrefix: 'Press',
    hotkeyHintMid: 'to summon · Hit',
    hotkeyHintSuffix: 'to paste & vanish',
    videoFallback: 'Your browser does not support embedded MP4 playback. Browse the screenshots below.',
    galleryLabel: '12.5s untouched Windows 11 native walkthrough (click to pause / play)',
  },
  features: {
    eyebrow: 'CORE WORKFLOW',
    sectionTitle: 'Calm, sharp, and built for the 3 seconds you actually use it',
    sectionSubtitle: 'No desktop floating widgets, no sticker clutter. Every pixel serves one loop: hotkey, find, paste, gone.',
    history: {
      eyebrow: 'INSTANT · SEARCH · FIDELITY',
      title: 'Millisecond FTS5 search with bounded rich-text fidelity',
      description: 'Press Alt+X and start typing immediately. SQLite FTS5 indexes plain text, CJK pinyin, links, and screenshot OCR with inline #tag autocomplete and Alt+1..4 date buckets. Bounded CF_HTML + RTF fidelity preserves tables and formatting into Word, WPS, or browsers, while Shift+Enter always pastes clean plain text.',
      bullets: ['Ctrl+1..9 instant paste for the top 9 clips', 'Automatic OTP, email, and link quick-action pills', 'Respects password-manager exclusion flags by default'],
    },
    preview: {
      eyebrow: 'SMART PREVIEW · LOCAL TRANSFORMS',
      title: 'OKLCH color inspector and syntax-highlighted code drawer',
      description: 'Copy any color value to inspect its swatch hero, ±12% perceptual tint/shade bar, one-click HEX/RGB/HSL/OKLCH rows, and WCAG contrast badges on light and dark surfaces. Code and JSON get lightweight syntax highlighting plus 5 local transforms (JSON pretty/compact, timestamps, URL, Base64) with zero network calls.',
      bullets: ['Instant WCAG AA / AAA readability badges', 'Zero-dependency syntax highlighting + in-drawer Ctrl+F', '640px capped thumbnails; full-res decoded only in Lightbox'],
    },
    workspace: {
      eyebrow: 'QUICK NOTES · FAVORITES · DUAL DENSITY',
      title: 'Clipboard history paired with a calm quick-note scratchpad',
      description: 'Jot down a quick draft or reusable snippet from the top bar — auto-favorited with 6 restrained mineral paper tints and automatic draft persistence. Press Tab to flip between History and Favorites, Ctrl+M for Normal vs. Mini density, and Ctrl+= / - / 0 for live 90%–135% UI scaling.',
      bullets: ['6 low-saturation mineral paper card tints', 'Live 90%–135% discrete global UI scale', 'Calibrated Light paper & Dark obsidian themes'],
    },
  },
  grid: {
    eyebrow: 'CAPABILITIES',
    sectionTitle: 'Practical tools you actually reach for every day',
    subtitle: 'Optional integrations stay disabled by default with zero idle overhead — turn on only what fits your workflow.',
    quickNote: {
      title: 'Quick Drafts & Inline Notes',
      description: 'Capture scratchpad notes with mineral tints and draft persistence, or hit F2 to annotate any clip instead of littering your desktop with temp text files.',
    },
    byokAi: {
      title: 'Bring Your Own AI (BYOK)',
      description: 'Connect your own OpenAI, DeepSeek, or OpenAI-compatible API endpoint to summarize, polish, translate, or auto-tag clips with local secret guards on by default.',
    },
    nativeOcr: {
      title: 'Built-in Windows WinRT OCR',
      description: 'Uses Windows native offline WinRT OCR out of the box — free, zero resident model RAM, searchable in FTS5, with optional AI Vision fallback.',
    },
    pasteQueue: {
      title: 'Paste Queue & Merge Paste',
      description: 'Cycle FIFO / LIFO paste queues with Alt+Q to fill forms one field after another, or multi-select clips and press Ctrl+Shift+M to paste them merged.',
    },
    qrShare: {
      title: 'Offline QR & 10-Min E2EE Share',
      description: 'Generate zero-network QR codes for short text, or pair with an optional self-hosted AES-256-GCM relay (10-minute auto-expiry) for larger clips and images.',
    },
    localFirst: {
      title: 'Local-First & Memory-Disciplined',
      description: '100% local SQLite storage with zero accounts and zero telemetry. Hiding back to the tray purges image textures and trims the process working set.',
    },
  },
  windowsOnly: {
    eyebrow: 'WINDOWS-FIRST CRAFT',
    sectionTitle: 'Focused on Windows, polished end to end',
    subtitle: 'Windows 10/11 is our primary daily environment. Concentrating our effort on one platform lets us test every detail on real hardware and close issues quickly.',
    points: [
      {
        tag: 'NATIVE GPU RENDERING',
        title: 'Rust + GPUI native rendering, zero WebView2',
        description: 'Built directly on Rust + GPUI with native DirectX rendering — no startup white flash, crisp scrolling, and smooth live UI scaling.',
      },
      {
        tag: 'OS FONTS & MULTI-DPI',
        title: 'Zero-copy OS font mapping & DPI clamping',
        description: 'Fonts map directly from disk without private heap copies, windows clamp cleanly across multi-DPI monitors, and Win11 styling degrades gracefully on Win10.',
      },
      {
        tag: 'BOUNDED FOOTPRINT',
        title: 'Trims memory the moment it hides',
        description: 'Hiding back to the system tray clears GPU image caches and triggers a Win32 WorkingSet trim so it stays invisible in Task Manager all day.',
      },
      {
        tag: 'LEAN 4-CRATE ARCHITECTURE',
        title: 'Small, clear, and easy to maintain',
        description: 'A clean 4-crate unidirectional workspace with #![forbid(unsafe_code)] in the UI shell, keeping the core clipboard loop reliable and maintainable.',
      },
    ],
  },
  download: {
    eyebrow: 'GET QOLLECT',
    sectionTitle: 'Start using Qollect',
    subtitle: 'Zero-UAC Windows 10/11 (x64) installer, plus a self-contained portable ZIP.',
    version: 'Current version',
    windows: 'Download Windows Installer (x64)',
    githubReleases: 'Portable ZIP & SHA-256 (GitHub)',
    platformNote: 'Built exclusively for Windows 10/11 (x64). Because this is an unsigned indie open-source release, you can verify downloads against SHA256SUMS.txt.',
    changelogLink: 'View full changelog',
    helpLink: 'Read the guide',
  },
  footer: {
    slogan: 'Native minimalist clipboard manager for Windows',
    copyright: 'Qollect.',
    github: 'GitHub',
    license: 'ISC License',
  },
  lang: {
    switch: '中文',
  },
};
