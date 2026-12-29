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
    subtitle: '基于 Rust + GPUI 的纯原生 Windows 10/11 剪贴板管理器，零 WebView2 / Electron：热键瞬开、SQLite FTS5 毫秒检索、粘贴即走、低占常驻。',
    downloadPrimary: '下载 Windows 版',
    readGuide: '查看使用手册',
    platformNote: '专注 Windows 10/11 原生体验 · Rust + GPUI · 零 WebView2 / Electron',
    shots: {
      mini: '浅色 · Mini (320×450)',
      dark: '深色 · Normal (480×560)',
      light: '浅色 · Normal (480×560)',
    },
  },
  features: {
    sectionTitle: '热键瞬开，检索即贴，低占常驻',
    history: {
      title: '原生事件流与毫秒检索',
      description: '系统原生剪贴板事件静默记录文本、图片、链接与文件，自动去重并过滤噪音及密码管理器敏感凭据。内置 SQLite FTS5 全文检索，支持行内 #标签 补全、类型筛选、AND/OR 标签组合与时间分段（Alt+1..4）；搭配 F2 快捷备注、Ctrl+1..9 瞬贴、Alt+Q 粘贴队列（FIFO/LIFO）与 Ctrl+Shift+M 合并粘贴。',
    },
    preview: {
      title: '语法预览、本地转换与快捷实体',
      description: '内置零依赖轻量代码语法高亮与色块预览；入库缩略图封顶 640px，原图仅在打开灯箱时按需解码。提供 5 项确定性本地转换（JSON 美化 / 压缩、时间戳换算、URL 解码、Base64 解码），并自动提取验证码、邮箱、会议号与内嵌链接快捷胶囊。',
    },
    themes: {
      title: '双形态密度与浅深矿物主题',
      description: '按 Ctrl+M 或 Alt+D 在 Normal (480×560) 与 Mini (320×450) 之间切换，按 Tab 穿梭历史与收藏（支持设为启动默认视图）。校准过的浅/深双色矿物调色盘、即时中英文界面与托盘切换、多 DPI 窗口钳位，以及兼容 Win10 降级的 Win11 DWM 圆角体验。',
    },
  },
  grid: {
    sectionTitle: '按需增强，零空闲开销',
    subtitle: '内网 SMTP、OCR、AI、加密分享与自建归档全都在「设置 > 集成与识别」里按需开启，默认静默不打扰主线。',
    smtpRelay: {
      title: '内网邮件中继（SMTP）',
      description: '核心刚需直连企业/内网 SMTP 服务器（TLS / STARTTLS / 无加密），一键发送文字、CID 内嵌截图、OCR 文本与本地文件，无需任何云端中转。',
    },
    ocr: {
      title: '本地 WinRT 与 AI 视觉 OCR',
      description: '支持 Windows 原生离线 OCR 与自定义 AI 视觉大模型 OCR，按需或自动提取截图文字并纳入 FTS5 检索与快捷实体胶囊。',
    },
    aiAssistant: {
      title: 'AI 助手与自动打标',
      description: '兼容 OpenAI / DeepSeek / 自定义 API 接口，支持自定义提示词动作、自动打标与翻译，本地敏感信息守卫默认生效。',
    },
    qrShare: {
      title: '离线二维码与 10 分钟加密分享',
      description: '短文本零流量生成离线二维码；超过 450B 的长文本、图片与文件可选对接自托管 Cloudflare Worker（本地 AES-256-GCM 加密，10 分钟自动销毁，支持 Bearer Token）。',
    },
    collector: {
      title: '自托管 Collector 归档服务',
      description: '可选对接独立 Go Collector 服务，强制 HTTPS 与 Bearer 令牌鉴权，将重要剪贴板记录安全归档到个人服务器。',
    },
    memoryDiscipline: {
      title: '键盘盲操与克制缓存纪律',
      description: 'Alt+X 全局唤出即打字搜索，Enter 粘贴隐藏，? / F1 随时查看快捷键速查表。隐藏回托盘立即清空图片纹理缓存并触发 WorkingSet 工作集回收。',
    },
  },
  tech: {
    sectionTitle: '纯原生架构，本地优先',
    subtitle: 'Rust + GPUI + SQLite FTS5，彻底告别 WebView2 与 Electron',
    description: '单向四层 Rust Workspace（core / presenter / host / gpui），薄原生 UI 壳开启 #![forbid(unsafe_code)]，数据默认仅存于本地 SQLite；密钥由系统安全凭据保护，隐藏回托盘即清理瞬态缓存并回收工作集。',
    items: {
      rust: '四层单向架构',
      gpui: '原生 GPU 渲染',
      sqlite: '毫秒级全文检索',
      win32: '热键/托盘/工作集',
    },
  },
  download: {
    sectionTitle: '立即下载',
    subtitle: '免 UAC 提权的 Windows 10/11 (x64) 安装包，开箱即用',
    version: '当前版本',
    windows: 'Windows 安装包 (x64)',
    githubReleases: 'GitHub Releases 与 SHA-256',
    platformNote: '仅面向 Windows 10/11 (x64)；开源安装包暂未购买商业签名，建议对照 SHA256SUMS.txt 校验运行。',
    changelogLink: '查看完整更新日志',
  },
  footer: {
    slogan: '把散落的复制内容，留在手边',
    copyright: 'Qollect.',
    github: 'GitHub',
    license: 'ISC License',
  },
  lang: {
    switch: 'EN',
  },
};
