export const zhCN = {
  nav: {
    features: '核心特性',
    windowsOnly: '为什么只做 Windows',
    download: '下载',
    changelog: '更新日志',
    help: '使用手册',
    github: 'GitHub',
  },
  hero: {
    eyebrow: 'RUST + GPUI  ·  专注 WINDOWS 10/11',
    title: '把散落的复制内容，留在手边',
    subtitle: '基于 Rust + GPUI 的纯原生 Windows 剪贴板管理器。零 WebView2 / Electron，热键瞬开、毫秒检索、粘贴即走，平时安静退回托盘。',
    downloadPrimary: '下载 Windows 版',
    readGuide: '查看使用手册',
    hotkeyHintPrefix: '按下',
    hotkeyHintMid: '唤出检索 · 按',
    hotkeyHintSuffix: '贴完即走',
    videoFallback: '你的浏览器暂不支持视频播放，可查看下方实机截图。',
    galleryLabel: '12.5 秒 Windows 11 真机原生演示（可点击暂停 / 重播）',
  },
  features: {
    eyebrow: 'CORE WORKFLOW',
    sectionTitle: '好看、跟手、克制到恰到好处',
    sectionSubtitle: '不做桌面悬浮球，不强行塞满屏幕。把每一分打磨都花在每天高频呼出的那 3 秒钟里。',
    history: {
      eyebrow: '瞬开 · 检索 · 保真',
      title: '毫秒级全文检索，连表格排版都不丢',
      description: '按下 Alt+X 直接打字，内置 SQLite FTS5 秒搜文本、拼音、链接与截图 OCR 内容，支持行内 #标签 补全、类型筛选与时间分段（Alt+1..4）。新增有界 CF_HTML + RTF 富文本保真，从表格或文档复制的内容贴回 Word、WPS、飞书依然保持样式；按 Shift+Enter 随时一键贴纯文本。',
      bullets: ['Ctrl+1..9 一键瞬贴前 9 项', '自动提取验证码、邮箱与链接胶囊', '自动避让密码管理器敏感内容'],
    },
    preview: {
      eyebrow: '智能预览 · 零外联转换',
      title: '色板 OKLCH 对比度，与代码语法高亮',
      description: '复制一个色值，预览抽屉直接展开主色块、上下 12% 感知色阶、HEX/RGB/HSL/OKLCH 一键复制与明暗 WCAG 对比度检测。遇到 JSON、SQL 或代码片段自动着色，并内置 JSON 美化/压缩、时间戳换算、URL 与 Base64 解码，全在本地瞬间完成。',
      bullets: ['色值自动计算 WCAG AA / AAA 可读性', '零依赖代码高亮 + 抽屉内 Ctrl+F 查找', '缩略图封顶 640px，原图仅灯箱按需解码'],
    },
    workspace: {
      eyebrow: '随手记 · 收藏 · 双形态',
      title: '既是剪贴板，也是你的随手快速草稿本',
      description: '右上角一键打开「快速草稿」，临时记一句灵感、存一段高频话术，自动归入收藏并支持 6 种低饱和矿物纸感底色，关窗也会自动保留未发草稿。按 Tab 切换历史流与收藏区，按 Ctrl+M 在 Normal 与 Mini 紧凑形态间自由切换，更有 90%–135% 全局 UI 缩放适配不同屏幕。',
      bullets: ['6 色矿物纸感卡片，视觉干净不刺眼', '90%–135% 全局无级缩放（Ctrl+= / - / 0）', '浅色纸感与曜石暗色双主题实时切换'],
    },
  },
  grid: {
    eyebrow: 'CAPABILITIES',
    sectionTitle: '日常真正用得上的趁手工具',
    subtitle: '高阶增强功能默认关闭、零空闲占用；需要时打开开关，随手就能接上你的工作流。',
    quickNote: {
      title: '快速草稿 & 内联备注',
      description: '随时记一笔独立草稿自动入收藏，也可按 F2 给任意剪贴板条目加简短备注，告别桌面堆满「新建文本文档.txt」。',
    },
    byokAi: {
      title: '可配置自己的 AI（BYOK）',
      description: '接入你自己的 OpenAI、DeepSeek 或任意兼容接口，一键提炼、总结、润色、翻译与自动打标，本地敏感信息守卫默认生效。',
    },
    nativeOcr: {
      title: '系统原生离线 OCR',
      description: '直接调用 Windows 内置 WinRT OCR，免费免配、零常驻模型内存；截图文字自动进 FTS5 检索，也可选配 AI 视觉大模型。',
    },
    pasteQueue: {
      title: '顺序粘贴队列与合并粘贴',
      description: '按 Alt+Q 开启 FIFO / LIFO 粘贴队列，连续复制多段资料后逐条自动贴进表单；多选后按 Ctrl+Shift+M 一次合并粘贴。',
    },
    qrShare: {
      title: '离线二维码与 10 分钟加密传',
      description: '短文本零流量本地生成二维码，手机扫码即取；长文本或图片可选对接自托管加密中继（AES-256-GCM，10 分钟焚毁）。',
    },
    localFirst: {
      title: '纯本地隐私与克制内存',
      description: '100% SQLite 本地存储、零账号零遥测、无后台偷跑流量；隐藏回托盘即清空图片纹理缓存并触发系统工作集回收。',
    },
  },
  windowsOnly: {
    eyebrow: 'WINDOWS-FIRST CRAFT',
    sectionTitle: '专注 Windows，先把一件事打磨透',
    subtitle: '目前我们的主力日常环境就是 Windows 10/11。把有限的精力集中在一个平台上，所有交互都能真机反复实测，遇到问题也能直接复现并快速闭环。',
    points: [
      {
        tag: '原生 GPU 渲染',
        title: 'Rust + GPUI 原生渲染，零 WebView2 依赖',
        description: '直接基于 Rust + GPUI 与原生 DirectX 渲染，唤出没有白屏闪烁，长列表滚动与全局缩放始终保持清脆跟手。',
      },
      {
        tag: '系统级字体与缩放',
        title: 'OS 字体零拷贝映射 + 多 DPI 钳位',
        description: '字体直接映射进系统字库不占私有堆内存，多屏不同 DPI 自动钳位防跑偏，Win11 圆角质感并对 Win10 提供干净降级。',
      },
      {
        tag: '克制的常驻占用',
        title: '隐藏即释放，不拖慢你的主力软件',
        description: '贴完隐藏回托盘后主动清理 GPU 纹理缓存并回收 WorkingSet 工作集，不常驻重型后台引擎，开一整天也毫无存在感。',
      },
      {
        tag: '单向 4-Crate 架构',
        title: '轻巧稳固，长期好维护',
        description: '全仓保持清晰的 4 层单向边界，UI 层强制 #![forbid(unsafe_code)]，专注把剪贴板主链路打磨得长期稳定、随时好维护。',
      },
    ],
  },
  download: {
    eyebrow: 'GET QOLLECT',
    sectionTitle: '立即开始使用',
    subtitle: '免 UAC 提权的 Windows 10/11 (x64) 安装包，同时提供免安装便携 ZIP。',
    version: '当前版本',
    windows: '下载 Windows 安装包 (x64)',
    githubReleases: '便携包与 SHA-256（GitHub）',
    platformNote: '专注 Windows 10/11 (x64)。个人开源项目暂未购买商业签名，首次运行如遇 SmartScreen 提示，可对照 SHA256SUMS.txt 核验哈希。',
    changelogLink: '查看版本更新日志',
    helpLink: '阅读使用手册',
  },
  footer: {
    slogan: '专注 Windows 的原生极简剪贴板',
    copyright: 'Qollect.',
    github: 'GitHub',
    license: 'ISC License',
  },
  lang: {
    switch: 'EN',
  },
};
