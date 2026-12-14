(() => {
  const root = document.documentElement;

  const getExpectedTheme = () => {
    try {
      const savedTheme = localStorage.getItem("lumi-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
      }
    } catch {}
    if (root.dataset.lumiTheme === "dark" || root.dataset.lumiTheme === "light") {
      return root.dataset.lumiTheme;
    }
    try {
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch {
      return "light";
    }
  };

  const syncTheme = () => {
    const expected = getExpectedTheme();
    root.dataset.lumiTheme = expected;
    if (root.dataset.theme !== expected) {
      root.dataset.theme = expected;
    }
  };

  const syncAccent = () => {
    try {
      const savedAccent = sessionStorage.getItem("lumi-accent");
      if (savedAccent) {
        const a = JSON.parse(savedAccent);
        const s = root.style;
        if (a.h) s.setProperty("--accent-h", String(a.h));
        if (a.ll) s.setProperty("--accent-l-light", String(a.ll));
        if (a.lc) s.setProperty("--accent-c-light", String(a.lc));
        if (a.dl) s.setProperty("--accent-l-dark", String(a.dl));
        if (a.dc) s.setProperty("--accent-c-dark", String(a.dc));
      }
    } catch {
      // 读不到会话存储时保持默认主色
    }
  };

  // 最先同步主题，避免重定向或首帧渲染闪回浅色
  syncTheme();

  try {
    const zhTarget = root.dataset.zhHref;
    if (zhTarget) {
      const savedLang = localStorage.getItem("lumi-lang");
      const primary = navigator.languages?.[0] || navigator.language || "";
      const prefersZh = String(primary).toLowerCase().startsWith("zh");
      if (prefersZh && savedLang !== "en") {
        location.replace(zhTarget + location.search + location.hash);
        return;
      }
    }
  } catch {
    // 读不到语言偏好时保持当前语言
  }

  try {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowSpec =
      reduced ||
      (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4) ||
      Boolean(navigator.connection?.saveData);
    if (lowSpec) {
      root.dataset.fx = "lite";
    }
    if (!reduced) {
      root.classList.add("lumi-js");
    }
  } catch {
    // 环境不支持特性检测时保持默认动效等级
  }

  syncAccent();

  try {
    if (root.dataset.page === "404") {
      const savedLang = localStorage.getItem("lumi-lang");
      const langs = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
      const prefersZh = langs.some((l) => String(l).toLowerCase().startsWith("zh"));
      const isZh =
        location.pathname.startsWith("/zh") ||
        savedLang === "zh" ||
        (savedLang !== "en" && prefersZh);
      if (isZh) {
        root.lang = "zh-CN";
        root.dataset.lang404 = "zh";
        document.title = "404 — 找不到这个页面 · Lumi Launcher";
      }
    }
  } catch {
    // 404 本地化失败时保留默认英文文案
  }

  try {
    if (!root.dataset.lumiBootBound) {
      root.dataset.lumiBootBound = "1";
      const onRestore = () => {
        syncTheme();
        syncAccent();
      };
      window.addEventListener("pageshow", onRestore);
      window.addEventListener("pagereveal", onRestore);
      window.addEventListener("storage", (e) => {
        if (!e || e.key === "lumi-theme" || e.key === null) {
          try {
            const s = localStorage.getItem("lumi-theme");
            if (s !== "dark" && s !== "light") {
              delete root.dataset.lumiTheme;
            }
          } catch {}
          syncTheme();
        }
      });
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
        try {
          const s = localStorage.getItem("lumi-theme");
          if (s !== "dark" && s !== "light") {
            delete root.dataset.lumiTheme;
            syncTheme();
          }
        } catch {}
      });
      if (typeof MutationObserver === "function") {
        let restoreCount = 0;
        let lastRestoreAt = 0;
        new MutationObserver(() => {
          const expected = getExpectedTheme();
          if (root.dataset.theme === expected) return;
          const now = Date.now();
          if (now - lastRestoreAt > 2000) restoreCount = 0;
          if (restoreCount >= 6) return;
          restoreCount += 1;
          lastRestoreAt = now;
          root.dataset.theme = expected;
        }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
      }
    }
  } catch {
    // 事件监听注册失败时忽略
  }
})();
