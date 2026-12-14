const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. 首屏展示台页签：切换实机截图、说明并驱动整页微光色调
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-showcase-tab]"));
const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-showcase-panel]"));
const captionEl = document.getElementById("lumi-showcase-caption");

const syncActiveCaption = () => {
  if (!captionEl) return;
  const activeTab = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
  if (!activeTab) return;
  const isDark = document.documentElement.dataset.theme === "dark";
  captionEl.textContent = isDark
    ? activeTab.dataset.captionDark || activeTab.dataset.caption || ""
    : activeTab.dataset.caption || "";
};

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    const id = tab.getAttribute("data-showcase-tab");
    const root = document.documentElement;
    const { hue, lightL, lightC, darkL, darkC } = tab.dataset;
    if (hue) root.style.setProperty("--accent-h", hue);
    if (lightL) root.style.setProperty("--accent-l-light", lightL);
    if (lightC) root.style.setProperty("--accent-c-light", lightC);
    if (darkL) root.style.setProperty("--accent-l-dark", darkL);
    if (darkC) root.style.setProperty("--accent-c-dark", darkC);
    try {
      sessionStorage.setItem(
        "lumi-accent",
        JSON.stringify({ h: hue, ll: lightL, lc: lightC, dl: darkL, dc: darkC }),
      );
    } catch {
      // sessionStorage 不可用时忽略
    }

    for (const btn of tabs) {
      btn.setAttribute("aria-selected", btn === tab ? "true" : "false");
    }
    for (const panel of panels) {
      const show = panel.getAttribute("data-showcase-panel") === id;
      panel.classList.toggle("opacity-100", show);
      panel.classList.toggle("opacity-0", !show);
      panel.classList.toggle("pointer-events-none", !show);
    }
    syncActiveCaption();
  });
}

// 2. 重点功能 01 的昼夜切换（同步跟随全局主题）
const spotBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-spot-toggle]"));
const spotPanels = Array.from(document.querySelectorAll<HTMLElement>("[data-spot-theme]"));
const applySpotTheme = (target: string) => {
  for (const b of spotBtns) {
    const on = b.getAttribute("data-spot-toggle") === target;
    b.setAttribute("aria-pressed", on ? "true" : "false");
  }
  for (const p of spotPanels) {
    const show = p.getAttribute("data-spot-theme") === target;
    p.classList.toggle("opacity-100", show);
    p.classList.toggle("opacity-0", !show);
    p.classList.toggle("pointer-events-none", !show);
  }
};
for (const btn of spotBtns) {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-spot-toggle");
    if (target) applySpotTheme(target);
  });
}
const syncThemeAwarePreviews = () => {
  const mode = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  applySpotTheme(mode);
  syncActiveCaption();
};
syncThemeAwarePreviews();
new MutationObserver(syncThemeAwarePreviews).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["data-theme"],
});

// 3. 手机端复制链接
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

// 4. 克制滚动揭示
const reveals = Array.from(document.querySelectorAll<HTMLElement>(".lumi-reveal"));
const revealAll = () => {
  for (const el of reveals) el.classList.add("is-visible");
};
if (reveals.length > 0 && "IntersectionObserver" in window && !reduced) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.06, rootMargin: "0px 0px -30px 0px" },
  );
  for (const el of reveals) io.observe(el);
  if (window.location.hash) revealAll();
  window.addEventListener("hashchange", revealAll);
} else {
  revealAll();
}
