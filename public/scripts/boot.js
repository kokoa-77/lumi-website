(() => {
  try {
    const root = document.documentElement;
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

    const savedTheme = localStorage.getItem("lumi-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      root.dataset.theme = savedTheme;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      root.dataset.theme = "dark";
    }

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
    // 读不到本地存储时保持默认设置
  }
})();
