import type { Locale } from "./site";

export interface ShowcaseItem {
  id: string;
  label: string;
  labelDark?: string;
  caption: string;
  captionDark?: string;
  hue: number;
  lightL: string;
  lightC: number;
  darkL: string;
  darkC: number;
}

export interface FeatureSection {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  imageKey: "home" | "instances" | "detail" | "discover" | "sync" | "architecture";
  artKey?: "appearance" | "rollback" | "homeDay";
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Dict {
  siteName: string;
  tagline: string;
  nav: {
    download: string;
    changelog: string;
    privacy: string;
    github: string;
    switchLangLabel: string;
    switchLangShort: string;
    themeToggle: string;
    zhBannerText: string;
    zhBannerAction: string;
    zhBannerClose: string;
  };
  releaseKind: {
    prereview: string;
    beta: string;
    stable: string;
  };
  home: {
    metaTitle: string;
    metaDesc: string;
    heroBadge: string;
    heroHeadline: string;
    heroSubtitle: string;
    ctaDownload: string;
    ctaGitHub: string;
    heroNotePrereview: string;
    heroNoteBeta: string;
    heroNoteStable: string;
    previewTitle: string;
    previewSubtitle: string;
    previewColorHint: string;
    showcases: ShowcaseItem[];
    featuresHeading: string;
    featuresSubheading: string;
    features: FeatureSection[];
    migrationEyebrow: string;
    migrationTitle: string;
    migrationSubtitle: string;
    migrationLinkTitle: string;
    migrationLinkDesc: string;
    migrationLinkList: string[];
    migrationImportTitle: string;
    migrationImportDesc: string;
    migrationImportList: string[];
    migrationGuarantee: string;
    securityEyebrow: string;
    securityTitle: string;
    securityItems: Array<{ title: string; desc: string }>;
    faqTitle: string;
    faqSubtitle: string;
    faqs: FaqItem[];
    communityTitle: string;
    communitySubtitle: string;
    communityItems: Array<{
      name: string;
      desc: string;
      key: "qqGroup" | "qqChannel" | "discord" | "bilibili" | "discussions" | "afdian";
    }>;
  };
  download: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    subtitle: string;
    publishedLabel: string;
    prereviewNoticeTitle: string;
    prereviewNoticeBody: string;
    installerTitle: string;
    installerBadge: string;
    installerDesc: string;
    portableTitle: string;
    portableBadge: string;
    portableDesc: string;
    btnPrimarySite: string;
    btnPrimaryGithub: string;
    btnFallbackGithub: string;
    shareHint: string;
    shaLabel: string;
    copyBtn: string;
    copiedBtn: string;
    verifyTitle: string;
    verifyDesc: string;
    checksumsLink: string;
    smartScreenTitle: string;
    smartScreenLead: string;
    smartScreenStep1: string;
    smartScreenStep2: string;
    smartScreenWhyTitle: string;
    smartScreenWhyBody: string;
    smartScreenFalsePositive: string;
    requirementsTitle: string;
    requirements: string[];
    olderTitle: string;
    olderDesc: string;
    olderBtn: string;
  };
  changelog: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    subtitle: string;
    rssLabel: string;
    viewOnGithub: string;
    downloadThis: string;
    assetsHeading: string;
    emptyNotice: string;
  };
  privacy: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    subtitle: string;
    sourceNote: string;
    viewPrivacyMd: string;
    viewSecurityMd: string;
  };
  press: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    subtitle: string;
    blurbTitle: string;
    blurbText: string;
    factsTitle: string;
    facts: Array<{ label: string; value: string }>;
    assetsTitle: string;
    assetsDesc: string;
    assetsBtn: string;
    brandTitle: string;
    brandDesc: string;
    brandBtn: string;
  };
  footer: {
    mojangEn: string;
    mojangZh?: string;
    licenseLine: string;
    linksTitle: string;
    communityTitle: string;
    legalTitle: string;
    pressLink: string;
    trademarkLink: string;
    securityLink: string;
  };
}

const EN: Dict = {
  siteName: "Lumi Launcher",
  tagline: "Open the launcher and jump straight back into your world.",
  nav: {
    download: "Download",
    changelog: "Changelog",
    privacy: "Privacy",
    github: "GitHub",
    switchLangLabel: "切换到简体中文",
    switchLangShort: "中文",
    themeToggle: "Toggle color theme",
    zhBannerText: "Prefer Simplified Chinese?",
    zhBannerAction: "Switch to 中文",
    zhBannerClose: "Dismiss",
  },
  releaseKind: {
    prereview: "Pre-review Build",
    beta: "Preview Release",
    stable: "Stable",
  },
  home: {
    metaTitle: "Lumi Launcher — Fast, Open-Source Minecraft: Java Edition Launcher",
    metaDesc:
      "An independent, lightweight, open-source Minecraft: Java Edition launcher for Windows, macOS, and Linux. Jump straight into your world with automatic covers, mod timeline rollback, Lumi Lab tools, and zero telemetry.",
    heroBadge: "Windows · macOS · Linux · Free & GPL-3.0",
    heroHeadline: "Open the launcher.\nJump straight into your world.",
    heroSubtitle:
      "An independent, lightweight Minecraft: Java Edition launcher for Windows, macOS, and Linux. Jump straight back into your last world with clean automatic covers, one-click mod rollback, handy Lab tools, and zero telemetry.",
    ctaDownload: "Download Lumi",
    ctaGitHub: "Source on GitHub",
    heroNotePrereview:
      "Pre-review build for Mojang verification — download the latest release for full gameplay.",
    heroNoteBeta: "",
    heroNoteStable: "",
    previewTitle: "Every world gets its own glow",
    previewSubtitle:
      "Pick a scene below to watch the accent color adapt right alongside the screenshot.",
    previewColorHint: "Adaptive accent active",
    showcases: [
      {
        id: "home-light",
        label: "World Home",
        labelDark: "World Home",
        caption:
          "Opens straight on your last world with clean HUD-free covers. Click Continue to jump right in.",
        captionDark:
          "Opens straight on your last world in dark mode. Click Continue to jump right in.",
        hue: 245,
        lightL: "50.5%",
        lightC: 0.1272,
        darkL: "76%",
        darkC: 0.1319,
      },
      {
        id: "instances",
        label: "Library",
        labelDark: "Library",
        caption:
          "Keep every modpack in its own clean folder with pinning, groups, and existing folder linking.",
        captionDark: "Your instance library in obsidian dark mode, with pinned worlds and groups.",
        hue: 350,
        lightL: "56%",
        lightC: 0.142,
        darkL: "77%",
        darkC: 0.132,
      },
      {
        id: "lab",
        label: "Lumi Lab",
        labelDark: "Lumi Lab",
        caption:
          "5 built-in player tools: mod crash finder, server mod compare, keybind radar, coord atlas, and pack preview.",
        captionDark:
          "5 built-in offline tools in dark mode to troubleshoot modpacks, keys, servers, and coords.",
        hue: 206,
        lightL: "51%",
        lightC: 0.136,
        darkL: "76%",
        darkC: 0.134,
      },
      {
        id: "sync",
        label: "Local Sync",
        labelDark: "Local Sync",
        caption:
          "Share keybinds, volume, server lists, resource packs, and shaders across instances on your computer — no cloud needed.",
        captionDark:
          "Keep keybinds, servers, and packs synced across local instances with zero cloud accounts.",
        hue: 282,
        lightL: "53%",
        lightC: 0.14,
        darkL: "77%",
        darkC: 0.134,
      },
      {
        id: "home-dark",
        label: "Sunset Theme",
        labelDark: "Sunset Theme",
        caption:
          "The launcher gently adapts its accent color to match the sunset tones of your world cover.",
        captionDark: "Warm sunset tones drawn automatically from your world cover.",
        hue: 52,
        lightL: "51%",
        lightC: 0.13,
        darkL: "78%",
        darkC: 0.13,
      },
    ],
    featuresHeading: "Made to get you playing faster",
    featuresSubheading:
      "Clean covers, undoable mod timelines, and practical tools that save time before and during every session.",
    features: [
      {
        id: "direct-world",
        eyebrow: "01 · WORLD COVERS & GROWTH ALBUM",
        title: "Open to your world, watch it grow",
        description:
          "Lumi opens on the world or server you played last. World covers are captured automatically without crosshairs or hotbars, and your World Growth Album remembers how your base evolves day by day.",
        bullets: [
          "One-click entry to singleplayer worlds and up to 30 favorite servers with live ping & player counts",
          "Automatic HUD-free covers (keep up to 5 recent shots and pin your favorite) + before/after growth strips & weekly play cards",
          "Optional tray release while playing to free memory for big modpacks",
        ],
        imageKey: "home",
      },
      {
        id: "adaptive-aesthetics",
        eyebrow: "02 · PORCELAIN & OBSIDIAN CRAFT",
        title: "Calm design that adapts to every world",
        description:
          "Lumi softly shifts its accent color to match your current world while keeping every label easy to read. Clean porcelain light mode, deep obsidian dark mode, and a one-click Lite mode for older computers.",
        bullets: [
          "Smooth color transitions as you browse between worlds and modpacks",
          "Native feel across Windows, macOS, and Linux with crisp custom icons",
          "One-click Lite mode trims heavy effects automatically on lower-spec machines",
        ],
        imageKey: "instances",
        artKey: "appearance",
      },
      {
        id: "never-break",
        eyebrow: "03 · TIMELINE & ONE-CLICK ROLLBACK",
        title: "Broke your modpack? Step back in one click",
        description:
          "Every time you add, update, or remove a mod, Lumi records a snapshot on a visual timeline. If the game stops launching, jump right back to yesterday's working setup — and keep automatic world backups safe.",
        bullets: [
          "Visual change & launch timeline with one-click rollback, version pinning, and instance notes",
          "Automatic Java matching from classic 1.8.9 to the latest snapshots — even upgrades Java automatically when a mod asks for a newer one",
          "Automatic space-saving world backups that you can store on another drive",
        ],
        imageKey: "detail",
        artKey: "rollback",
      },
      {
        id: "discover",
        eyebrow: "04 · MODRINTH, CURSEFORGE & DATAPACKS",
        title: "Search everything in one place",
        description:
          "Browse, install, and update mods, modpacks (.mrpack, CurseForge, MultiMC/Prism), shaders, resource packs, worlds, and datapacks side by side — with missing libraries previewed automatically.",
        bullets: [
          "Search Modrinth and CurseForge together with automatic duplicate merging and dependency install",
          "Files restricted by authors open on the official CurseForge page and link automatically once downloaded",
          "Upgrade Minecraft or loader versions in place or on a copy, and export packs cleanly without personal data",
        ],
        imageKey: "discover",
      },
      {
        id: "instance-sync",
        eyebrow: "05 · LOCAL CROSS-INSTANCE SYNC",
        title: "Set your controls once, keep them everywhere",
        description:
          "Never rebind sprint, FOV, volume, or server addresses when trying a new modpack. Lumi syncs 6 categories locally across instances with zero cloud accounts.",
        bullets: [
          "Visual keybind & video editor where you just press a key to bind it",
          "Server lists merge cleanly without duplicates; shared resource packs and shaders don't waste double disk space",
          "Sync command history & creative hotbars, with automatic backups and per-instance opt-outs",
        ],
        imageKey: "sync",
      },
      {
        id: "fast-clean",
        eyebrow: "06 · FAST, OPEN & OFFICIAL-FIRST",
        title: "Direct official downloads, zero bloat",
        description:
          "Built with Rust and Tauri 2 for snappy startup and low memory usage. Every game file, loader, mod, and login goes straight to official sources with hash verification.",
        bullets: [
          "Fast multi-part downloads, automatic resume, proxy support, and a clear live task center",
          "Built-in 3D Skin & Cape Studio, automatic Java setup, and friendly memory suggestions",
          "Supports Release, Snapshot, April Fools, and classic Beta/Alpha across Fabric, NeoForge, Forge, Quilt, Legacy Fabric, and Babric",
        ],
        imageKey: "architecture",
        artKey: "homeDay",
      },
    ],
    migrationEyebrow: "EASY SWITCH",
    migrationTitle: "Bring your existing worlds with you",
    migrationSubtitle:
      "No need to redownload everything — link your current game folder in place, or import a clean copy.",
    migrationLinkTitle: "Link in place (nothing copied)",
    migrationLinkDesc:
      "Point Lumi to your existing .minecraft folder in Settings → Game and play right away. Removing the link leaves your original files untouched.",
    migrationLinkList: ["Official Minecraft Launcher", "PCL / PCL2", "HMCL"],
    migrationImportTitle: "Import clean isolated copies",
    migrationImportDesc:
      "Copy instances, mods, configs, and saves into Lumi's tidy instance folders while your old launcher keeps working untouched.",
    migrationImportList: ["Prism Launcher / MultiMC", "Modrinth App", "CurseForge", "ATLauncher"],
    migrationGuarantee:
      "Linking copies nothing; importing keeps both launchers working side by side.",
    securityEyebrow: "SAFE & TRANSPARENT",
    securityTitle: "Built for peace of mind on every platform",
    securityItems: [
      {
        title: "System Vault Storage",
        desc: "Your login token is kept inside your OS vault (Windows Credential Manager, macOS Keychain, or Linux Secret Service) — never in plain text files.",
      },
      {
        title: "Hidden Game Sessions",
        desc: "Game session tokens pass privately into Java instead of sitting on the process command line where other apps could read them.",
      },
      {
        title: "Zero Telemetry & Redacted Logs",
        desc: "No tracking, no ads, and no backend user database. Logs automatically mask sensitive info before you save or share them.",
      },
      {
        title: "Openly Built & Verifiable",
        desc: "Every release is built publicly from open GPL-3.0 source with SHA-256 checksums and signed automatic updates.",
      },
    ],
    faqTitle: "Common Questions",
    faqSubtitle: "Clear answers before you download.",
    faqs: [
      {
        q: "Which operating systems does Lumi support?",
        a: "Lumi supports Windows 10/11 (x64 & ARM64), macOS (Universal for Apple Silicon & Intel), and Linux (AppImage, DEB, and RPM for x64 & ARM64 — works on Ubuntu, Fedora, Arch, Manjaro, NixOS, and more).",
      },
      {
        q: "Does Lumi require an official Microsoft Minecraft: Java Edition account?",
        a: "Yes. Lumi signs in through your browser using official Microsoft login and verifies Java Edition ownership. Offline accounts and third-party auth injectors are not supported.",
      },
      {
        q: "Will Lumi touch or delete my existing .minecraft folder?",
        a: "Never. Linking an existing official, PCL, or HMCL folder copies nothing and removing the link only removes Lumi's shortcut. Importing from Prism, Modrinth App, CurseForge, or ATLauncher makes a separate copy.",
      },
      {
        q: "Why do Windows SmartScreen or macOS Gatekeeper show a warning on first launch?",
        a: "Like most independent open-source launchers, Lumi does not yet pay for commercial Windows/Apple developer certificates. On Windows click 'More info → Run anyway'; on macOS run 'xattr -cr /Applications/Lumi.app' in Terminal after moving Lumi to Applications. You can verify every download with SHA256SUMS.txt.",
      },
      {
        q: "Do I need to install Java myself?",
        a: "No. Lumi detects Java already on your computer or downloads the exact official version needed for your Minecraft version (from 1.8.9 to the latest release) — and automatically switches to a newer Java if a mod requires it.",
      },
      {
        q: "Does Lumi collect telemetry or show ads?",
        a: "No. Lumi has zero telemetry, zero ads, and no user-tracking server. This website runs no third-party analytics or ad scripts either.",
      },
      {
        q: "Can I use Lumi alongside Prism, PCL, or HMCL?",
        a: "Yes. Lumi keeps its own clean data folder (or a self-contained LumiData folder in Windows Portable mode), so it never conflicts with other launchers.",
      },
    ],
    communityTitle: "Join the Lumi Community",
    communitySubtitle:
      "Share world screenshots, suggest features, report bugs, or follow updates directly.",
    communityItems: [
      {
        name: "Discord",
        desc: "Bilingual community, help forums, and world showcases",
        key: "discord",
      },
      {
        name: "GitHub Discussions",
        desc: "Feature ideas, Q&A, and open development updates",
        key: "discussions",
      },
      { name: "QQ Group", desc: "Chinese players chat & preview notices", key: "qqGroup" },
      { name: "QQ Channel", desc: "Release notes and topic threads", key: "qqChannel" },
      {
        name: "Developer on Bilibili",
        desc: "Devlogs, demos, and behind-the-scenes videos",
        key: "bilibili",
      },
      {
        name: "Support on Afdian",
        desc: "Optional sponsorship — never locks any features",
        key: "afdian",
      },
    ],
  },
  download: {
    metaTitle: "Download Lumi Launcher — Windows, macOS & Linux",
    metaDesc:
      "Download official Lumi Launcher builds for Windows (x64 & ARM64), macOS (Universal), and Linux (AppImage, DEB, RPM) with SHA-256 verification.",
    title: "Download Lumi Launcher",
    subtitle:
      "Official builds for Windows, macOS, and Linux — built transparently from open source with SHA-256 checksums.",
    publishedLabel: "Published",
    prereviewNoticeTitle: "Pre-review Build",
    prereviewNoticeBody:
      "This older pre-review build was for verification. Please download the latest release for full gameplay.",
    installerTitle: "Windows Installer",
    installerBadge: "Recommended · Auto-updates",
    installerDesc:
      "Clean per-user install with Start Menu shortcuts, double-click .mrpack import, and signed automatic updates.",
    portableTitle: "Windows Portable",
    portableBadge: "Unzip & run",
    portableDesc:
      "Unzip anywhere and run Lumi.exe. Keeps settings and default game data inside a local LumiData/ folder.",
    btnPrimarySite: "Direct Download",
    btnPrimaryGithub: "Download from GitHub",
    btnFallbackGithub: "Mirror fallback: GitHub Releases",
    shareHint:
      "Sharing with friends? Send this page link instead of a direct file link so they always get the newest version.",
    shaLabel: "SHA-256",
    copyBtn: "Copy",
    copiedBtn: "Copied",
    verifyTitle: "Verify your file",
    verifyDesc: "Run this command to make sure your download matches SHA256SUMS.txt:",
    checksumsLink: "View SHA256SUMS.txt",
    smartScreenTitle: "Seeing “Windows protected your PC”?",
    smartScreenLead: "Two quick clicks after checking SHA-256:",
    smartScreenStep1: "1. Click “More info” below the warning text.",
    smartScreenStep2: "2. Confirm the filename matches and click “Run anyway”.",
    smartScreenWhyTitle: "Why does this warning appear?",
    smartScreenWhyBody:
      "Lumi does not currently carry a commercial code-signing certificate, like most community open-source launchers. Checking SHA-256 confirms the file came straight from our official release pipeline, and installed builds verify signatures on automatic updates.",
    smartScreenFalsePositive: "Hit an antivirus false positive? Tell us on GitHub Issues.",
    requirementsTitle: "What you need",
    requirements: [
      "Windows 10/11 (x64 or ARM64), macOS 12+ (Apple Silicon or Intel), or 64-bit Linux (x64 or ARM64)",
      "An official Microsoft account owning Minecraft: Java Edition",
      "No manual Java setup needed — Lumi finds or installs the right Java automatically",
    ],
    olderTitle: "Looking for older versions?",
    olderDesc: "Every release, source archive, and checksum file stays archived on GitHub.",
    olderBtn: "Browse all GitHub Releases",
  },
  changelog: {
    metaTitle: "Changelog — Lumi Launcher",
    metaDesc: "Complete release history synced from Lumi Launcher GitHub Releases.",
    title: "Changelog",
    subtitle:
      "Synced automatically from official GitHub Releases — every version has its own permanent link.",
    rssLabel: "Subscribe via RSS",
    viewOnGithub: "View on GitHub",
    downloadThis: "Download",
    assetsHeading: "Release Files",
    emptyNotice: "No release notes provided for this build.",
  },
  privacy: {
    metaTitle: "Privacy & Security — Lumi Launcher",
    metaDesc:
      "Zero telemetry, official Microsoft login, native Windows/macOS/Linux credential vaults, and private game session passing.",
    title: "Privacy & Security",
    subtitle:
      "Matches PRIVACY.md and SECURITY.md in our public repository: zero telemetry, no user database, and no ads.",
    sourceNote: "Source documents in the public repository:",
    viewPrivacyMd: "PRIVACY.md on GitHub",
    viewSecurityMd: "SECURITY.md on GitHub",
  },
  press: {
    metaTitle: "Media & Press Kit — Lumi Launcher",
    metaDesc:
      "Official summary, screenshots, brand palette, and quick facts for creators covering Lumi Launcher.",
    title: "Media & Creator Press Kit",
    subtitle:
      "Unlisted resource page for video creators, streamers, and reviewers. Feel free to use these screenshots and facts.",
    blurbTitle: "Short Introduction",
    blurbText:
      "Lumi Launcher is a free, open-source (GPL-3.0) Minecraft: Java Edition launcher for Windows, macOS, and Linux built with Tauri 2, Rust, and React 19. Open straight into your latest world with automatic HUD-free covers, World Growth Albums, adaptive instance colors, one-click mod timeline rollback, 5 offline Lumi Lab tools, unified Modrinth & CurseForge discovery, and local cross-instance sync. Supports official Microsoft accounts only with zero telemetry.",
    factsTitle: "Quick Facts",
    facts: [
      {
        label: "Platforms",
        value: "Windows 10/11 (x64 & ARM64) · macOS (Universal) · Linux (x64 & ARM64)",
      },
      {
        label: "Account Support",
        value: "Official Microsoft accounts with Minecraft: Java Edition only",
      },
      { label: "Tech Stack", value: "Tauri 2 + Rust + React 19 + TypeScript" },
      { label: "License", value: "GPL-3.0-only (with Section 7 brand protection & TRADEMARK.md)" },
      { label: "Telemetry / Ads", value: "Zero telemetry, zero ads, local-first" },
      { label: "Source Repository", value: "github.com/kokoa-77/LumiLauncher" },
    ],
    assetsTitle: "Screenshots & Live Demo",
    assetsDesc:
      "Feel free to use any high-resolution screenshots below or explore the live interactive /demo in your browser.",
    assetsBtn: "Open GitHub Releases",
    brandTitle: "Brand Guidelines",
    brandDesc:
      "Reviews, tutorials, videos, and streams may freely use the Lumi name, logo, and screenshots without asking. Please include the unofficial Minecraft disclaimer.",
    brandBtn: "Read TRADEMARK.md",
  },
  footer: {
    mojangEn:
      "NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.",
    licenseLine:
      "Code & visual assets licensed under GPL-3.0-only with Section 7 additional terms. Names and official icons are protected under TRADEMARK.md.",
    linksTitle: "Product",
    communityTitle: "Community",
    legalTitle: "Trust & Legal",
    pressLink: "Press Kit",
    trademarkLink: "Brand Policy",
    securityLink: "Report a Vulnerability",
  },
};

const ZH: Dict = {
  siteName: "Lumi Launcher",
  tagline: "点亮你的世界 · 打开就有游戏可以点",
  nav: {
    download: "下载",
    changelog: "更新日志",
    privacy: "隐私与安全",
    github: "GitHub",
    switchLangLabel: "Switch to English",
    switchLangShort: "EN",
    themeToggle: "切换浅色或深色主题",
    zhBannerText: "检测到简体中文环境，需要切换到中文站吗？",
    zhBannerAction: "切换到简体中文",
    zhBannerClose: "关闭提示",
  },
  releaseKind: {
    prereview: "预审构建",
    beta: "内测预览版",
    stable: "正式版",
  },
  home: {
    metaTitle: "Lumi 微光启动器 — 轻快、开源的跨平台 Minecraft Java 版启动器",
    metaDesc:
      "支持 Windows、macOS 与 Linux 的开源 Minecraft Java 版启动器。打开直达你的世界，自带自动封面、改动时间线一键回滚、微光实验室实用工具箱，零遥测零广告。",
    heroBadge: "Windows · macOS · Linux · GPL-3.0 开源免费",
    heroHeadline: "点亮你的世界\n打开就有游戏可以点",
    heroSubtitle:
      "一款轻快、开源的跨平台 Minecraft Java 版启动器，支持 Windows、macOS 与 Linux。打开就是你上次的世界封面，界面随世界换色，改坏模组能按时间线一键撤回，还内置贴心的微光实验室，不收集任何遥测。",
    ctaDownload: "立即下载 Lumi",
    ctaGitHub: "查看 GitHub 源码",
    heroNotePrereview: "当前为历史预审构建，正式游玩请下载最新版本。",
    heroNoteBeta: "",
    heroNoteStable: "",
    previewTitle: "换一个世界，整套界面跟着变色",
    previewSubtitle: "点下面不同的实机界面，页面主色会像启动器里一样跟着平滑变化。",
    previewColorHint: "当前正在实时驱动界面主色",
    showcases: [
      {
        id: "home-light",
        label: "世界首页",
        labelDark: "世界首页",
        caption:
          "打开就是你上次玩的世界封面（自动去掉准星和快捷栏），点「继续」直接进入单人世界或常用多人服。",
        captionDark: "深色夜空主题下的世界首页，点「继续」直接进世界或常玩的多人服。",
        hue: 245,
        lightL: "50.5%",
        lightC: 0.1272,
        darkL: "76%",
        darkC: 0.1319,
      },
      {
        id: "instances",
        label: "实例库",
        labelDark: "实例库",
        caption:
          "每个整合包独立安放、互不打架，支持置顶和分组；也能直接关联已有的 PCL / HMCL 目录。",
        captionDark: "深色黑曜石模式下的实例库，置顶世界、分组和关联目录一目了然。",
        hue: 350,
        lightL: "56%",
        lightC: 0.142,
        darkL: "77%",
        darkC: 0.132,
      },
      {
        id: "lab",
        label: "微光实验室",
        labelDark: "微光实验室",
        caption:
          "5 个专为玩家打磨的离线实用工具：模组排错、进服对照、键位雷达、坐标种子图谱、光影资源包透视。",
        captionDark: "深色模式下的微光实验室（Beta），装整合包排错、调键位、查坐标都更顺手。",
        hue: 206,
        lightL: "51%",
        lightC: 0.136,
        darkL: "76%",
        darkC: 0.134,
      },
      {
        id: "sync",
        label: "跨实例同步",
        labelDark: "跨实例同步",
        caption: "键位、音量、服务器列表、资源包和光影改一次，本机所有实例一起生效，不用传云端。",
        captionDark: "深色模式下的本机跨实例同步，6 类常用配置都只留在你自己的电脑里。",
        hue: 282,
        lightL: "53%",
        lightC: 0.14,
        darkL: "77%",
        darkC: 0.134,
      },
      {
        id: "home-dark",
        label: "暗夜落日",
        labelDark: "暗夜落日",
        caption: "切换到黄昏风景的世界时，整套启动器自动染上柔和的落日暖金。",
        captionDark: "从世界封面中自动提取落日暖金作为当前主色。",
        hue: 52,
        lightL: "51%",
        lightC: 0.13,
        darkL: "78%",
        darkC: 0.13,
      },
    ],
    featuresHeading: "围绕「玩得更顺手」打磨",
    featuresSubheading: "好看的自动封面、不怕改坏的时间线，还有把麻烦事变简单的小工具。",
    features: [
      {
        id: "direct-world",
        eyebrow: "01 · 自动封面与世界成长相册",
        title: "打开就是你的世界，还能记录它的成长",
        description:
          "打开 Lumi，首页直接呈现你上次玩的世界或常去的多人服。封面会自动帮你去掉准星和快捷栏，留住最干净的风景；世界成长相册还能按游戏日记录你的家园如何一步步建起来。",
        bullets: [
          "单人世界与最多 30 个常用多人服一键直进，实时显示在线人数与延迟",
          "每个世界自动保留最近 5 张无 HUD 封面可自由锁定，支持滑块对比、成长长图和 7 日游玩周报导出",
          "进游戏后可自动释放启动器界面到托盘，玩大型整合包更省内存",
        ],
        imageKey: "home",
      },
      {
        id: "adaptive-aesthetics",
        eyebrow: "02 · 白瓷与黑曜石质感",
        title: "每个世界，都有属于自己的光色",
        description:
          "浅色如温润白瓷、深色如静谧黑曜石。切换不同世界或整合包时，界面主色会自动跟着封面柔和变化，同时保证文字清晰好读；老电脑还能一键开启流畅模式。",
        bullets: [
          "切换实例时主色平滑过渡，按钮、卡片与选中状态质感高度统一",
          "Windows、macOS、Linux 三端视觉一致，自带精致像素网格图标",
          "低配电脑可一键切到「流畅模式」，关闭高开销特效依然轻快",
        ],
        imageKey: "instances",
        artKey: "appearance",
      },
      {
        id: "never-break",
        eyebrow: "03 · 改动时间线与一键撤回",
        title: "模组装坏了？顺着时间线点一下就复原",
        description:
          "每次新增、升级或删除模组，Lumi 都会在可视化时间线上记一笔快照。进不去游戏不用慌，点一下就能回到上次正常游玩的状态；世界存档也会自动省空间备份。",
        bullets: [
          "改动快照与启动记录汇入同一条时间线，随时一键回滚，还支持锁版本、清理多余前置和实例笔记",
          "自动匹配合适 Java（从经典 1.8.9 到最新快照全兼容），模组需要更高版 Java 也会自动帮你切好",
          "世界存档定时自动备份，不占多余硬盘空间，备份位置还能自由迁到别的盘",
        ],
        imageKey: "detail",
        artKey: "rollback",
      },
      {
        id: "discover",
        eyebrow: "04 · 模组、整合包与数据包一站搞定",
        title: "Modrinth 和 CurseForge 一起搜，不用到处翻",
        description:
          "在一个页面里搜模组、整合包（.mrpack / CurseForge / MultiMC·Prism）、光影、材质包、地图和世界数据包，同名自动合并，缺什么前置也会帮你列出来一起装。",
        bullets: [
          "两个平台同时搜、自动按当前版本过滤，整合包支持无损更新和一键回退",
          "作者禁止第三方直下的 CurseForge 文件会打开官方页，你下完后自动认领放进实例",
          "支持实例原地或复制升级版本，导出的整合包会自动帮你滤掉个人隐私项",
        ],
        imageKey: "discover",
      },
      {
        id: "instance-sync",
        eyebrow: "05 · 纯本机跨实例同步",
        title: "键位和音量调一次，所有整合包一起用",
        description:
          "换新整合包时，不用再重设疾跑键、视距、音量和服务器地址。Lumi 在你电脑本地把 6 类常用设置同步给各个实例，不经过任何云端服务器，各实例存档照样互不影响。",
        bullets: [
          "图形化编辑游戏设置，改键位直接按一下键盘就能录入",
          "多人服务器列表自动合并去重；共享的资源包和光影在同一块盘上不占双份空间",
          "还能同步命令记录和创造快捷栏，首次开启先自动备份，单个整合包可随时排除",
        ],
        imageKey: "sync",
      },
      {
        id: "fast-clean",
        eyebrow: "06 · 官方源直连 · 轻快省心",
        title: "启动快、下载稳，全部直连官方源",
        description:
          "采用自研 Rust 核心与 Tauri 2 构建，启动迅速、占用极低。所有游戏本体、加载器、模组与账号登录全部直连官方接口并逐文件校验。",
        bullets: [
          "多线程分段加速、断点续传、支持系统代理与一键网络诊断，下载进度一目了然",
          "内置官方 3D 皮肤与披风工坊、自动配齐 Java 和贴心的内存分配建议",
          "支持正式版、快照、愚人节与怀旧 Beta/Alpha，覆盖 Fabric、NeoForge、Forge、Quilt、Legacy Fabric、Babric",
        ],
        imageKey: "architecture",
        artKey: "homeDay",
      },
    ],
    migrationEyebrow: "搬家超轻松",
    migrationTitle: "你原来的世界和整合包，直接接过来玩",
    migrationSubtitle: "不用重新下载游戏：可以原地直接关联旧目录，也可以复制一份独立导入。",
    migrationLinkTitle: "原地关联（不复制文件）",
    migrationLinkDesc:
      "在「设置 → 游戏」选一下原来的 .minecraft 目录就能直接玩，不占多余空间；取消关联时只删记录，你的原文件丝毫不动。",
    migrationLinkList: ["Minecraft 官方启动器", "PCL / PCL2", "HMCL"],
    migrationImportTitle: "一键导入独立实例",
    migrationImportDesc:
      "把其他启动器的整合包、模组、配置和存档复制进 Lumi 的独立目录里，原来的启动器照常能用、互不干扰。",
    migrationImportList: ["Prism Launcher / MultiMC", "Modrinth App", "CurseForge", "ATLauncher"],
    migrationGuarantee: "原地关联不复制文件；独立导入互不干扰，可以和旧启动器同时使用。",
    securityEyebrow: "安心与透明",
    securityTitle: "凭据锁进系统保险箱，源码全部公开",
    securityItems: [
      {
        title: "交给系统自带保险箱",
        desc: "登录信息直接存在 Windows 凭据管理器、macOS 钥匙串或 Linux 系统密钥环里，绝不写进明文配置文件。",
      },
      {
        title: "游戏会话私密传递",
        desc: "启动游戏时通过专用管道私密交付会话令牌，不会把你的登录凭证暴露在进程命令行里。",
      },
      {
        title: "零遥测 · 日志自动打码",
        desc: "不收集使用习惯、没有广告弹窗、没有后台数据库；保存或分享排错日志时自动隐藏敏感信息。",
      },
      {
        title: "全源码公开 · 透明构建",
        desc: "全部代码按 GPL-3.0 开源，每一版都在公开流水线构建并附带 SHA-256 校验指纹，自动更新带签名核验。",
      },
    ],
    faqTitle: "常见问题",
    faqSubtitle: "下载之前，把大家最关心的 7 件事用大白话说清楚。",
    faqs: [
      {
        q: "现在支持 Mac 和 Linux 吗？",
        a: "支持！Lumi 已全面覆盖 Windows 10/11（x64 / ARM64）、macOS（Apple Silicon M 系列与 Intel 通用包），以及 Linux（x64 / ARM64 的 AppImage、DEB、RPM，Ubuntu / Fedora / Arch / Manjaro 等发行版都能直接用）。",
      },
      {
        q: "只支持正版 Microsoft 账户吗？",
        a: "是的。Lumi 通过你的浏览器走 Microsoft 官方正版登录并核验 Java 版游玩权，不提供离线用户名、第三方皮肤站或认证注入器。",
      },
      {
        q: "会不会动我原来的 .minecraft、PCL 或 HMCL 目录？",
        a: "不会。原地关联不复制也不删文件，移除关联只删 Lumi 这边的记录；从 Prism / Modrinth App / CurseForge / ATLauncher 导入则是另外复制一份。卸载 Lumi 默认也会保留你的游戏目录。",
      },
      {
        q: "首次打开时 Windows 或 macOS 提示「未知发布者 / 无法验证」怎么办？",
        a: "和大多数独立开源启动器一样，Lumi 目前没有购买商业代码签名证书。Windows 点弹窗里的「更多信息 → 仍要运行」即可；macOS 把 Lumi 拖进「应用程序」后，在终端运行一行 xattr -cr /Applications/Lumi.app 就能正常打开。下载页提供 SHA-256 指纹供你核对。",
      },
      {
        q: "需要我自己提前装 Java 吗？",
        a: "不用！Lumi 会自动找你电脑上已有的 Java，或者帮你一键装好对应的官方 Java（从经典 1.8.9 到最新大版本都省心）；如果某个新模组需要更高版本的 Java，启动前也会自动帮你切好。",
      },
      {
        q: "Lumi 收不收集任何数据？有广告吗？",
        a: "不收集任何遥测，也没有广告、推广弹窗或后台用户数据库；这个官网同样没有任何第三方统计和广告脚本。",
      },
      {
        q: "能和 PCL、HMCL 或 Prism 一起装在电脑上吗？",
        a: "完全可以。Lumi 用自己的独立数据目录（Windows 便携版更是全部放在旁边的 LumiData 文件夹里），不会影响电脑上的其他启动器。",
      },
    ],
    communityTitle: "加入 Lumi 社区",
    communitySubtitle: "分享你的世界风景与成长相册、反馈问题、提新点子，或关注更新动态。",
    communityItems: [
      { name: "QQ 官方交流 1 群", desc: "国内玩家交流、问题反馈与更新通知", key: "qqGroup" },
      { name: "QQ 频道", desc: "版本公告、置顶指南与分区讨论", key: "qqChannel" },
      { name: "开发者 B 站", desc: "开发日志、实机演示与功能介绍", key: "bilibili" },
      { name: "爱发电", desc: "自愿赞助，绝不用来锁功能或抢先版", key: "afdian" },
      { name: "Discord", desc: "中英双语社区、求助论坛与作品展示", key: "discord" },
      { name: "GitHub Discussions", desc: "功能建议、问答与开源协作", key: "discussions" },
    ],
  },
  download: {
    metaTitle: "下载 Lumi 微光启动器 — Windows / macOS / Linux 全平台",
    metaDesc:
      "下载 Lumi 微光启动器官方全平台安装包：Windows 安装版与便携版（x64/ARM64）、macOS 通用版、Linux（AppImage/DEB/RPM），附带 SHA-256 校验与安装说明。",
    title: "下载 Lumi Launcher",
    subtitle: "支持 Windows、macOS 与 Linux 全平台，全部由公开流水线编译并附带 SHA-256 指纹校验。",
    publishedLabel: "发布日期",
    prereviewNoticeTitle: "历史预审构建",
    prereviewNoticeBody: "该版本为早期预审构建，正式游玩请下载最新版本。",
    installerTitle: "安装版（推荐）",
    installerBadge: "推荐 · 自动更新",
    installerDesc:
      "为当前用户安装，自动创建快捷方式、支持双击导入 .mrpack 整合包，并带签名自动更新。",
    portableTitle: "便携版（解压即用）",
    portableBadge: "绿色免安装",
    portableDesc:
      "解压到任意文件夹直接运行 Lumi.exe；设置和默认游戏数据都保存在旁边的 LumiData 文件夹里。",
    btnPrimarySite: "高速直链下载",
    btnPrimaryGithub: "从 GitHub 下载",
    btnFallbackGithub: "备用源：从 GitHub Releases 下载",
    shareHint:
      "转发给朋友请分享本页面链接，不要直接转发单个文件直链（发新版后页面会自动更新到最新版）。",
    shaLabel: "SHA-256",
    copyBtn: "复制",
    copiedBtn: "已复制",
    verifyTitle: "怎么核对文件没有被篡改？",
    verifyDesc: "下载后运行下面一行命令，确认输出结果和上方 SHA-256 或校验清单一致即可：",
    checksumsLink: "查看完整 SHA256SUMS.txt",
    smartScreenTitle: "Windows 打开时提示「已保护你的电脑」怎么办？",
    smartScreenLead: "核对完 SHA-256 后，按下面两步即可正常运行：",
    smartScreenStep1: "1. 点击蓝色提醒窗口正文下方的「更多信息」。",
    smartScreenStep2: "2. 确认文件名一致后，点击右下角出现的「仍要运行」。",
    smartScreenWhyTitle: "为什么会弹出这个提醒？",
    smartScreenWhyBody:
      "Lumi 目前没有购买商业代码签名证书，和大多数社区开源启动器一样。核对 SHA-256 一致就说明文件来自官方公开构建，安装版后续的自动更新也会做签名校验。",
    smartScreenFalsePositive: "遇到杀毒软件误报？欢迎来 GitHub Issues 告诉我们。",
    requirementsTitle: "运行环境",
    requirements: [
      "Windows 10 / 11（x64 或 ARM64）、macOS 12+（Apple Silicon 或 Intel）、64 位 Linux（x64 或 ARM64）",
      "拥有 Minecraft Java 版游玩权的 Microsoft 正版账户",
      "无需提前手动装 Java：Lumi 会自动找本机 Java 或一键装好合适版本",
    ],
    olderTitle: "需要更早的历史版本？",
    olderDesc: "所有历史版本、源代码和校验清单都永久保留在 GitHub Releases。",
    olderBtn: "前往 GitHub 查看全部版本",
  },
  changelog: {
    metaTitle: "更新日志 — Lumi 微光启动器",
    metaDesc: "从 LumiLauncher 官方 GitHub Releases 自动同步的完整版本更新记录与 RSS 订阅。",
    title: "更新日志",
    subtitle: "与 GitHub Releases 实时同步，每个版本都有永久锚点链接，支持 RSS 订阅。",
    rssLabel: "订阅 RSS",
    viewOnGithub: "在 GitHub 查看",
    downloadThis: "前往下载",
    assetsHeading: "该版本安装包",
    emptyNotice: "该版本暂无附加更新说明。",
  },
  privacy: {
    metaTitle: "隐私与安全 — Lumi 微光启动器",
    metaDesc:
      "Lumi 微光启动器的隐私与安全说明：零遥测无广告，凭据交给 Windows / macOS / Linux 系统自带保险箱，游戏会话私密传递。",
    title: "隐私与安全",
    subtitle:
      "与主仓 PRIVACY.md、SECURITY.md 保持一致：零遥测、无用户后台、无广告；凭据交由三端系统保险箱保管。",
    sourceNote: "对应主仓公开原文：",
    viewPrivacyMd: "查看主仓 PRIVACY.md",
    viewSecurityMd: "查看主仓 SECURITY.md",
  },
  press: {
    metaTitle: "媒体与创作者素材包 — Lumi 微光启动器",
    metaDesc:
      "供 UP 主、评测作者与社区创作者使用的 Lumi 微光启动器官方简介、参数、色板与实机截图。",
    title: "媒体与创作者素材包",
    subtitle:
      "供 B 站 UP 主、评测作者和社区创作者取用。视频、直播或评测文章可直接使用 Lumi 名称、图标与高清实机截图，无需额外申请。",
    blurbTitle: "标准简介（可直接复制）",
    blurbText:
      "Lumi Launcher 是一款免费、开源（GPL-3.0）的跨平台 Minecraft Java 版启动器，支持 Windows、macOS 与 Linux。围绕「打开就有游戏可以点」打磨：首页自带无 HUD 自动世界封面与世界成长相册，界面随世界柔和换色，每次改模组都留有时间线支持一键撤回，内置微光实验室 5 个玩家实用工具，一站搜索 Modrinth / CurseForge / 数据包，还能纯本机跨实例同步键位与服务器。仅支持正版 Microsoft 账户，零遥测零广告。",
    factsTitle: "核心参数速查",
    facts: [
      {
        label: "支持平台",
        value: "Windows 10/11（x64 / ARM64）· macOS（Universal）· Linux（x64 / ARM64）",
      },
      { label: "账号体系", value: "仅支持拥有 Minecraft Java 版的 Microsoft 正版账户" },
      { label: "技术底座", value: "Tauri 2 + 自研 Rust 核心 + React 19 + TypeScript" },
      { label: "开源许可", value: "GPL-3.0-only（附第 7 条品牌保护条款与 TRADEMARK.md）" },
      { label: "遥测与广告", value: "零遥测、零广告、纯本地优先" },
      { label: "开源仓库", value: "github.com/kokoa-77/LumiLauncher" },
    ],
    assetsTitle: "实机截图与在线试玩",
    assetsDesc: "可直接使用下方高清实机截图，或直接访问 /zh/demo 在浏览器里交互体验。",
    assetsBtn: "查看 GitHub Releases",
    brandTitle: "使用与声明提醒",
    brandDesc:
      "欢迎在视频、直播与文章中自由使用 Lumi 实机画面和官方图标；请勿暗示与 Mojang / Microsoft 存在官方合作关系，并在简介中保留非官方声明。",
    brandBtn: "阅读 TRADEMARK.md",
  },
  footer: {
    mojangEn:
      "NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.",
    mojangZh:
      "非 Minecraft 官方产品。未经 Mojang 或 Microsoft 批准，也不与 Mojang 或 Microsoft 关联。",
    licenseLine:
      "源代码与视觉资源按 GPL-3.0-only（附第 7 条附加条款）发布；项目名称与官方图标受 TRADEMARK.md 保护。",
    linksTitle: "产品",
    communityTitle: "社区",
    legalTitle: "信任与合规",
    pressLink: "创作者素材包",
    trademarkLink: "品牌与名称政策",
    securityLink: "私密安全报告",
  },
};

export function getDict(locale: Locale): Dict {
  return locale === "zh" ? ZH : EN;
}
