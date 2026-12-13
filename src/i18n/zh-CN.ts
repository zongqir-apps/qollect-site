export const zhCN = {
  nav: {
    features: '核心能力',
    download: '下载',
    changelog: '更新日志',
    help: '使用手册',
    github: 'GitHub',
  },
  hero: {
    title: '把散落的复制内容，留在手边',
    subtitle: 'Qollect 是本地优先的现代剪贴板管理器：事件驱动记录历史流、独立收藏看板沉淀常用资产、一体化预览内置开发者转换器与端到端分享，少一点翻找，少一点重复。',
    downloadPrimary: '下载 Windows 版',
    readGuide: '查看使用手册',
    platformNote: 'Windows 现已可用 · macOS / Linux 敬请期待',
  },
  features: {
    sectionTitle: '少找，少切，少重复',
    history: {
      title: '历史流与毫秒检索',
      description: '原生事件驱动静默记录文本、图片、链接与文件，自动去重并忽略密码管理器敏感内容。内置 SQLite FTS5 全文检索引擎，支持中文分词、拼音首字母盲打与类型/标签/日期组合筛选；按 Alt+L 可锁定列表顺序，置顶连续粘贴绝不跳排。',
    },
    collection: {
      title: '收藏看板与别名秒贴',
      description: '把常用回复、命令、色值与资料收藏到独立卡片看板：顶部标签横向轨道、拖拽排序与色卡归类一应俱全。高频常用项自动沉淀到前排，按 F2 起个简短别名，搜索命中首位直接回车上屏；还可设为启动默认视图并开启“安心预设”，告别历史堆积焦虑。',
    },
    preview: {
      title: '一体化预览、转换器与并排对比',
      description: '单窗高保真预览代码高亮、Markdown 排版、纯色值（HEX/RGB/HSL）、时间戳换算、cURL 解析调试与 PDF / 多文件 / 文件夹钻取。内置 20+ 开发者文本转换器（JSON/YAML/SQL/JWT/Base64/URL 等）、长文本安全分卷器与双条目并排 Diff 对比。',
    },
  },
  grid: {
    sectionTitle: '按需增强，不打扰主线',
    subtitle: 'AI、OCR、加密分享、MCP 与自建归档全都在「设置 > 可选功能」里按需开启，不绑架日常体验。',
    miniMode: {
      title: '迷你悬浮模式',
      description: 'Ctrl+M 切至 320×450 紧凑悬浮窗，支持置顶与标题栏滚轮调透明度，贴在手边不挡事。',
    },
    copyFlow: {
      title: '划词即复制 & 双击秒贴',
      description: 'Windows 按需开启 UI Automation 零按键划词复制；双击卡片平滑贴回上一个活跃窗口，支持文本、图片与文件。',
    },
    keyboardFirst: {
      title: '键盘优先盲操流',
      description: 'Alt+X 全局呼出、/ 搜索、Tab 穿梭历史与收藏、F2 就地改备注、T 快捷打标、? 随时看快捷键。',
    },
    aiWorkspace: {
      title: 'AI 助手工作台 & 自动打标',
      description: '可自由定制提示词的全屏 AI 工作台，支持自动打标、检索增强与多语翻译，兼容 OpenAI / DeepSeek / 自定义接口。',
    },
    ocr: {
      title: '本地与云端 OCR 识别',
      description: '通过系统原生 OCR（WinRT / Vision / Tesseract）或视觉大模型提取截图文字，自动纳入全文检索。',
    },
    e2eeShare: {
      title: '端到端分享 & 邮件一键转发',
      description: '短文本生成纯离线二维码；长文本与文件本机 AES-256-GCM 加密 10 分钟焚毁，并支持 SMTP 一键发往邮箱。',
    },
    mcp: {
      title: 'MCP 本地协议集成',
      description: '带 Bearer 鉴权与来源隔离的本地 MCP 服务，让 Claude / Cursor 等 AI 助手按需读取你的剪贴板上下文。',
    },
    collector: {
      title: '自建 Collector 归档服务',
      description: '可选对接独立 Go Collector 服务，将重要记录或 Windows 聊天上下文快照安全归档到个人服务器。',
    },
    securityDoctor: {
      title: '锁屏隐私与系统诊断体检',
      description: 'Argon2id 密码锁屏阻断锁屏期一切捕获，支持加密备份导出与内置 SQLite 体检及 7 天脱敏日志。',
    },
  },
  tech: {
    sectionTitle: '本地优先，隐私可控',
    subtitle: 'Rust + Tauri + SQLite FTS5，拒绝无感云上传',
    description: '所有剪贴板记录、图片与索引默认只保存在你的本地设备，密码与导出备份采用 Argon2id 加密，锁屏期间后台监听与 IPC 全路径拒绝访问。',
  },
  download: {
    sectionTitle: '立即下载',
    subtitle: '轻量原生桌面应用，开箱即用',
    version: '当前版本',
    windows: 'Windows 安装包 (x64)',
    macos: 'macOS (敬请期待)',
    linux: 'Linux (敬请期待)',
    changelogLink: '查看完整更新日志',
  },
  footer: {
    slogan: '把散落的复制内容，留在手边',
    copyright: 'Qollect.',
  },
  lang: {
    switch: 'EN',
  },
};
