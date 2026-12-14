import { type DetectedPlatform, detectPlatformFrom } from "../lib/platformDetect";

type OsKey = "windows" | "macos" | "linux";

interface DownloadOption {
  id: string;
  os: OsKey;
  osLabel: string;
  arch: string;
  format: string;
  title: string;
  desc: string;
  recommended: boolean;
  href: string;
  fileName: string;
  size: string;
  sha256: string;
  verifyCmd: string;
}

async function detectPlatform(): Promise<DetectedPlatform> {
  const nav = navigator as Navigator & {
    userAgentData?: {
      platform?: string;
      mobile?: boolean;
      getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }>;
    };
  };
  let architecture: string | undefined;
  try {
    const entropy = await nav.userAgentData?.getHighEntropyValues?.(["architecture"]);
    architecture = entropy?.architecture;
  } catch {
    // 浏览器不支持高熵架构读取时保持默认识别
  }

  return detectPlatformFrom({
    userAgent: navigator.userAgent || "",
    platform: nav.userAgentData?.platform || navigator.platform || "",
    architecture,
    mobile: nav.userAgentData?.mobile,
    maxTouchPoints: navigator.maxTouchPoints,
  });
}

const root = document.getElementById("lumi-dl-root");
if (root) {
  const rawOptions = root.dataset.options;
  const options: DownloadOption[] = rawOptions ? (JSON.parse(rawOptions) as DownloadOption[]) : [];
  const version = root.dataset.version || "";
  const isZh = document.documentElement.lang.startsWith("zh");

  const optionsDetails = document.getElementById("lumi-dl-options") as HTMLDetailsElement | null;
  if (optionsDetails) {
    // 有脚本时默认收起选项区，保持单焦点卡片清爽；无脚本时保持展开可用
    optionsDetails.open = false;
  }

  const detectedEl = document.getElementById("lumi-dl-detected");
  const osBadgeIcons = Array.from(document.querySelectorAll<HTMLElement>("[data-dl-os-icon]"));
  const osTabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-dl-os-tab]"));
  const osPanels = Array.from(document.querySelectorAll<HTMLElement>("[data-dl-os-panel]"));
  const optionLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-dl-option-id]"),
  );

  const cellPlatform = document.getElementById("lumi-dl-cell-platform");
  const cellArch = document.getElementById("lumi-dl-cell-arch");
  const cellFormat = document.getElementById("lumi-dl-cell-format");
  const cellVersion = document.getElementById("lumi-dl-cell-version");

  const primaryBtn = document.getElementById("lumi-dl-primary") as HTMLAnchorElement | null;
  const primaryLabel = document.getElementById("lumi-dl-primary-label");
  const primaryMeta = document.getElementById("lumi-dl-primary-meta");

  const shaRow = document.getElementById("lumi-dl-sha-row");
  const shaCode = document.getElementById("lumi-dl-sha-code");
  const shaCopyBtn = document.getElementById("lumi-dl-sha-copy") as HTMLButtonElement | null;

  const verifyCode = document.getElementById("lumi-dl-verify-code");
  const verifyCopyBtn = document.getElementById("lumi-dl-verify-copy") as HTMLButtonElement | null;
  const guidePanels = Array.from(document.querySelectorAll<HTMLElement>("[data-dl-guide]"));

  const setActiveOs = (os: OsKey) => {
    for (const icon of osBadgeIcons) {
      icon.hidden = icon.dataset.dlOsIcon !== os;
    }
    for (const tab of osTabs) {
      tab.setAttribute("aria-selected", tab.dataset.dlOsTab === os ? "true" : "false");
    }
    for (const panel of osPanels) {
      panel.hidden = panel.dataset.dlOsPanel !== os;
    }
    for (const guide of guidePanels) {
      guide.hidden = guide.dataset.dlGuide !== os;
    }
  };

  const applyOption = (opt: DownloadOption) => {
    setActiveOs(opt.os);

    if (cellPlatform) cellPlatform.textContent = opt.osLabel;
    if (cellArch) cellArch.textContent = opt.arch;
    if (cellFormat) cellFormat.textContent = opt.format;
    if (cellVersion) {
      cellVersion.textContent = opt.size ? `${version} · ${opt.size}` : version;
    }

    if (primaryBtn) {
      primaryBtn.href = opt.href;
      primaryBtn.setAttribute("download", opt.fileName);
      primaryBtn.setAttribute("data-direct-download", opt.fileName);
    }
    if (primaryLabel) {
      primaryLabel.textContent = isZh
        ? `下载 ${opt.osLabel} ${opt.format}`
        : `Download ${opt.osLabel} ${opt.format}`;
    }
    if (primaryMeta) {
      primaryMeta.textContent = opt.fileName;
    }

    if (shaRow && shaCode && shaCopyBtn) {
      if (opt.sha256) {
        shaRow.hidden = false;
        shaCode.textContent = `SHA-256: ${opt.sha256.slice(0, 20)}…`;
        shaCode.title = opt.sha256;
        shaCopyBtn.dataset.copyValue = opt.sha256;
      } else {
        shaRow.hidden = true;
      }
    }

    if (verifyCode && verifyCopyBtn) {
      verifyCode.textContent = opt.verifyCmd;
      verifyCopyBtn.dataset.copyValue = opt.verifyCmd;
    }

    for (const link of optionLinks) {
      const selected = link.dataset.dlOptionId === opt.id;
      if (selected) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
      link.classList.toggle("border-[var(--accent)]", selected);
      link.classList.toggle("bg-[var(--accent-soft)]", selected);
    }
  };

  const findPreferredForOs = (os: OsKey, isArm: boolean): DownloadOption | undefined => {
    if (os === "macos") {
      return options.find((o) => o.os === "macos");
    }
    if (os === "windows") {
      return (
        options.find((o) => o.id === (isArm ? "win-arm64-setup" : "win-x64-setup")) ||
        options.find((o) => o.os === "windows")
      );
    }
    return (
      options.find((o) => o.id === (isArm ? "linux-arm64-appimage" : "linux-x64-appimage")) ||
      options.find((o) => o.os === "linux")
    );
  };

  for (const tab of osTabs) {
    tab.addEventListener("click", () => {
      const os = tab.dataset.dlOsTab as OsKey | undefined;
      if (!os) return;
      const firstForOs =
        options.find((o) => o.os === os && o.recommended) || options.find((o) => o.os === os);
      if (firstForOs) {
        applyOption(firstForOs);
      } else {
        setActiveOs(os);
      }
    });
  }

  for (const link of optionLinks) {
    link.addEventListener("click", (ev) => {
      // 保留中键/Ctrl/Cmd/Shift 点击与右键复制链接等原生 <a> 行为
      if (
        ev.defaultPrevented ||
        ev.button !== 0 ||
        ev.metaKey ||
        ev.ctrlKey ||
        ev.shiftKey ||
        ev.altKey
      ) {
        return;
      }
      const found = options.find((o) => o.id === link.dataset.dlOptionId);
      if (found) {
        ev.preventDefault();
        applyOption(found);
      }
    });
  }

  // 一键复制 SHA-256 / 终端命令
  for (const btn of document.querySelectorAll<HTMLButtonElement>("[data-copy-value]")) {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copyValue;
      if (!val) return;
      const orig = btn.dataset.copyLabel || btn.textContent || "";
      const done = btn.dataset.copiedLabel || "Copied";
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = done;
        window.setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      } catch {
        // 忽略剪贴板受限
      }
    });
  }

  // 自动识别访客平台并预选（移动端/未知系统明确提示，绝不冒充当前设备）
  detectPlatform().then(({ os, isArm, archCertain }) => {
    if (os === "mobile") {
      if (options[0]) applyOption(options[0]);
      if (detectedEl) {
        detectedEl.textContent = isZh
          ? "当前为移动设备 — Lumi 为桌面端启动器，可在电脑打开或在下方选择目标系统"
          : "Mobile device detected — Lumi is a desktop launcher; open on PC or choose a platform below";
      }
      return;
    }

    if (os === "unknown") {
      if (options[0]) applyOption(options[0]);
      if (detectedEl) {
        detectedEl.textContent = isZh
          ? "默认展示 Windows (x64)，请在下方选择适合你设备的系统与架构"
          : "Showing Windows (x64) by default — pick your platform and architecture below";
      }
      return;
    }

    const preferred = findPreferredForOs(os, isArm) || options[0];
    if (preferred) {
      applyOption(preferred);
    }
    if (detectedEl && preferred) {
      if (os === "macos") {
        detectedEl.textContent = isZh
          ? "当前设备：macOS（Apple Silicon / Intel 通用版），已为你预选"
          : "Current device: macOS (Universal), preselected for you";
      } else if (archCertain) {
        detectedEl.textContent = isZh
          ? `当前设备：${preferred.osLabel} (${preferred.arch})，已为你预选`
          : `Current device: ${preferred.osLabel} (${preferred.arch}) — preselected for you`;
      } else {
        detectedEl.textContent = isZh
          ? `当前设备：${preferred.osLabel}，默认预选 x64（如使用 ARM64 请在下方切换）`
          : `Current device: ${preferred.osLabel} — x64 preselected (switch to ARM64 below if needed)`;
      }
    }
  });
}
