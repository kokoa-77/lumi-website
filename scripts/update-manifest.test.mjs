import assert from "node:assert/strict";
import test from "node:test";

import { rewriteUpdateManifest } from "./update-manifest.mjs";

const GITHUB = "https://github.com/kokoa-77/LumiLauncher/releases/download/v0.9.5";
const INSTALLER = `${GITHUB}/LumiLauncher_0.9.5_x64-setup.exe`;
const SITE_PATH = "/download/v0.9.5/LumiLauncher_0.9.5_x64-setup.exe";

function sampleManifest() {
  return {
    version: "0.9.5",
    notes: "修复若干问题",
    pub_date: "2026-12-10T00:00:00Z",
    platforms: {
      "windows-x86_64": { url: INSTALLER, signature: "c2lnLXdpbmRvd3M=" },
      "darwin-aarch64": {
        url: `${GITHUB}/LumiLauncher_0.9.5_universal.app.tar.gz`,
        signature: "c2lnLW1hYw==",
      },
    },
  };
}

const hosted = new Map([[INSTALLER, SITE_PATH]]);

test("本站放了的安装包改成从本站下载，签名和其他字段不动", () => {
  const out = rewriteUpdateManifest(sampleManifest(), "https://lumilauncher.org", hosted);
  assert.equal(out.platforms["windows-x86_64"].url, `https://lumilauncher.org${SITE_PATH}`);
  assert.equal(out.platforms["windows-x86_64"].signature, "c2lnLXdpbmRvd3M=");
  assert.equal(out.version, "0.9.5");
  assert.equal(out.notes, "修复若干问题");
  assert.equal(out.pub_date, "2026-12-10T00:00:00Z");
});

test("两个站点地址各自从自己那里下载", () => {
  const pages = rewriteUpdateManifest(sampleManifest(), "https://lumilauncher.pages.dev/", hosted);
  assert.equal(pages.platforms["windows-x86_64"].url, `https://lumilauncher.pages.dev${SITE_PATH}`);
});

test("本站没放的文件保留 GitHub 地址", () => {
  const out = rewriteUpdateManifest(sampleManifest(), "https://lumilauncher.org", hosted);
  assert.equal(
    out.platforms["darwin-aarch64"].url,
    `${GITHUB}/LumiLauncher_0.9.5_universal.app.tar.gz`,
  );
});

test("地址写法不同（域名大小写）也认得出是同一个文件", () => {
  const loose = new Map([[INSTALLER.replace("github.com", "GitHub.com"), SITE_PATH]]);
  const out = rewriteUpdateManifest(sampleManifest(), "https://lumilauncher.org", loose);
  assert.equal(out.platforms["windows-x86_64"].url, `https://lumilauncher.org${SITE_PATH}`);
});

test("不改动传进来的清单", () => {
  const input = sampleManifest();
  rewriteUpdateManifest(input, "https://lumilauncher.org", hosted);
  assert.deepEqual(input, sampleManifest());
});

test("站点地址必须是不带路径的 https 地址", () => {
  for (const origin of [
    "http://lumilauncher.org",
    "https://lumilauncher.org/zh/",
    "https://lumilauncher.org/?x=1",
    "not a url",
  ]) {
    assert.throws(() => rewriteUpdateManifest(sampleManifest(), origin, hosted), Error, origin);
  }
});

test("缺版本号、缺平台、缺签名的清单直接报错", () => {
  const noVersion = sampleManifest();
  delete noVersion.version;
  const noPlatforms = { ...sampleManifest(), platforms: {} };
  const noSignature = sampleManifest();
  noSignature.platforms["windows-x86_64"].signature = "";
  for (const bad of [noVersion, noPlatforms, noSignature, null]) {
    assert.throws(() => rewriteUpdateManifest(bad, "https://lumilauncher.org", hosted), Error);
  }
});
