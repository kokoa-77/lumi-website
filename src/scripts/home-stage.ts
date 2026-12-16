import { initAmbientMotes } from "./ambient-motes";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. 首屏展示台页签：切换实机截图、说明与整页微光色调
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-showcase-tab]"));
const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-showcase-panel]"));
const captionEl = document.getElementById("lumi-showcase-caption");

const syncActiveTabText = () => {
  const activeTab = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
  if (!activeTab) return;
  const isDark = document.documentElement.dataset.theme === "dark";
  if (captionEl) {
    captionEl.textContent = isDark
      ? activeTab.dataset.captionDark || activeTab.dataset.caption || ""
      : activeTab.dataset.caption || "";
  }
};

const applyShowcaseSelection = (tab: HTMLButtonElement) => {
  const id = tab.getAttribute("data-showcase-tab");
  const root = document.documentElement;
  const { hue, lightL, lightC, darkL, darkC } = tab.dataset;
  if (hue) root.style.setProperty("--accent-h", hue);
  if (lightL) root.style.setProperty("--accent-l-light", lightL);
  if (lightC) root.style.setProperty("--accent-c-light", lightC);
  if (darkL) root.style.setProperty("--accent-l-dark", darkL);
  if (darkC) root.style.setProperty("--accent-c-dark", darkC);

  for (const btn of tabs) {
    btn.setAttribute("aria-selected", btn === tab ? "true" : "false");
  }
  for (const panel of panels) {
    const show = panel.getAttribute("data-showcase-panel") === id;
    panel.classList.toggle("opacity-100", show);
    panel.classList.toggle("opacity-0", !show);
    panel.classList.toggle("pointer-events-none", !show);
  }
  syncActiveTabText();
};

// 初始化时若 sessionStorage 中已保存世界色相，则把选中页签与封面同步对齐
try {
  const savedAccentRaw = sessionStorage.getItem("lumi-accent");
  if (savedAccentRaw) {
    const savedAccent = JSON.parse(savedAccentRaw) as { h?: string | number };
    const savedHue = savedAccent?.h !== undefined ? String(savedAccent.h) : "";
    const matchedTab = tabs.find((t) => t.dataset.hue === savedHue);
    if (matchedTab) applyShowcaseSelection(matchedTab);
  }
} catch {}

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    const { hue, lightL, lightC, darkL, darkC } = tab.dataset;
    try {
      sessionStorage.setItem(
        "lumi-accent",
        JSON.stringify({ h: hue, ll: lightL, lc: lightC, dl: darkL, dc: darkC }),
      );
    } catch {
      // sessionStorage 不可用时忽略
    }
    applyShowcaseSelection(tab);
  });
}

// 2. 主题变更监听（同步标题文案）
syncActiveTabText();
new MutationObserver(() => {
  syncActiveTabText();
}).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["data-theme"],
});

// 4. 01 昼夜对比拖拽滑块
const compareStage = document.getElementById("lumi-compare-stage");
const compareHandle = document.getElementById("lumi-compare-handle");
const splitPresetBtns = Array.from(
  document.querySelectorAll<HTMLButtonElement>("[data-spot-split]"),
);

let currentSplit = 50;

const setCompareSplit = (pct: number, snap = false) => {
  if (!compareStage) return;
  const clamped = Math.max(0, Math.min(100, pct));
  currentSplit = clamped;
  compareStage.classList.toggle("is-snapping", snap);
  compareStage.style.setProperty("--split", `${clamped}%`);
  compareHandle?.setAttribute("aria-valuenow", String(Math.round(clamped)));

  const activePreset = clamped >= 95 ? "100" : clamped <= 5 ? "0" : "50";
  for (const btn of splitPresetBtns) {
    btn.setAttribute("aria-pressed", btn.dataset.spotSplit === activePreset ? "true" : "false");
  }
};

if (compareStage && compareHandle) {
  let dragging = false;

  const updateFromClientX = (clientX: number) => {
    const rect = compareStage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setCompareSplit(pct, false);
  };

  compareStage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragging = true;
    compareStage.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  });

  compareStage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  const endDrag = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    try {
      compareStage.releasePointerCapture?.(e.pointerId);
    } catch {}
  };

  compareStage.addEventListener("pointerup", endDrag);
  compareStage.addEventListener("pointercancel", endDrag);

  compareHandle.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setCompareSplit(currentSplit - 6, true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setCompareSplit(currentSplit + 6, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      setCompareSplit(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      setCompareSplit(100, true);
    }
  });
}

for (const btn of splitPresetBtns) {
  btn.addEventListener("click", () => {
    const val = Number(btn.dataset.spotSplit);
    if (Number.isFinite(val)) setCompareSplit(val, true);
  });
}

// 5. 迁移区 SVG 光流芯片悬停联动
const migrateChips = Array.from(document.querySelectorAll<HTMLElement>("[data-migrate-chip]"));
const migrateHintEl = document.getElementById("lumi-migrate-hint");
const conduitLeft = document.getElementById("lumi-conduit-left");
const conduitRight = document.getElementById("lumi-conduit-right");
const defaultMigrateHint = migrateHintEl?.dataset.defaultHint || "";

const setMigrateHot = (side: string | null, hint: string) => {
  conduitLeft?.classList.toggle("is-hot", side === "left");
  conduitRight?.classList.toggle("is-hot", side === "right");
  if (migrateHintEl) migrateHintEl.textContent = hint || defaultMigrateHint;
};

for (const chip of migrateChips) {
  const activate = () => {
    setMigrateHot(chip.dataset.migrateSide || null, chip.dataset.migrateHint || "");
  };
  const reset = () => setMigrateHot(null, defaultMigrateHint);
  chip.addEventListener("mouseenter", activate);
  chip.addEventListener("focus", activate);
  chip.addEventListener("click", activate);
  chip.addEventListener("mouseleave", reset);
  chip.addEventListener("blur", reset);
}

// 8. 右侧章节坐标轨滚动联动
const railLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-rail-target]"));
const railCurrentEl = document.getElementById("lumi-rail-current");
const railTagEl = document.getElementById("lumi-rail-tag");
const railFillEl = document.getElementById("lumi-rail-fill");

if (railLinks.length > 0) {
  const sectionEntries = railLinks
    .map((link) => {
      const id = link.dataset.railTarget || "";
      const el = document.getElementById(id);
      return el
        ? { link, el, code: link.dataset.railCode || "00", tag: link.dataset.railTag || "STAGE" }
        : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  let railRaf = 0;
  const syncRail = () => {
    railRaf = 0;
    const anchorY = window.scrollY + window.innerHeight * 0.36;
    let activeIdx = 0;
    for (let i = 0; i < sectionEntries.length; i++) {
      if (sectionEntries[i].el.offsetTop <= anchorY) activeIdx = i;
    }

    const active = sectionEntries[activeIdx];
    if (!active) return;

    for (let i = 0; i < sectionEntries.length; i++) {
      if (i === activeIdx) sectionEntries[i].link.setAttribute("aria-current", "true");
      else sectionEntries[i].link.removeAttribute("aria-current");
    }
    if (railCurrentEl) railCurrentEl.textContent = active.code;
    if (railTagEl) railTagEl.textContent = active.tag;
    if (railFillEl) {
      const progress = sectionEntries.length > 1 ? activeIdx / (sectionEntries.length - 1) : 0;
      railFillEl.style.setProperty("--rail-progress", progress.toFixed(3));
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!railRaf) railRaf = requestAnimationFrame(syncRail);
    },
    { passive: true },
  );
  syncRail();
}

// 9. 全页单事件委托的卡片指针追光（高配桌面端）
if (
  !reduced &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  document.documentElement.dataset.fx !== "lite"
) {
  let spotRaf = 0;
  let lastTarget: HTMLElement | null = null;
  let lastX = 0;
  let lastY = 0;

  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as Element | null)?.closest<HTMLElement>(
        ".lumi-mat-card[data-spotlight]",
      );
      if (!card) return;
      lastTarget = card;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!spotRaf) {
        spotRaf = requestAnimationFrame(() => {
          spotRaf = 0;
          if (!lastTarget) return;
          const rect = lastTarget.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          const px = ((lastX - rect.left) / rect.width) * 100;
          const py = ((lastY - rect.top) / rect.height) * 100;
          lastTarget.style.setProperty("--mx", `${px.toFixed(1)}%`);
          lastTarget.style.setProperty("--my", `${py.toFixed(1)}%`);
        });
      }
    },
    { passive: true },
  );
}

// 10. 手机端复制链接
const mobileCopyBtn = document.getElementById("lumi-mobile-copy-link");
const mobileFallback = document.getElementById("lumi-mobile-copy-fallback");
const mobileInput = document.getElementById("lumi-mobile-copy-input") as HTMLInputElement | null;
if (mobileCopyBtn) {
  const span = mobileCopyBtn.querySelector("span");
  const origLabel = span?.textContent || "";
  mobileCopyBtn.addEventListener("click", async () => {
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(cleanUrl);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (ok) {
      if (mobileFallback) mobileFallback.hidden = true;
      if (span) span.textContent = mobileCopyBtn.dataset.copiedLabel || "Copied";
      window.setTimeout(() => {
        if (span) span.textContent = origLabel;
      }, 2400);
    } else if (mobileFallback && mobileInput) {
      mobileInput.value = cleanUrl;
      mobileFallback.hidden = false;
      mobileInput.focus();
      mobileInput.select();
    }
  });
}

// 11. 克制滚动揭示（增大提前触发边际 + 已滚过元素立即可见，杜绝快滚留白）
const reveals = Array.from(document.querySelectorAll<HTMLElement>(".lumi-reveal"));
const revealAll = () => {
  for (const el of reveals) el.classList.add("is-visible");
};
if (reveals.length > 0 && "IntersectionObserver" in window && !reduced) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.01, rootMargin: "0px 0px 140px 0px" },
  );
  for (const el of reveals) {
    if (el.getBoundingClientRect().top <= window.innerHeight * 1.15) {
      el.classList.add("is-visible");
    } else {
      io.observe(el);
    }
  }
  if (window.location.hash) revealAll();
  window.addEventListener("hashchange", revealAll);
} else {
  revealAll();
}

// 12. 轻量 Canvas 微光尘埃场
initAmbientMotes();
