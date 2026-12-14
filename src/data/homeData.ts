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
import enLabDark from "../assets/screenshots/en/06-lab-dark.png";
import enLabLight from "../assets/screenshots/en/06-lab-light.png";
import enLinkDark from "../assets/screenshots/en/07-link-dark.png";
import enLinkLight from "../assets/screenshots/en/07-link-light.png";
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
import zhLabDark from "../assets/screenshots/zh/06-lab-dark.png";
import zhLabLight from "../assets/screenshots/zh/06-lab-light.png";
import zhLinkDark from "../assets/screenshots/zh/07-link-dark.png";
import zhLinkLight from "../assets/screenshots/zh/07-link-light.png";
import { getDict } from "./i18n";
import type { Locale } from "./site";
import { getReleases, localizedPath } from "./site";

export function getHomeData(locale: Locale) {
  const isZh = locale === "zh";
  const t = getDict(locale);
  const h = t.home;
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
  const shotLabLight = isZh ? zhLabLight : enLabLight;
  const shotLabDark = isZh ? zhLabDark : enLabDark;
  const shotLinkLight = isZh ? zhLinkLight : enLinkLight;
  const shotLinkDark = isZh ? zhLinkDark : enLinkDark;

  const kindLabel = t.releaseKind[latest.kind];

  return {
    isZh,
    t,
    h,
    latest,
    kindLabel,
    downloadHref: localizedPath(locale, "/download"),
    demoHref: localizedPath(locale, "/demo"),
    changelogHref: `${localizedPath(locale, "/changelog")}#${latest.anchor}`,
    privacyHref: localizedPath(locale, "/privacy"),
    shotSpotlightLight,
    shotSpotlightDark,
    shotInstanceDetailLight,
    shotInstanceDetailDark,
    shotDiscoverLight,
    shotDiscoverDark,
    shotLabLight,
    shotLabDark,
    shotLinkLight,
    shotLinkDark,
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
        id: "link",
        lightImg: shotLinkLight,
        darkImg: shotLinkDark,
        alt: h.showcases[2].label,
      },
      {
        id: "lab",
        lightImg: shotLabLight,
        darkImg: shotLabDark,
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
            sub: "支持 x64 / ARM64 与苹果芯片，自动配齐 Java",
          },
          {
            value: "自动封面",
            label: "无 HUD 风景 + 成长相册",
            sub: "打开直达上次世界，每次改动时间线可撤回",
          },
          {
            value: "Lumi 联机",
            label: "房间码一键好友串门",
            sub: "直连优先自动中转，自动核对模组与正版门禁",
          },
          {
            value: "微光实验室",
            label: "内置离线玩家工具箱",
            sub: "二分排错、进服比对、键位雷达、坐标与指令工坊",
          },
        ]
      : [
          {
            value: "3 Platforms",
            label: "Win · macOS · Linux",
            sub: "Native x64, ARM64 & Apple Silicon with auto Java",
          },
          {
            value: "Auto Covers",
            label: "HUD-Free Shots & Undo",
            sub: "Open straight to your last world with timeline rollback",
          },
          {
            value: "Lumi Link",
            label: "Room-Code Friend Co-op",
            sub: "Direct P2P with relay fallback and modpack checks",
          },
          {
            value: "Lumi Lab",
            label: "Offline Built-In Toolbox",
            sub: "Crash bisect, server diff, keybind radar, coords & commands",
          },
        ],
    compatChips: [
      "Fabric",
      "NeoForge",
      "Forge (1.5.2+)",
      "Quilt",
      "Legacy Fabric",
      "Babric",
      ".mrpack",
      "CurseForge .zip",
      "MultiMC / Prism .zip",
    ],
  };
}

export type HomeData = ReturnType<typeof getHomeData>;
