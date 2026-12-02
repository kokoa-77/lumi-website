import enHomeDark from "../assets/screenshots/en/01-home-dark.png";
import enHomeDarkBlue from "../assets/screenshots/en/01-home-dark-blue.png";
import enHomeLight from "../assets/screenshots/en/01-home-light.png";
import enSpotlightDark from "../assets/screenshots/en/01-spotlight-dark.png";
import enSpotlightLight from "../assets/screenshots/en/01-spotlight-light.png";
import enInstancesDark from "../assets/screenshots/en/02-instances-dark.png";
import enInstancesLight from "../assets/screenshots/en/02-instances-light.png";
import enDetailDark from "../assets/screenshots/en/03-detail-dark.png";
import enDetailLight from "../assets/screenshots/en/03-detail-light.png";
import enDiscoverDark from "../assets/screenshots/en/04-discover-dark.png";
import enDiscoverLight from "../assets/screenshots/en/04-discover-light.png";
import enSyncDark from "../assets/screenshots/en/05-sync-dark.png";
import enSyncLight from "../assets/screenshots/en/05-sync-light.png";
import enLabDark from "../assets/screenshots/en/06-lab-dark.png";
import enLabLight from "../assets/screenshots/en/06-lab-light.png";
import zhHomeDark from "../assets/screenshots/zh/01-home-dark.png";
import zhHomeDarkBlue from "../assets/screenshots/zh/01-home-dark-blue.png";
import zhHomeLight from "../assets/screenshots/zh/01-home-light.png";
import zhSpotlightDark from "../assets/screenshots/zh/01-spotlight-dark.png";
import zhSpotlightLight from "../assets/screenshots/zh/01-spotlight-light.png";
import zhInstancesDark from "../assets/screenshots/zh/02-instances-dark.png";
import zhInstancesLight from "../assets/screenshots/zh/02-instances-light.png";
import zhDetailDark from "../assets/screenshots/zh/03-detail-dark.png";
import zhDetailLight from "../assets/screenshots/zh/03-detail-light.png";
import zhDiscoverDark from "../assets/screenshots/zh/04-discover-dark.png";
import zhDiscoverLight from "../assets/screenshots/zh/04-discover-light.png";
import zhSyncDark from "../assets/screenshots/zh/05-sync-dark.png";
import zhSyncLight from "../assets/screenshots/zh/05-sync-light.png";
import zhLabDark from "../assets/screenshots/zh/06-lab-dark.png";
import zhLabLight from "../assets/screenshots/zh/06-lab-light.png";
import { getDict } from "./i18n";
import type { Locale } from "./site";
import { formatBytes, getReleases, localizedPath, primaryDownloadHref } from "./site";

export function getHomeData(locale: Locale) {
  const isZh = locale === "zh";
  const t = getDict(locale);
  const h = t.home;
  const d = t.download;
  const { latest } = getReleases();

  const shotHomeLight = isZh ? zhHomeLight : enHomeLight;
  const shotHomeDarkBlue = isZh ? zhHomeDarkBlue : enHomeDarkBlue;
  const shotHomeDark = isZh ? zhHomeDark : enHomeDark;
  const shotSpotlightLight = isZh ? zhSpotlightLight : enSpotlightLight;
  const shotSpotlightDark = isZh ? zhSpotlightDark : enSpotlightDark;
  const shotInstancesLight = isZh ? zhInstancesLight : enInstancesLight;
  const shotInstancesDark = isZh ? zhInstancesDark : enInstancesDark;
  const shotInstanceDetailLight = isZh ? zhDetailLight : enDetailLight;
  const shotInstanceDetailDark = isZh ? zhDetailDark : enDetailDark;
  const shotDiscoverLight = isZh ? zhDiscoverLight : enDiscoverLight;
  const shotDiscoverDark = isZh ? zhDiscoverDark : enDiscoverDark;
  const shotInstanceSyncLight = isZh ? zhSyncLight : enSyncLight;
  const shotInstanceSyncDark = isZh ? zhSyncDark : enSyncDark;
  const shotLabLight = isZh ? zhLabLight : enLabLight;
  const shotLabDark = isZh ? zhLabDark : enLabDark;

  const installerHref = primaryDownloadHref(latest.installer, latest.htmlUrl);
  const portableHref = primaryDownloadHref(latest.portable, latest.htmlUrl);
  const installerUsesSite = Boolean(latest.installer?.sitePath);
  const portableUsesSite = Boolean(latest.portable?.sitePath);
  const installerName = latest.installer?.name || "LumiLauncher_0.7.0_x64-setup.exe";
  const portableName = latest.portable?.name || "LumiLauncher_0.7.0_x64-portable.zip";
  const installerSize = latest.installer ? formatBytes(latest.installer.size) : "10.8 MB";
  const portableSize = latest.portable ? formatBytes(latest.portable.size) : "";
  const checksumsHref = latest.checksumsSitePath || latest.checksumsUrl;

  const kindLabel = t.releaseKind[latest.kind];
  const heroNote =
    latest.kind === "prereview"
      ? h.heroNotePrereview
      : latest.kind === "beta"
        ? h.heroNoteBeta
        : h.heroNoteStable;

  return {
    isZh,
    t,
    h,
    d,
    latest,
    kindLabel,
    heroNote,
    demoHref: localizedPath(locale, "/demo"),
    changelogHref: `${localizedPath(locale, "/changelog")}#${latest.anchor}`,
    privacyHref: localizedPath(locale, "/privacy"),
    installerHref,
    portableHref,
    installerUsesSite,
    portableUsesSite,
    installerName,
    portableName,
    installerSize,
    portableSize,
    checksumsHref,
    shotSpotlightLight,
    shotSpotlightDark,
    shotInstanceDetailLight,
    shotInstanceDetailDark,
    shotDiscoverLight,
    shotDiscoverDark,
    shotInstanceSyncLight,
    shotInstanceSyncDark,
    showcaseMedia: [
      {
        id: "home-light",
        lightImg: shotHomeLight,
        darkImg: shotHomeDarkBlue,
        alt: h.showcases[0].label,
      },
      {
        id: "instances",
        lightImg: shotInstancesLight,
        darkImg: shotInstancesDark,
        alt: h.showcases[1].label,
      },
      {
        id: "sync",
        lightImg: shotInstanceSyncLight,
        darkImg: shotInstanceSyncDark,
        alt: h.showcases[2].label,
      },
      {
        id: "lab",
        lightImg: shotLabLight,
        darkImg: shotLabDark,
        alt: isZh ? "微光实验室（Beta）与五大原生工坊" : "Lumi Lab (Beta) with 5 native studios",
      },
      { id: "home-dark", lightImg: shotHomeDark, darkImg: shotHomeDark, alt: h.showcases[3].label },
    ],
    heroStats: isZh
      ? [
          {
            value: installerSize || "9.8 MB",
            label: "原生安装包体积",
            sub: "Rust + Tauri 2 原生内核，启动迅速",
          },
          { value: "0 遥测", label: "本地优先 · 无广告", sub: "不埋点、不弹窗、不上传用户习惯" },
          { value: "1 键直达", label: "Quick Play 进服", sub: "游戏启动后可自动释放界面内存" },
          {
            value: "直接关联",
            label: "兼容旧启动器目录",
            sub: "关联 PCL2 / HMCL / 官方目录，不复制文件",
          },
        ]
      : [
          {
            value: installerSize || "9.8 MB",
            label: "Native Installer",
            sub: "Rust + Tauri 2, quick to start",
          },
          {
            value: "0 Telemetry",
            label: "Local-First & Ad-Free",
            sub: "No trackers, pop-ups or cloud accounts",
          },
          {
            value: "1-Click Play",
            label: "Direct Quick Play",
            sub: "Frees WebView memory while you play",
          },
          {
            value: "Direct Link",
            label: "Existing Folders",
            sub: "Link PCL2 / HMCL / official folders, no copying",
          },
        ],
    motes: [
      { top: "7%", left: "9%", size: 12, dur: "11s", delay: "-1s", dx: "12px", dy: "-16px" },
      { top: "17%", left: "23%", size: 7, dur: "14s", delay: "-4s", dx: "-10px", dy: "-14px" },
      { top: "11%", left: "75%", size: 14, dur: "13s", delay: "-2s", dx: "-14px", dy: "-20px" },
      { top: "24%", left: "89%", size: 9, dur: "10s", delay: "-5s", dx: "8px", dy: "-16px" },
      { top: "36%", left: "5%", size: 8, dur: "15s", delay: "-3s", dx: "14px", dy: "-12px" },
      { top: "41%", left: "93%", size: 11, dur: "12s", delay: "-6s", dx: "-12px", dy: "-18px" },
      { top: "54%", left: "13%", size: 6, dur: "16s", delay: "-2s", dx: "10px", dy: "-14px" },
      { top: "58%", left: "84%", size: 10, dur: "11s", delay: "-7s", dx: "-8px", dy: "-15px" },
      { top: "26%", left: "48%", size: 6, dur: "13s", delay: "-3s", dx: "9px", dy: "-12px" },
      { top: "15%", left: "38%", size: 8, dur: "12s", delay: "-8s", dx: "-9px", dy: "-16px" },
      { top: "48%", left: "32%", size: 7, dur: "15s", delay: "-4s", dx: "11px", dy: "-10px" },
      { top: "45%", left: "68%", size: 9, dur: "14s", delay: "-1s", dx: "-10px", dy: "-16px" },
    ],
    discoverPresets: isZh
      ? [
          {
            id: "sodium",
            tab: "Sodium · 钠",
            badge: "Modrinth + CurseForge 双源去重",
            title: "Sodium 0.6.6 · 1.21.1 NeoForge",
            detail: "Modrinth 2.55 亿+ 下载 · 自动按当前实例的版本筛选 · 一键安装",
          },
          {
            id: "create",
            tab: "Create · 前置补齐",
            badge: "前置依赖自动预览",
            title: "机械动力 Create + Flywheel 前置",
            detail: "自动检测并列出缺失的 Flywheel 渲染前置库，一次确认全部补齐",
          },
          {
            id: "claim",
            tab: "受限模组认领",
            badge: "尊重作者分发规则",
            title: "打开官方页 → 自动监听下载目录 → SHA-256 哈希自动认领",
            detail: "不绕过 CurseForge 作者的限制，下载完成后自动识别并放进当前实例",
          },
        ]
      : [
          {
            id: "sodium",
            tab: "Sodium",
            badge: "Modrinth + CurseForge Deduplicated",
            title: "Sodium 0.6.6 · 1.21.1 NeoForge",
            detail:
              "255M+ downloads on Modrinth · Locked to your instance loader & version · 1-click install",
          },
          {
            id: "create",
            tab: "Auto Deps",
            badge: "Dependency Preview",
            title: "Create + Flywheel Library",
            detail:
              "Automatically detects required libraries and installs everything in one confirmation",
          },
          {
            id: "claim",
            tab: "Creator-Safe Claim",
            badge: "Respecting Authors",
            title: "Official Page → Downloads Watch → SHA-256 Auto-Match",
            detail: "Respects CurseForge distribution settings and matches downloaded jars by hash",
          },
        ],
    ecoRow1: [
      {
        name: isZh ? "Sodium · 钠" : "Sodium",
        tag: isZh ? "性能" : "Perf",
        hue: 155,
        tip: isZh
          ? "在 Lumi 发现页可直接一键安装并自动检测更新 Sodium"
          : "1-click install and update checks for Sodium in Discover",
      },
      {
        name: "Iris Shaders",
        tag: isZh ? "光影" : "Shaders",
        hue: 255,
        tip: isZh
          ? "自动配对对应版本的 Sodium，装完即可导入各类光影包"
          : "Pairs automatically with matching Sodium builds",
      },
      {
        name: isZh ? "Create · 机械动力" : "Create",
        tag: isZh ? "科技" : "Tech",
        hue: 52,
        tip: isZh
          ? "安装时自动列出并补齐所需的前置库"
          : "Preview and auto-install required dependencies together",
      },
      {
        name: "Jade",
        tag: "HUD",
        hue: 145,
        tip: isZh ? "两个平台的同名条目会自动合并" : "Deduplicated across Modrinth and CurseForge",
      },
      {
        name: isZh ? "Waystones · 传送石碑" : "Waystones",
        tag: isZh ? "探索" : "Travel",
        hue: 235,
        tip: isZh
          ? "支持中文名直接检索，自动映射英文官方项目"
          : "Search Modrinth and CurseForge together",
      },
      {
        name: "EMI / JEI",
        tag: isZh ? "配方" : "Recipes",
        hue: 280,
        tip: isZh
          ? "可在实例内容页随时一键开关、锁定版本或升降级"
          : "Toggle, lock or switch versions anytime",
      },
      {
        name: "AppleSkin",
        tag: "HUD",
        hue: 25,
        tip: isZh
          ? "拖动本地 .jar 进窗口也能自动识别元数据与更新"
          : "Drag-and-drop local .jar files directly into any instance",
      },
      {
        name: "Simple Voice Chat",
        tag: isZh ? "联机" : "Social",
        hue: 210,
        tip: isZh
          ? "搭配首页的多人服直连，一键进服"
          : "Pairs with Quick Play on the home page to join servers in one click",
      },
      {
        name: "Xaero's Minimap",
        tag: isZh ? "地图" : "Map",
        hue: 165,
        tip: isZh
          ? "升级后出问题，可以在改动历史里退回上一个版本"
          : "If an update breaks something, roll back from Change History",
      },
      {
        name: "Distant Horizons",
        tag: "LOD",
        hue: 245,
        tip: isZh
          ? "启动前检查 Java 21 和内存设置"
          : "Local preflight checks Java 21 & memory before launch",
      },
      {
        name: isZh ? "Lithium · 锂" : "Lithium",
        tag: isZh ? "优化" : "Perf",
        hue: 35,
        tip: isZh
          ? "可以按客户端 / 服务端环境筛选模组"
          : "Filter by client/server environment and category",
      },
      {
        name: isZh ? "Farmer's Delight · 农夫乐事" : "Farmer's Delight",
        tag: isZh ? "农耕" : "Food",
        hue: 85,
        tip: isZh
          ? "收藏的模组可以在不同实例里直接安装"
          : "Bookmark mods and install them into any instance",
      },
    ],
    ecoRow2: [
      {
        name: "Fabric",
        tag: isZh ? "加载器" : "Loader",
        hue: 68,
        tip: isZh
          ? "新建实例时自动选好最新的稳定版 Fabric"
          : "Picks the latest stable Fabric when you create an instance",
      },
      {
        name: "NeoForge",
        tag: isZh ? "加载器" : "Loader",
        hue: 40,
        tip: isZh
          ? "支持 NeoForge 1.20.4 – 1.21+ 的安装和模组筛选"
          : "NeoForge install support with automatic mod filtering",
      },
      {
        name: "Forge / Legacy Forge",
        tag: isZh ? "加载器" : "Loader",
        hue: 235,
        tip: isZh
          ? "支持现代与 1.5.2–1.12.2 怀旧版 Forge 实例，自动匹配对应 Java 版本"
          : "Supports modern & Legacy Forge (1.5.2–1.12.2) with automatic Java matching",
      },
      {
        name: "Quilt",
        tag: isZh ? "加载器" : "Loader",
        hue: 295,
        tip: isZh ? "支持 Quilt 加载器和兼容模组筛选" : "Quilt loader install and mod filtering",
      },
      {
        name: "Legacy Fabric / Babric",
        tag: isZh ? "怀旧" : "Legacy",
        hue: 190,
        tip: isZh
          ? "支持远古 Beta / Alpha 与经典旧版 MC 的怀旧加载器"
          : "Legacy loaders for Beta / Alpha and classic Minecraft versions",
      },
      {
        name: "Complementary Unbound",
        tag: isZh ? "光影包" : "Shader",
        hue: 220,
        tip: isZh
          ? "开启「通用光影同步」后，同一块硬盘上用硬链接共享到所有实例，不额外占空间"
          : "Shared across instances with hard links on the same drive",
      },
      {
        name: "BSL Shaders",
        tag: isZh ? "光影包" : "Shader",
        hue: 55,
        tip: isZh
          ? "在发现页「光影包」分区直接检索安装，免手动找文件夹"
          : "Install from Discover → Shaders without copying files by hand",
      },
      {
        name: "Solas Shaders",
        tag: isZh ? "光影包" : "Shader",
        hue: 265,
        tip: isZh
          ? "搭配自动去掉 HUD 的世界封面，首页直接显示你的风景"
          : "Pairs with Lumi's HUD-free automatic world covers",
      },
      {
        name: "Cobblemon",
        tag: isZh ? "整合包" : "Modpack",
        hue: 18,
        tip: isZh
          ? "支持一键从 Modrinth / CurseForge 拉取整包并自动创建独立实例"
          : "One-click modpack install into a clean isolated instance",
      },
      {
        name: "All the Mods 10",
        tag: isZh ? "整合包" : "Modpack",
        hue: 278,
        tip: isZh
          ? "玩大型整合包时开启「释放界面到托盘」，可以省出内存"
          : "Release UI to tray during heavy modpacks to save RAM",
      },
      {
        name: "Fabulously Optimized",
        tag: isZh ? "整合包" : "Modpack",
        hue: 155,
        tip: isZh
          ? "每个整合包都装在独立的实例里，互不影响"
          : "Each modpack gets its own isolated instance",
      },
      {
        name: ".mrpack",
        tag: isZh ? "双击直装" : "1-Click",
        hue: 148,
        tip: isZh
          ? "安装版自动注册 .mrpack 关联，双击整合包文件即可导入"
          : "Installer registers .mrpack association for double-click import",
      },
      {
        name: "CurseForge Packs",
        tag: isZh ? "合规导入" : "Creator-Safe",
        hue: 38,
        tip: isZh
          ? "遵守作者的分发设置，受限文件按 SHA-256 哈希自动认领"
          : "Creator-compliant CurseForge import with SHA-256 auto-claim",
      },
      {
        name: "MultiMC / Prism .zip",
        tag: isZh ? "补丁兼容" : "Patches",
        hue: 205,
        tip: isZh
          ? "原生解析 patches/*.json 运行库补丁与实例笔记，支持高魔改整合包"
          : "Parses patches/*.json runtime overrides and notes for heavily customized packs",
      },
    ],
    ecoRow3: isZh
      ? [
          {
            name: "Windows 11 原生云母 Mica",
            tag: "质感",
            hue: 245,
            tip: "使用系统的 Mica 材质，也可以换成纯色背景或流畅模式",
          },
          {
            name: "老电脑一键流畅模式",
            tag: "轻快",
            hue: 155,
            tip: "低配电脑会自动关掉耗性能的动效",
          },
          {
            name: "Modrinth + CurseForge + 数据包",
            tag: "资源",
            hue: 148,
            tip: "一次搜索覆盖 Modrinth、CurseForge 与世界数据包并自动去重",
          },
          {
            name: "DoH 解析 · HTTP/SOCKS5 代理",
            tag: "网络",
            hue: 215,
            tip: "全链路直连官方源，内置 DoH 防劫持、自定义代理与一键连通性诊断",
          },
          {
            name: "直接关联 PCL2 / HMCL / 官方",
            tag: "迁移",
            hue: 268,
            tip: "在「设置 → 游戏」直接关联原来的目录，不复制文件，移除时原文件不动",
          },
          {
            name: "自动匹配 Java 8 / 17 / 21 / 25",
            tag: "免折腾",
            hue: 48,
            tip: "在「设置 → Java」自动检测本机 Java 或一键安装推荐版本（含新版所需的 Java 25）",
          },
          {
            name: "世界成长相册 & 周报卡片",
            tag: "纪念",
            hue: 350,
            tip: "纯本地按游戏日存档成长快照，支持滑块对比、多日成长长图与 7 日游玩周报 PNG 导出",
          },
          {
            name: "GPL-3.0 开源 · 不收集遥测",
            tag: "透明",
            hue: 165,
            tip: "全部源码公开，不收集遥测数据",
          },
        ]
      : [
          {
            name: "Native Windows 11 Mica",
            tag: "Craft",
            hue: 245,
            tip: "Uses the system Mica material, with solid and Lite modes as alternatives",
          },
          {
            name: "One-Click Lite Mode",
            tag: "Fast",
            hue: 155,
            tip: "Auto-detects lower-spec hardware and trims heavy animations",
          },
          {
            name: "Modrinth + CurseForge + Datapacks",
            tag: "Discover",
            hue: 148,
            tip: "Unified discovery for mods, packs, shaders, worlds, servers & datapacks",
          },
          {
            name: "DoH & HTTP/SOCKS5 Proxy",
            tag: "Network",
            hue: 215,
            tip: "Direct official sources end to end, with DoH, custom proxies, and one-click diagnostics",
          },
          {
            name: "Link PCL / HMCL / Official Folders",
            tag: "Migrate",
            hue: 268,
            tip: "Play existing installations in place without copying anything",
          },
          {
            name: "Auto Java 8 / 17 / 21 / 25 Matching",
            tag: "Auto Setup",
            hue: 48,
            tip: "Detects local runtimes or installs the recommended Mojang Java (including Java 25) in Settings → Java",
          },
          {
            name: "World Growth Album & Local Report",
            tag: "Memories",
            hue: 350,
            tip: "Daily in-game day snapshots with slider compare, multi-day growth strip & local 7-day PNG play report",
          },
          {
            name: "GPL-3.0 · No Telemetry",
            tag: "Trust",
            hue: 165,
            tip: "Fully open-source Rust & React code with no tracking",
          },
        ],
    interactiveSyncItems: isZh
      ? [
          { id: "options", label: "游戏设置 options.txt", detail: "9 类键位和音量", on: true },
          { id: "servers", label: "多人服务器列表", detail: "按 NBT 合并去重", on: true },
          { id: "rp", label: "通用资源包", detail: "同盘硬链接，不额外占空间", on: true },
          { id: "shaders", label: "通用光影包", detail: "独立整合包可排除", on: false },
        ]
      : [
          {
            id: "options",
            label: "Game Settings (options.txt)",
            detail: "9 vanilla tabs",
            on: true,
          },
          { id: "servers", label: "Multiplayer Servers", detail: "Lossless NBT merge", on: true },
          {
            id: "rp",
            label: "Shared Resource Packs",
            detail: "Hard links on the same drive",
            on: true,
          },
          { id: "shaders", label: "Shared Shaders", detail: "Per-instance opt-out", on: false },
        ],
  };
}

export type HomeData = ReturnType<typeof getHomeData>;
