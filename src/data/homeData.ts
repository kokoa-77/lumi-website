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
  const installerName = latest.installer?.name || `LumiLauncher_${latest.version}_x64-setup.exe`;
  const portableName = latest.portable?.name || `LumiLauncher_${latest.version}_x64-portable.zip`;
  const installerSize = latest.installer ? formatBytes(latest.installer.size) : "";
  const portableSize = latest.portable ? formatBytes(latest.portable.size) : "";
  const checksumsHref = latest.checksumsSitePath || latest.checksumsUrl;

  const kindLabel = t.releaseKind[latest.kind];

  const osDownloadMap = {
    winX64: latest.installer
      ? {
          href: primaryDownloadHref(latest.installer, latest.htmlUrl),
          name: latest.installer.name,
          size: formatBytes(latest.installer.size),
        }
      : null,
    winArm64: latest.platforms?.windowsArm64Installer
      ? {
          href: primaryDownloadHref(latest.platforms.windowsArm64Installer, latest.htmlUrl),
          name: latest.platforms.windowsArm64Installer.name,
          size: formatBytes(latest.platforms.windowsArm64Installer.size),
        }
      : null,
    macos: latest.platforms?.macosUniversal
      ? {
          href: primaryDownloadHref(latest.platforms.macosUniversal, latest.htmlUrl),
          name: latest.platforms.macosUniversal.name,
          size: formatBytes(latest.platforms.macosUniversal.size),
        }
      : null,
    linuxX64: latest.platforms?.linuxX64AppImage
      ? {
          href: primaryDownloadHref(latest.platforms.linuxX64AppImage, latest.htmlUrl),
          name: latest.platforms.linuxX64AppImage.name,
          size: formatBytes(latest.platforms.linuxX64AppImage.size),
        }
      : null,
    linuxArm64: latest.platforms?.linuxArm64AppImage
      ? {
          href: primaryDownloadHref(latest.platforms.linuxArm64AppImage, latest.htmlUrl),
          name: latest.platforms.linuxArm64AppImage.name,
          size: formatBytes(latest.platforms.linuxArm64AppImage.size),
        }
      : null,
  };

  return {
    isZh,
    t,
    h,
    d,
    latest,
    kindLabel,
    osDownloadMap,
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
    shotLabLight,
    shotLabDark,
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
        id: "lab",
        lightImg: shotLabLight,
        darkImg: shotLabDark,
        alt: h.showcases[2].label,
      },
      {
        id: "sync",
        lightImg: shotInstanceSyncLight,
        darkImg: shotInstanceSyncDark,
        alt: h.showcases[3].label,
      },
      {
        id: "home-dark",
        lightImg: shotHomeDark,
        darkImg: shotHomeDark,
        alt: h.showcases[4].label,
      },
    ],
    heroStats: isZh
      ? [
          {
            value: "三端原生",
            label: "Win · macOS · Linux",
            sub: "支持 x64 / ARM64 与苹果芯片，打开即用",
          },
          {
            value: "自动封面",
            label: "无 HUD 风景 + 成长相册",
            sub: "留住你的世界变化，还能导出游玩周报",
          },
          {
            value: "时间线撤回",
            label: "改坏模组一键复原",
            sub: "每次增删升级留快照，世界存档定时备份",
          },
          {
            value: "5 大实验室",
            label: "离线实用玩家工具箱",
            sub: "排错、进服对照、查键位、记坐标一步到位",
          },
        ]
      : [
          {
            value: "3 Platforms",
            label: "Win · macOS · Linux",
            sub: "Native x64, ARM64 & Apple Silicon builds",
          },
          {
            value: "Clean Covers",
            label: "Auto Shots & Growth Album",
            sub: "HUD-free covers plus day-by-day world strips",
          },
          {
            value: "1-Click Undo",
            label: "Mod Timeline & Backups",
            sub: "Step back any mod change & keep worlds safe",
          },
          {
            value: "5 Lab Tools",
            label: "Built-In Offline Helpers",
            sub: "Crash bisect, server compare, keys & coords",
          },
        ],
    labStudios: isZh
      ? [
          {
            id: "bisect",
            tab: "冲突外科",
            badge: "装满模组进不去？",
            title: "几轮二分排查，快速揪出「捣乱的模组」",
            detail:
              "整合包装了一两百个模组突然崩溃？不用一个个手动关。它会自动帮你把模组分成两半测试，还会连带保护前置依赖，测完一键恢复原样。",
          },
          {
            id: "server",
            tab: "进服医生",
            badge: "联机老提示缺模组？",
            title: "对照朋友的模组清单，缺谁多谁一眼看清",
            detail:
              "把服务器或朋友发来的清单导入比对，版本不对、少了哪几个一目了然；常玩不同服务器还能存成多套预设一键切换。",
          },
          {
            id: "keys",
            tab: "键位雷达",
            badge: "大型包按键全撞车？",
            title: "整张键盘热力图，冲突按键当场改好",
            detail:
              "装完科技和魔法模组，按个 R 键同时弹出三个界面？打开键位雷达就能看清每个按键被谁占了，点一下直接重新分配。",
          },
          {
            id: "atlas",
            tab: "坐标与种子图谱",
            badge: "基地坐标总忘掉？",
            title: "把家、要塞、村庄和世界种子收在一起",
            detail:
              "主世界、下界、末地坐标自动换算，随时给据点打标签和备注，再也不用拿记事本四处抄坐标。",
          },
          {
            id: "inspector",
            tab: "光影与资源包透视",
            badge: "材质光影挑花眼？",
            title: "提前看清版本兼容与资源内容",
            detail:
              "不用反复进游戏切材质试错，直接看清每个光影和资源包适配哪个版本、包含哪些替换内容，挑起来更省心。",
          },
        ]
      : [
          {
            id: "bisect",
            tab: "Crash Bisect",
            badge: "Modpack won't start?",
            title: "Find the culprit mod in just a few clicks",
            detail:
              "Stop toggling 200 mods one by one. Lumi splits your list smartly while respecting dependencies and restores everything cleanly when you're done.",
          },
          {
            id: "server",
            tab: "Server Doctor",
            badge: "Missing server mods?",
            title: "Compare mod lists and switch presets fast",
            detail:
              "Spot missing, extra, or mismatched mod versions before joining a friend's server, and save reusable mod presets per server.",
          },
          {
            id: "keys",
            tab: "Keybind Radar",
            badge: "Too many overlapping keys?",
            title: "See every key conflict on one keyboard map",
            detail:
              "Big modpacks pile five actions onto the same key. View clashes at a glance and rebind them cleanly before launching.",
          },
          {
            id: "atlas",
            tab: "Coord & Seed Atlas",
            badge: "Lost your base coords?",
            title: "Keep waypoints, portals, and seeds organized",
            detail:
              "Save Overworld, Nether, and End landmarks with automatic portal math and notes — no more sticky notes.",
          },
          {
            id: "inspector",
            tab: "Pack Inspector",
            badge: "Sorting shaders & packs?",
            title: "Check compatibility and contents up front",
            detail:
              "See version compatibility and what each resource pack or shader changes before launching the game.",
          },
        ],
    discoverPresets: isZh
      ? [
          {
            id: "sodium",
            tab: "双平台一起搜",
            badge: "Modrinth + CurseForge 自动去重",
            title: "Sodium 钠 · 自动锁定当前版本与加载器",
            detail: "同一款模组在两个站都会合并显示，不用自己核对 MC 版本，点一下直接装好。",
          },
          {
            id: "create",
            tab: "前置自动配齐",
            badge: "缺什么提前告诉你",
            title: "机械动力 Create + 所需前置库一次装完",
            detail: "安装前自动列出缺少的前置模组，确认一次全部补齐，告别进游戏报错缺前置。",
          },
          {
            id: "datapack",
            tab: "世界数据包",
            badge: "直接装进指定存档",
            title: "Terralith 地形数据包 · 选好世界一键生效",
            detail: "不用自己一层层找 saves/datapacks 文件夹，选好存档直接装进去。",
          },
          {
            id: "claim",
            tab: "尊重作者设置",
            badge: "受限文件自动认领",
            title: "打开官方下载页 → 下完自动放进当前实例",
            detail:
              "遇到作者禁止第三方直下的 CurseForge 文件，会在浏览器打开官方页并在你下载后自动识别归位。",
          },
        ]
      : [
          {
            id: "sodium",
            tab: "Unified Search",
            badge: "Modrinth + CurseForge Deduplicated",
            title: "Sodium · Locked to your version & loader",
            detail: "Duplicate entries across both sites merge automatically — just click install.",
          },
          {
            id: "create",
            tab: "Auto Libraries",
            badge: "Dependencies included",
            title: "Create + required libraries in one go",
            detail:
              "Missing libraries are listed up front and installed together in a single confirmation.",
          },
          {
            id: "datapack",
            tab: "Datapacks",
            badge: "Straight into your world",
            title: "Terralith · Pick a world and install",
            detail:
              "No digging into saves/datapacks folders — choose your world and apply directly.",
          },
          {
            id: "claim",
            tab: "Creator-Safe",
            badge: "Respecting authors",
            title: "Official Page → Auto-Match into Instance",
            detail:
              "Restricted CurseForge files open on the official page and match automatically once downloaded.",
          },
        ],
    ecoRow1: [
      {
        name: isZh ? "Sodium · 钠" : "Sodium",
        tag: isZh ? "性能" : "Perf",
        hue: 155,
        tip: isZh
          ? "在发现页一键安装并自动检查更新"
          : "1-click install and update checks in Discover",
      },
      {
        name: "Iris Shaders",
        tag: isZh ? "光影" : "Shaders",
        hue: 255,
        tip: isZh
          ? "自动配对对应版本的 Sodium，装完直接用光影"
          : "Pairs automatically with matching Sodium builds",
      },
      {
        name: isZh ? "Create · 机械动力" : "Create",
        tag: isZh ? "科技" : "Tech",
        hue: 52,
        tip: isZh
          ? "安装前自动列出并补齐所需的前置库"
          : "Auto-installs required dependencies together",
      },
      {
        name: "Jade",
        tag: "HUD",
        hue: 145,
        tip: isZh ? "两个平台的同名条目自动合并" : "Deduplicated across Modrinth and CurseForge",
      },
      {
        name: isZh ? "Waystones · 传送石碑" : "Waystones",
        tag: isZh ? "探索" : "Travel",
        hue: 235,
        tip: isZh
          ? "支持中文名直接搜，自动匹配官方项目"
          : "Search Modrinth and CurseForge together",
      },
      {
        name: "EMI / JEI",
        tag: isZh ? "配方" : "Recipes",
        hue: 280,
        tip: isZh
          ? "随时在实例页一键开关、锁版本或升降级"
          : "Toggle, pin, or switch versions anytime",
      },
      {
        name: "Simple Voice Chat",
        tag: isZh ? "联机" : "Social",
        hue: 210,
        tip: isZh
          ? "搭配首页多人服直连，点一下进服开麦"
          : "Pairs with Home quick-join for instant multiplayer",
      },
      {
        name: "Xaero's Minimap",
        tag: isZh ? "地图" : "Map",
        hue: 165,
        tip: isZh
          ? "更新出问题，顺着改动时间线一键退回"
          : "Roll back smoothly from the Change Timeline",
      },
      {
        name: "Distant Horizons",
        tag: "LOD",
        hue: 245,
        tip: isZh
          ? "启动前自动检查 Java 版本和内存建议"
          : "Checks Java version and memory before launch",
      },
      {
        name: isZh ? "Farmer's Delight · 农夫乐事" : "Farmer's Delight",
        tag: isZh ? "农耕" : "Food",
        hue: 85,
        tip: isZh
          ? "收藏喜欢的模组，建新实例时直接一键装入"
          : "Bookmark mods and install them into any new instance",
      },
    ],
    ecoRow2: [
      {
        name: "Fabric",
        tag: isZh ? "加载器" : "Loader",
        hue: 68,
        tip: isZh
          ? "建新实例自动选好最新稳定版 Fabric"
          : "Picks the latest stable Fabric automatically",
      },
      {
        name: "NeoForge",
        tag: isZh ? "加载器" : "Loader",
        hue: 40,
        tip: isZh
          ? "完整支持 NeoForge 1.20.4+ 与模组版本筛选"
          : "Full NeoForge install and mod filtering",
      },
      {
        name: "Forge / 怀旧 Forge",
        tag: isZh ? "加载器" : "Loader",
        hue: 235,
        tip: isZh
          ? "从 1.5.2、1.8.9、1.12.2 到现代版本全支持，自动配对 Java"
          : "Modern and classic Forge (1.5.2–1.12.2) with auto Java matching",
      },
      {
        name: "Quilt",
        tag: isZh ? "加载器" : "Loader",
        hue: 295,
        tip: isZh ? "支持 Quilt 加载器安装与模组筛选" : "Quilt loader install and mod filtering",
      },
      {
        name: "Legacy Fabric / Babric",
        tag: isZh ? "怀旧" : "Legacy",
        hue: 190,
        tip: isZh
          ? "畅玩远古 Beta / Alpha 与经典老版本"
          : "Play classic Beta, Alpha, and retro versions",
      },
      {
        name: "Complementary Unbound",
        tag: isZh ? "光影包" : "Shader",
        hue: 220,
        tip: isZh
          ? "跨实例共享光影不占双份硬盘空间"
          : "Share shaders across instances without doubling disk use",
      },
      {
        name: "BSL Shaders",
        tag: isZh ? "光影包" : "Shader",
        hue: 55,
        tip: isZh
          ? "在发现页直接搜索安装，不用自己找文件夹"
          : "Install directly from Discover → Shaders",
      },
      {
        name: "Cobblemon",
        tag: isZh ? "整合包" : "Modpack",
        hue: 18,
        tip: isZh
          ? "一键拉取整合包并自动创建独立实例"
          : "One-click modpack install into a clean instance",
      },
      {
        name: "All the Mods 10",
        tag: isZh ? "整合包" : "Modpack",
        hue: 278,
        tip: isZh
          ? "玩大型整合包时开启「释放界面到托盘」更省内存"
          : "Release UI to tray during heavy modpacks to save RAM",
      },
      {
        name: ".mrpack",
        tag: isZh ? "双击直装" : "1-Click",
        hue: 148,
        tip: isZh ? "支持双击或拖入窗口直接导入整合包" : "Double-click or drag-and-drop to import",
      },
      {
        name: "CurseForge / MultiMC",
        tag: isZh ? "整包导入" : "Import",
        hue: 205,
        tip: isZh
          ? "完整兼容 CurseForge 与 MultiMC / Prism 整合包导入"
          : "Import CurseForge and MultiMC / Prism packs smoothly",
      },
    ],
    ecoRow3: isZh
      ? [
          {
            name: "Windows · macOS · Linux 三端",
            tag: "全平台",
            hue: 245,
            tip: "支持 Windows x64/ARM64、macOS 通用版与 Linux AppImage/DEB/RPM",
          },
          {
            name: "自动无 HUD 世界封面",
            tag: "颜值",
            hue: 350,
            tip: "进游戏自动拍下干净风景做首页封面，每个世界最多保留 5 张",
          },
          {
            name: "世界成长相册 & 游玩周报",
            tag: "纪念",
            hue: 32,
            tip: "按游戏日记录世界变化，支持滑块对比、多日成长长图与 7 日周报导出",
          },
          {
            name: "微光实验室 5 大实用工具",
            tag: "实验室",
            hue: 206,
            tip: "模组排错、进服对照、键位雷达、坐标种子图谱、光影资源包透视",
          },
          {
            name: "改动时间线 · 一键回滚",
            tag: "后悔药",
            hue: 155,
            tip: "每次增删改模组自动留快照，改坏进不去点一下回到昨天",
          },
          {
            name: "自动配齐合适 Java",
            tag: "免折腾",
            hue: 48,
            tip: "自动识别或安装对应 Java，模组需要更高版本也会自动帮你切好",
          },
          {
            name: "直接关联 PCL2 / HMCL / 官方",
            tag: "好搬家",
            hue: 268,
            tip: "不复制文件、不动原目录，可以和旧启动器一直同时用",
          },
          {
            name: "老电脑一键流畅模式",
            tag: "轻快",
            hue: 165,
            tip: "低配电脑自动精简高开销特效，启动轻快不卡顿",
          },
        ]
      : [
          {
            name: "Windows · macOS · Linux",
            tag: "Cross-OS",
            hue: 245,
            tip: "Native builds for Windows x64/ARM64, macOS Universal, and Linux",
          },
          {
            name: "Auto HUD-Free Covers",
            tag: "Visuals",
            hue: 350,
            tip: "Captures clean scenery automatically and keeps up to 5 shots per world",
          },
          {
            name: "Growth Album & Weekly Card",
            tag: "Memories",
            hue: 32,
            tip: "Track how your world evolves with slider compare and 7-day play cards",
          },
          {
            name: "5 Lumi Lab Tools",
            tag: "Lab",
            hue: 206,
            tip: "Crash bisect, server compare, keybind radar, coord atlas, pack inspector",
          },
          {
            name: "Mod Timeline & 1-Click Undo",
            tag: "Safety",
            hue: 155,
            tip: "Snapshots every mod change so you can step back anytime",
          },
          {
            name: "Automatic Java Matching",
            tag: "Zero Setup",
            hue: 48,
            tip: "Picks or installs the right Java automatically, even when a mod needs newer Java",
          },
          {
            name: "Link PCL / HMCL / Official",
            tag: "Migrate",
            hue: 268,
            tip: "Play existing folders in place without copying files",
          },
          {
            name: "One-Click Lite Mode",
            tag: "Fast",
            hue: 165,
            tip: "Trims heavy animations automatically on lower-spec machines",
          },
        ],
    interactiveSyncItems: isZh
      ? [
          {
            id: "options",
            label: "游戏设置与键位",
            detail: "疾跑键、视距、音量一次调好",
            on: true,
          },
          { id: "servers", label: "多人服务器列表", detail: "自动合并去重，不丢常玩服", on: true },
          { id: "rp", label: "通用资源包", detail: "同盘共享，不占双份空间", on: true },
          { id: "shaders", label: "通用光影包", detail: "特定整合包可随时排除", on: false },
        ]
      : [
          {
            id: "options",
            label: "Keybinds & Video Settings",
            detail: "FOV, sprint, volume",
            on: true,
          },
          {
            id: "servers",
            label: "Multiplayer Servers",
            detail: "Merged without duplicates",
            on: true,
          },
          { id: "rp", label: "Shared Resource Packs", detail: "No duplicate disk usage", on: true },
          { id: "shaders", label: "Shared Shaders", detail: "Per-instance opt-out", on: false },
        ],
  };
}

export type HomeData = ReturnType<typeof getHomeData>;
