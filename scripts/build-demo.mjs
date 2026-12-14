import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "demo-app");
const UPSTREAM_APP =
  process.env.UPSTREAM_APP_DIR || path.resolve(ROOT, "..", "我的世界启动器", "app");

if (!fs.existsSync(path.join(UPSTREAM_APP, "preview.html"))) {
  console.error(`[build-demo] Could not find preview.html in ${UPSTREAM_APP}`);
  process.exit(1);
}

const tempConfigPath = path.join(os.tmpdir(), `lumi-demo-vite-${Date.now()}.config.mjs`);

const bootScriptSource = `(() => {
  try {
    const p = new URLSearchParams(location.search);
    const lang = p.get("lang");
    if (lang === "en" || lang === "zh-CN") {
      localStorage.setItem("mcl.language", lang);
      document.documentElement.lang = lang;
    }
    const theme = p.get("theme");
    if (theme === "dark" || theme === "light") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
})();
`;

const viteConfigSource = `
import tailwindcss from ${JSON.stringify(path.join(UPSTREAM_APP, "node_modules", "@tailwindcss", "vite", "dist", "index.mjs").replace(/\\/g, "/"))};
import react from ${JSON.stringify(path.join(UPSTREAM_APP, "node_modules", "@vitejs", "plugin-react", "dist", "index.js").replace(/\\/g, "/"))};

const demoPolishPlugin = {
  name: "lumi-demo-polish",
  enforce: "pre",
  transformIndexHtml(html) {
    return html
      .replace(/<title>.*?<\\/title>/i, "<title>Lumi Launcher · Live Browser Demo</title>")
      .replace("</head>", '<script src="/demo-app/demo-boot.js"></script>\\n</head>');
  },
  transform(code, id) {
    const normalizedId = id.replace(/\\\\/g, "/");
    if (normalizedId.endsWith("/src/locales/en.json")) {
      return code
        .replace('"label": "Microsoft",', '"label": "UI Demo",')
        .replace('"signIn": "Sign in to play Minecraft",', '"signIn": "Enter UI Demo (no sign-in)",')
        .replace('"waiting": "Waiting for you to sign in…",', '"waiting": "Loading UI Demo…",');
    }
    if (normalizedId.endsWith("/src/locales/zh-CN.json")) {
      return code
        .replace('"label": "Microsoft",', '"label": "界面演示",')
        .replace('"signIn": "登录正版 Minecraft",', '"signIn": "进入界面演示（不执行登录）",')
        .replace('"waiting": "正在等待浏览器完成登录……",', '"waiting": "正在载入界面演示……",');
    }
    return null;
  },
};

export default {
  root: ${JSON.stringify(UPSTREAM_APP.replace(/\\/g, "/"))},
  base: "/demo-app/",
  plugins: [react(), tailwindcss(), demoPolishPlugin],
  resolve: {
    alias: {
      "@": ${JSON.stringify(path.join(UPSTREAM_APP, "src").replace(/\\/g, "/"))},
    },
  },
  build: {
    outDir: ${JSON.stringify(OUT_DIR.replace(/\\/g, "/"))},
    emptyOutDir: true,
    target: "es2022",
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      input: ${JSON.stringify(path.join(UPSTREAM_APP, "preview.html").replace(/\\/g, "/"))},
    },
  },
};
`;

fs.writeFileSync(tempConfigPath, viteConfigSource, "utf8");

try {
  console.log(`[build-demo] Building live browser demo from ${UPSTREAM_APP}...`);
  const viteCli = path.join(UPSTREAM_APP, "node_modules", "vite", "bin", "vite.js");
  execFileSync(process.execPath, [viteCli, "build", "--config", tempConfigPath], {
    cwd: UPSTREAM_APP,
    stdio: "inherit",
  });

  const builtPreview = path.join(OUT_DIR, "preview.html");
  const indexHtml = path.join(OUT_DIR, "index.html");
  if (fs.existsSync(builtPreview)) {
    fs.renameSync(builtPreview, indexHtml);
  }
  fs.writeFileSync(path.join(OUT_DIR, "demo-boot.js"), bootScriptSource, "utf8");
  console.log(`[build-demo] Ready at public/demo-app/index.html`);
} finally {
  try {
    fs.unlinkSync(tempConfigPath);
  } catch {}
}
