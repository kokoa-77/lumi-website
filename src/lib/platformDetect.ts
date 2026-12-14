export type DetectedOs = "windows" | "macos" | "linux" | "mobile" | "unknown";

export interface PlatformSignals {
  userAgent: string;
  platform?: string;
  architecture?: string;
  mobile?: boolean;
  maxTouchPoints?: number;
}

export interface DetectedPlatform {
  os: DetectedOs;
  isArm: boolean;
  archCertain: boolean;
}

/**
 * Pure platform and architecture detector for the download page.
 * Evaluates mobile signals first (Android, iPhone, iPad, iPadOS desktop UA)
 * so phones/tablets are never misclassified as Windows ARM64 or macOS.
 */
export function detectPlatformFrom(signals: PlatformSignals): DetectedPlatform {
  const ua = (signals.userAgent || "").toLowerCase();
  const plat = (signals.platform || "").toLowerCase();
  const arch = (signals.architecture || "").toLowerCase();

  const isAndroid = plat.includes("android") || ua.includes("android");
  const isIosUa =
    /\b(iphone|ipad|ipod)\b/.test(ua) || plat === "ios" || plat === "iphone" || plat === "ipad";
  const isIpadDesktopUa =
    (ua.includes("macintosh") || plat === "macintel") && (signals.maxTouchPoints ?? 0) > 1;
  const isMobileFlag = signals.mobile === true || /\bmobile\b/.test(ua);

  if (isAndroid || isIosUa || isIpadDesktopUa || isMobileFlag) {
    return { os: "mobile", isArm: false, archCertain: false };
  }

  let os: DetectedOs = "unknown";
  if (plat.includes("win") || /\bwindows\b|\bwin64\b|\bwow64\b/.test(ua)) {
    os = "windows";
  } else if (plat.includes("mac") || ua.includes("mac os x") || ua.includes("macintosh")) {
    return { os: "macos", isArm: false, archCertain: true };
  } else if (
    plat.includes("linux") ||
    ua.includes("linux") ||
    ua.includes("x11") ||
    ua.includes("wayland")
  ) {
    os = "linux";
  }

  if (os === "unknown") {
    return { os: "unknown", isArm: false, archCertain: false };
  }

  let isArm = false;
  let archCertain = false;
  if (arch) {
    isArm = arch.includes("arm");
    archCertain = true;
  } else if (/arm64|aarch64|woa64/i.test(ua)) {
    isArm = true;
    archCertain = true;
  }

  return { os, isArm, archCertain };
}
