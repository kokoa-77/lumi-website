import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

const siteUrl = (process.env.SITE_URL || "https://lumilauncher.org").replace(/\/+$/, "");

export default defineConfig({
  site: siteUrl,
  output: "static",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    build: {
      // 严格 CSP (script-src 'self') 下禁止将 <script> 模块内联进 HTML
      assetsInlineLimit: (filePath) =>
        filePath.endsWith(".js") || filePath.endsWith(".mjs") ? false : undefined,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/press"),
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en",
          zh: "zh-CN",
        },
      },
    }),
  ],
});
