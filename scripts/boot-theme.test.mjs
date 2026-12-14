import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";

const BOOT_JS = fs.readFileSync(path.join(process.cwd(), "public/scripts/boot.js"), "utf8");

function createStorage(initial = {}, throwOnGet = false) {
  const map = new Map(Object.entries(initial));
  return {
    getItem(key) {
      if (throwOnGet) throw new Error("storage blocked");
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    },
  };
}

function runBoot({
  local = {},
  session = {},
  sessionThrows = false,
  prefersDark = false,
  initialTheme = "light",
  initialNow = 10_000,
} = {}) {
  const listeners = new Map();
  const mqListeners = new Set();
  const observerRecords = [];
  const classes = new Set();
  const styleMap = new Map();
  let currentPrefersDark = prefersDark;
  let now = initialNow;

  const root = {
    lang: "zh-CN",
    dataset: { theme: initialTheme },
    classList: {
      add(cls) {
        classes.add(cls);
      },
      has(cls) {
        return classes.has(cls);
      },
    },
    style: {
      setProperty(k, v) {
        styleMap.set(k, v);
      },
      getPropertyValue(k) {
        return styleMap.get(k) || "";
      },
    },
  };

  class MockMutationObserver {
    constructor(callback) {
      this.callback = callback;
    }
    observe(target, options) {
      observerRecords.push({ target, options, callback: this.callback });
    }
    disconnect() {}
  }

  const localStorage = createStorage(local);
  const sessionStorage = createStorage(session, sessionThrows);

  const windowObj = {
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    dispatch(type, event = {}) {
      for (const fn of listeners.get(type) || []) {
        fn(event);
      }
    },
    matchMedia(query) {
      const isDarkQuery = query === "(prefers-color-scheme: dark)";
      return {
        get matches() {
          return isDarkQuery ? currentPrefersDark : false;
        },
        addEventListener(type, fn) {
          if (isDarkQuery && type === "change") mqListeners.add(fn);
        },
      };
    },
  };

  const context = vm.createContext({
    window: windowObj,
    document: { documentElement: root, title: "Lumi" },
    localStorage,
    sessionStorage,
    MutationObserver: MockMutationObserver,
    Date: { now: () => now },
    navigator: { languages: ["zh-CN"], language: "zh-CN", hardwareConcurrency: 8 },
    location: { pathname: "/zh/download/", search: "", hash: "", replace() {} },
  });

  vm.runInContext(BOOT_JS, context);

  const notifyThemeMutation = () => {
    for (const rec of observerRecords) {
      if (rec.target === root && rec.options?.attributeFilter?.includes("data-theme")) {
        rec.callback([{ type: "attributes", attributeName: "data-theme", target: root }]);
      }
    }
  };

  return {
    root,
    localStorage,
    sessionStorage,
    window: windowObj,
    setPrefersDark(val) {
      currentPrefersDark = val;
      for (const fn of mqListeners) fn({ matches: val });
    },
    externalSetTheme(value) {
      if (value === undefined) {
        delete root.dataset.theme;
      } else {
        root.dataset.theme = value;
      }
      notifyThemeMutation();
    },
    setNow(ms) {
      now = ms;
    },
  };
}

test("boot.js applies saved dark theme from localStorage on initial load", () => {
  const env = runBoot({ local: { "lumi-theme": "dark" }, prefersDark: false });
  assert.equal(env.root.dataset.theme, "dark");
});

test("boot.js respects explicit light theme even when system prefers dark", () => {
  const env = runBoot({ local: { "lumi-theme": "light" }, prefersDark: true });
  assert.equal(env.root.dataset.theme, "light");
});

test("boot.js follows prefers-color-scheme when localStorage is unset", () => {
  const darkEnv = runBoot({ prefersDark: true });
  assert.equal(darkEnv.root.dataset.theme, "dark");

  const lightEnv = runBoot({ prefersDark: false });
  assert.equal(lightEnv.root.dataset.theme, "light");

  darkEnv.setPrefersDark(false);
  assert.equal(darkEnv.root.dataset.theme, "light");
});

test("boot.js re-syncs theme on bfcache pageshow restore", () => {
  const env = runBoot({ local: { "lumi-theme": "light" } });
  assert.equal(env.root.dataset.theme, "light");

  env.localStorage.setItem("lumi-theme", "dark");
  env.window.dispatch("pageshow", { persisted: true });
  assert.equal(env.root.dataset.theme, "dark");
});

test("boot.js re-syncs theme on pagereveal during cross-document transitions", () => {
  const env = runBoot({ local: { "lumi-theme": "dark" } });
  assert.equal(env.root.dataset.theme, "dark");

  env.localStorage.setItem("lumi-theme", "light");
  env.window.dispatch("pagereveal", {});
  assert.equal(env.root.dataset.theme, "light");
});

test("boot.js syncs theme across tabs via storage event", () => {
  const env = runBoot({ local: { "lumi-theme": "light" } });
  assert.equal(env.root.dataset.theme, "light");

  env.localStorage.setItem("lumi-theme", "dark");
  env.window.dispatch("storage", { key: "lumi-theme" });
  assert.equal(env.root.dataset.theme, "dark");
});

test("boot.js isolates sessionStorage errors from theme restoration", () => {
  const env = runBoot({ local: { "lumi-theme": "dark" }, sessionThrows: true });
  assert.equal(env.root.dataset.theme, "dark");
});

test("boot.js restores dark theme when an external script clobbers or removes data-theme", () => {
  const env = runBoot({ local: { "lumi-theme": "dark" } });
  assert.equal(env.root.dataset.theme, "dark");

  env.externalSetTheme("light");
  assert.equal(env.root.dataset.theme, "dark");

  env.externalSetTheme(undefined);
  assert.equal(env.root.dataset.theme, "dark");
});

test("boot.js allows intentional theme toggle without reverting it", () => {
  const env = runBoot({ local: { "lumi-theme": "dark" } });
  assert.equal(env.root.dataset.theme, "dark");

  env.localStorage.setItem("lumi-theme", "light");
  env.root.dataset.lumiTheme = "light";
  env.externalSetTheme("light");
  assert.equal(env.root.dataset.theme, "light");
});

test("boot.js rate-limits external theme restore after 6 clobbers within 2 seconds", () => {
  const env = runBoot({ local: { "lumi-theme": "dark" }, initialNow: 50_000 });
  for (let i = 0; i < 6; i += 1) {
    env.externalSetTheme("light");
    assert.equal(env.root.dataset.theme, "dark");
  }

  // 第 7 次在 2 秒窗口内触发熔断，避免死循环
  env.externalSetTheme("light");
  assert.equal(env.root.dataset.theme, "light");

  // 超过 2 秒后重置计数，可再次恢复
  env.setNow(52_500);
  env.externalSetTheme("light");
  assert.equal(env.root.dataset.theme, "dark");
});
